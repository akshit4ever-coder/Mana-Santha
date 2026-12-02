#!/usr/bin/env node
/**
 * Capacitor bundle security guard.
 *
 * Fails the mobile build if `dist/capacitor` contains anything that must never
 * ship inside an APK/AAB:
 *
 *   1. A real server-only credential value (Supabase secret/service-role key,
 *      SMTP / Gmail app password, ...), read from `.env` and compared literally.
 *   2. A server-only implementation module (`client.server`, `sendOrderEmail`,
 *      nodemailer, ...).
 *   3. A server-function chunk that still contains its `.handler()` implementation
 *      instead of an RPC reference -- i.e. the `tanstackStart()` transform did
 *      not run.
 *
 * Also asserts the two client-safe Supabase values ARE present, so the bundle
 * cannot silently ship broken.
 *
 * Secret handling: this script NEVER prints a credential. Violations are
 * reported by env-var name and secret length only.
 *
 * Usage:  node scripts/verify-no-secrets.mjs [--dir dist/capacitor]
 */

import fs from "node:fs";
import path from "node:path";
import process from "node:process";
import { fileURLToPath } from "node:url";

const projectRoot = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  "..",
);

// ---------------------------------------------------------------------------
// Config
// ---------------------------------------------------------------------------

/**
 * Env vars whose VALUES are secret. Read from `.env` and never emitted into the
 * client bundle. Matched by exact literal substring.
 */
const SECRET_ENV_KEYS = [
  "SUPABASE_SERVICE_ROLE_KEY",
  "SUPABASE_SECRET_KEY",
  "SMTP_PASS",
  "GMAIL_APP_PASSWORD",
];

/** Public, client-safe values that MUST be present in the bundle. */
const REQUIRED_PUBLIC_ENV_KEYS = [
  "VITE_SUPABASE_URL",
  "VITE_SUPABASE_PUBLISHABLE_KEY",
];

/**
 * Chunk-name fragments that indicate a server-only implementation was emitted
 * as a separate client chunk (the tell-tale sign of a broken boundary).
 */
const FORBIDDEN_CHUNK_PATTERNS = [
  {
    re: /client\.server[-.]/,
    why: "Supabase service-role client (client.server.ts)",
  },
  {
    re: /sendOrderEmail[-.]/,
    why: "SMTP/nodemailer order-email implementation",
  },
];

/**
 * Substrings that must not appear anywhere in emitted client JS. These are
 * server-only identifiers, not credential values, so they are safe to name.
 */
const FORBIDDEN_CONTENT_MARKERS = [
  { needle: "supabaseAdmin", why: "service-role Supabase client instance" },
  { needle: "SUPABASE_SERVICE_ROLE", why: "service-role env var reference" },
  { needle: "sendOrderNotificationEmail", why: "order-email server function" },
  { needle: "sendOrderCancellationEmail", why: "order-email server function" },
  { needle: "createTransport", why: "nodemailer transport" },
  { needle: "nodemailer", why: "nodemailer package" },
];

