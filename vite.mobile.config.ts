// Capacitor / Android client build.
//
// SECURITY MODEL
// --------------
// This config must produce a bundle that contains ONLY the two public Supabase
// values. The service-role key and SMTP credentials must never be reachable
// from here.
//
// The server/client boundary is provided by the `tanstackStart()` plugin (pulled
// in by `@lovable.dev/vite-tanstack-config`, the same package the working web
// build uses). That plugin rewrites every `createServerFn(...).handler(impl)`
// into `.handler(compiledFetcher("<sha256>"))`, which replaces the handler
// implementation with a thin RPC stub and drops the implementation -- and every
// module it transitively imports, e.g. `integrations/supabase/client.server.ts`
// and `api/lib/sendOrderEmail.ts` -- out of the client module graph.
//
// Do NOT remove the `tanstackStart` plugin or set `nitro` back on here. Without
// the transform, `createServerFn` degrades into a pass-through wrapper, the
// `.handler()` bodies stay in the client graph, and their dynamic imports become
// real client chunks. `npm run build:mobile` is followed by
// `scripts/verify-no-secrets.mjs`, which fails the build if that regresses.
import path from "node:path";
import { fileURLToPath } from "node:url";
import { loadEnv } from "vite";
import { defineConfig } from "@lovable.dev/vite-tanstack-config";

const projectRoot = fileURLToPath(new URL(".", import.meta.url));
const mobileRoot = path.join(projectRoot, "mobile");
const mobileOutDir = path.join(projectRoot, "dist/capacitor");

// `vite build` defaults to mode "production". Loading with the same mode means
// we read exactly the same `.env` files the bundler would.
const MODE = "production";

/**
 * The ONLY environment values allowed to reach the Capacitor bundle.
 *
 * These are the public Supabase project URL and the publishable (client-safe)
 * API key. The Supabase secret/service-role key is deliberately absent.
 */
const CLIENT_SAFE_ENV_KEYS = [
  "VITE_SUPABASE_URL",
  "VITE_SUPABASE_PUBLISHABLE_KEY",
] as const;

/**
 * Absolute origin of the deployed Vercel/Nitro server that hosts the TanStack
 * Start server functions (order emails, admin order status, combos, phone
 * password reset).
 *
 * The Capacitor WebView serves the app from `http://localhost`, so the
 * server-function RPC URLs -- which TanStack emits as relative paths -- would
 * otherwise resolve against the device instead of your backend. This value is
 * injected as a build-time constant rather than an `import.meta.env` variable so
 * that the client env surface stays exactly the two keys above.
 *
 * Set `MOBILE_SERVER_ORIGIN` in `.env` (see `.env.example`).
 */
// `loadEnv` must run first: Vite does NOT populate `process.env` from `.env`
// files, it only resolves them through `loadEnv`. Reading `process.env` first
// therefore silently yielded "" and baked an empty origin into the bundle, so the
// RPC retarget in `mobile/main.tsx` became a no-op. `rawEnv` is the source of
// truth; `process.env` is kept only as a shell-level override (e.g. CI).
const rawEnv = loadEnv(MODE, projectRoot, "");

const serverOrigin = (
  rawEnv.MOBILE_SERVER_ORIGIN ??
  process.env.MOBILE_SERVER_ORIGIN ??
  ""
).trim();
const clientSafeEnv: Record<string, string> = {};
const missingKeys: string[] = [];

for (const key of CLIENT_SAFE_ENV_KEYS) {
  const value = rawEnv[key];
  if (value) clientSafeEnv[key] = value;
  else missingKeys.push(key);
}

if (missingKeys.length > 0) {
  throw new Error(
    `[vite.mobile.config] Refusing to build the Capacitor bundle.\n` +
      `Missing required client-safe env var(s): ${missingKeys.join(", ")}\n` +
      `Add them to ${path.join(projectRoot, ".env")} (see .env.example). ` +
      `These are the public Supabase URL and publishable key -- never the ` +
      `service-role/secret key.`,
  );
}

if (serverOrigin && !/^https?:\/\//i.test(serverOrigin)) {
  throw new Error(
    `[vite.mobile.config] MOBILE_SERVER_ORIGIN must be an absolute http(s) URL, got: "${serverOrigin}"`,
  );
}