/** A server-function chunk that still holds its implementation body. */
const IMPL_HANDLER_RE = /\.handler\(\s*async\s*\(/;

/** A properly transformed server-function chunk: RPC reference by content hash. */
const RPC_REFERENCE_RE =
  /\.handler\(\s*[A-Za-z_$][\w$]*\(\s*[`"'][0-9a-f]{32,}[`"']\s*\)\s*\)/;

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

const failures = [];
const notes = [];

function fail(message) {
  failures.push(message);
}

function parseEnvFile(envPath) {
  const out = {};
  if (!fs.existsSync(envPath)) return out;
  for (const rawLine of fs.readFileSync(envPath, "utf8").split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line || line.startsWith("#")) continue;
    const eq = line.indexOf("=");
    if (eq === -1) continue;
    const key = line.slice(0, eq).trim();
    const value = line
      .slice(eq + 1)
      .trim()
      .replace(/^["'](.*)["']$/s, "$1");
    if (key) out[key] = value;
  }
  return out;
}

function walk(dir) {
  const found = [];
  const stack = [dir];
  while (stack.length) {
    const current = stack.pop();
    let entries;
    try {
      entries = fs.readdirSync(current, { withFileTypes: true });
    } catch {
      continue;
    }
    for (const entry of entries) {
      const full = path.join(current, entry.name);
      if (entry.isDirectory()) stack.push(full);
      else if (entry.isFile()) found.push(full);
    }
  }
  return found;
}

const SCANNABLE_EXT = new Set([
  ".js",
  ".mjs",
  ".cjs",
  ".css",
  ".html",
  ".json",
  ".map",
]);

// ---------------------------------------------------------------------------
// Resolve target directory
// ---------------------------------------------------------------------------

const argv = process.argv.slice(2);
const dirFlagIndex = argv.indexOf("--dir");
const targetDir = path.resolve(
  projectRoot,
  dirFlagIndex !== -1 && argv[dirFlagIndex + 1]
    ? argv[dirFlagIndex + 1]
    : "dist/capacitor",
);

if (!fs.existsSync(targetDir)) {
  console.error(
    `[verify-no-secrets] FAIL: bundle directory does not exist: ${targetDir}`,
  );
  console.error("[verify-no-secrets] Run `npm run build:mobile` first.");
  process.exit(1);
}

const allFiles = walk(targetDir);
const scannable = allFiles.filter((f) =>
  SCANNABLE_EXT.has(path.extname(f).toLowerCase()),
);
const jsFiles = scannable.filter((f) =>
  [".js", ".mjs", ".cjs"].includes(path.extname(f).toLowerCase()),
);

// ---------------------------------------------------------------------------
// 1. Secret values must not appear anywhere in the bundle
// ---------------------------------------------------------------------------

const env = parseEnvFile(path.join(projectRoot, ".env"));

if (Object.keys(env).length === 0) {
  notes.push(
    "No .env found at project root; skipped literal secret-value comparison.",
  );
}

for (const key of SECRET_ENV_KEYS) {
  const value = env[key];
  if (!value) {
    notes.push(`${key} not set in .env; nothing to compare.`);
    continue;
  }
  const offenders = scannable.filter((f) =>
    fs.readFileSync(f, "utf8").includes(value),
  );
  if (offenders.length > 0) {
    fail(
      `Secret value for ${key} (len=${value.length}) found in ${offenders.length} emitted file(s):\n` +
        offenders
          .map((f) => `      - ${path.relative(projectRoot, f)}`)
          .join("\n"),
    );
  } else {
    notes.push(`${key}: value absent from bundle.`);
  }
}

// Generic safety net: no `sb_secret_`-prefixed literal may ever be emitted,
// regardless of what .env happens to contain.
const sbSecretLiteral = /sb_secret_[A-Za-z0-9_-]{6,}/;
for (const file of scannable) {
  const contents = fs.readFileSync(file, "utf8");
  if (sbSecretLiteral.test(contents)) {
    fail(
      `An sb_secret_-prefixed credential literal was emitted into ${path.relative(projectRoot, file)}`,
    );
  }
}

// ---------------------------------------------------------------------------
// 2. No server-only implementation chunks
// ---------------------------------------------------------------------------

for (const file of allFiles) {
  const base = path.basename(file);
  for (const { re, why } of FORBIDDEN_CHUNK_PATTERNS) {
    if (re.test(base)) {
      fail(
        `Server-only module emitted as a client chunk: ${path.relative(projectRoot, file)} (${why})`,
      );
    }
  }
}

// ---------------------------------------------------------------------------
// 3. Server-function chunks must be RPC stubs, not implementations
// ---------------------------------------------------------------------------

const serverFnChunks = jsFiles.filter((f) =>
  /\.functions[-.]/.test(path.basename(f)),
);

if (serverFnChunks.length === 0) {
  notes.push("No *.functions-*.js chunks found in the bundle.");
}

for (const file of serverFnChunks) {
  const contents = fs.readFileSync(file, "utf8");
  const rel = path.relative(projectRoot, file);

  if (IMPL_HANDLER_RE.test(contents)) {
    fail(
      `${rel} still contains a server-function .handler() implementation. ` +
        `The tanstackStart() transform did not run -- server code is being bundled for the client.`,
    );
  } else if (!RPC_REFERENCE_RE.test(contents)) {
    fail(
      `${rel} is not a recognised server-function RPC stub (expected a content-hash reference). ` +
        `The tanstackStart() transform may not have run.`,
    );
  }
}

// ---------------------------------------------------------------------------
// 4. Server-only identifiers must not appear in any emitted JS
// ---------------------------------------------------------------------------

for (const file of jsFiles) {
  const contents = fs.readFileSync(file, "utf8");
  const rel = path.relative(projectRoot, file);
  for (const { needle, why } of FORBIDDEN_CONTENT_MARKERS) {
    if (contents.includes(needle)) {
      fail(`Server-only reference "${needle}" (${why}) found in ${rel}`);
    }
  }
}

// ---------------------------------------------------------------------------
// 5. Required public values must be present
// ---------------------------------------------------------------------------

const bundleText = jsFiles.map((f) => fs.readFileSync(f, "utf8")).join("\n");

for (const key of REQUIRED_PUBLIC_ENV_KEYS) {
  const value = env[key];
  if (!value) {
    fail(`${key} is not set in .env; cannot confirm it reached the bundle.`);
  } else if (!bundleText.includes(value)) {
    fail(
      `${key} (len=${value.length}) is missing from the emitted bundle -- the app would boot without Supabase.`,
    );
  } else {
    notes.push(`${key}: present in bundle.`);
  }
}

// ---------------------------------------------------------------------------
// Report
// ---------------------------------------------------------------------------

console.log(
  `[verify-no-secrets] Scanned ${scannable.length} emitted file(s) in ${path.relative(projectRoot, targetDir) || "."}`,
);
for (const note of notes) console.log(`[verify-no-secrets]   ok  ${note}`);

if (failures.length > 0) {
  console.error(
    `\n[verify-no-secrets] BUILD BLOCKED -- ${failures.length} violation(s):`,
  );
  for (const f of failures) console.error(`[verify-no-secrets]   x  ${f}`);
  console.error(
    "[verify-no-secrets] Do not package or release the Android app. Fix the server/client boundary in vite.mobile.config.ts.",
  );
  process.exit(1);
}

console.log(
  "[verify-no-secrets] PASS -- no server secret or server-only implementation in the bundle.",
);