/**
 * Scratch directory for the TanStack server-function bundle.
 *
 * Deliberately outside `dist/` so it can never be picked up by Capacitor's
 * `webDir` or by the release packaging step.
 */
const serverScratchDir = path.join(
  projectRoot,
  ".tanstack/mobile-server-build",
);

/**
 * Reclaims the client entry and output layout from `@tanstack/react-start`.
 *
 * See the comment at the call site for the full rationale.
 */
function capacitorStaticShellPlugin() {
  const shellInput = { index: path.join(mobileRoot, "index.html") };

  return {
    name: "mana-santa:capacitor-static-shell",
    // Registered after tanstackStart so this `config` result is merged last.
    enforce: "post" as const,
    config() {
      return {
        environments: {
          client: {
            build: {
              outDir: mobileOutDir,
              emptyOutDir: true,
              ssr: false,
              rollupOptions: { input: shellInput },
              rolldownOptions: { input: shellInput },
            },
          },
          // TanStack's Vite server environment is named `ssr`. Redirecting it
          // here keeps the server-function bundle out of the Capacitor webDir.
          ssr: {
            build: {
              outDir: serverScratchDir,
              emptyOutDir: true,
            },
          },
        },
      };
    },
  };
}

export default defineConfig({
  // The Capacitor artifact is a static client-only bundle. No Nitro/SSR server is
  // emitted, so the server functions are reached over the network instead.
  nitro: false,

  // Lovable injects every `VITE_*` var from the project-root `.env` when this is
  // left enabled. Disable it so this file stays the single, auditable source of
  // truth for what reaches the client bundle.
  envDefine: false,

  // Enables the tanstackStart() server-function transform. Required for the
  // server/client boundary; see the note at the top of this file.
  //
  // `srcDirectory` is resolved relative to Vite's `root`, which is `mobile/`
  // below, so `../src` points at the real application source directory.
  tanstackStart: {
    srcDirectory: "../src",
    client: {
      entry: "../mobile/main",
    },
  },

  vite: {
    root: mobileRoot,
    // Capacitor serves assets from a local file/http origin, so all asset URLs
    // must be relative.
    base: "./",

    // Read `.env` from the project root rather than `mobile/`.
    envDir: projectRoot,

    // Deliberately narrow: no variable in `.env` uses this prefix, so Vite
    // implicitly exposes nothing. The two approved keys below are injected
    // explicitly via `define`, which makes the allowlist exhaustive and reviewable.
    envPrefix: "VITE_MANA_SANTA_CAPACITOR_",

    define: {
      ...Object.fromEntries(
        CLIENT_SAFE_ENV_KEYS.map((key) => [
          `import.meta.env.${key}`,
          JSON.stringify(clientSafeEnv[key]),
        ]),
      ),
      __MOBILE_SERVER_ORIGIN__: JSON.stringify(serverOrigin),
    },

    build: {
      outDir: mobileOutDir,
      emptyOutDir: true,
      // A static SPA shell: no SSR/prerender pass over the route tree.
      ssr: false,
      rollupOptions: {
        input: path.join(mobileRoot, "index.html"),
      },
    },

    // `@tanstack/react-start` expects to own the whole client pipeline: it
    // rewrites the client entry to its own virtual entry module and relies on a
    // Nitro/SSR pass to emit `index.html`. A Capacitor artifact is a plain static
    // SPA, so take the entry and the output directories back.
    //
    // This plugin is registered after `tanstackStart` (see `plugins` below), and
    // Vite merges plugin `config` results in order, so these values win:
    //
    //   - client: use `mobile/index.html` as the entry, so Vite performs normal
    //     HTML emit and injects the hashed entry script and stylesheet.
    //   - client: write straight into the Capacitor webDir.
    //   - server: write the server-function bundle to a scratch directory
    //     *outside* webDir. It is not needed at runtime on the device and must
    //     never be packaged -- it contains the service-role Supabase client and
    //     the SMTP/nodemailer implementation.
    plugins: [capacitorStaticShellPlugin()],
  },
});
