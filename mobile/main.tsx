import React from "react";
import { createRoot } from "react-dom/client";
import { getRouter } from "../src/router";
import { RouterProvider } from "@tanstack/react-router";
import "../src/styles.css";

// ---------------------------------------------------------------------------
// Server-function RPC origin
// ---------------------------------------------------------------------------
// TanStack compiles every `createServerFn(...).handler(...)` into a thin RPC stub
// that fetches a relative URL (e.g. `/./_serverFn/<hash>`). In a browser that
// resolves against the current origin, which is correct on the web.
//
// Capacitor serves the bundle from a local origin (`http://localhost`), so a
// relative RPC URL would hit the device instead of the backend. We therefore
// register a server-function-scoped `fetch` that retargets only those RPC calls
// at the deployed Vercel/Nitro server.
//
// This is the officially supported hook: TanStack reads it from
// `window.__TSS_START_OPTIONS__.serverFns.fetch`. Scoping it to server functions
// means ordinary requests -- notably the Supabase client, which talks to
// supabase.co directly -- are untouched.
//
// `__MOBILE_SERVER_ORIGIN__` is injected at build time from `MOBILE_SERVER_ORIGIN`
// in `.env`. See `vite.mobile.config.ts`. It is deliberately not an `import.meta.env`
// variable, so the mobile client env surface stays limited to the two public
// Supabase values.
declare const __MOBILE_SERVER_ORIGIN__: string;

const SERVER_ORIGIN: string = __MOBILE_SERVER_ORIGIN__;
const SERVER_FN_PATH = /^\/(?:\.\/)?_serverFn\//;

type TssStartOptions = {
  serverFns?: { fetch?: typeof fetch };
};

declare global {
  interface Window {
    __TSS_START_OPTIONS__?: TssStartOptions;
  }
}

function installServerFnOrigin() {
  if (typeof window === "undefined") return;

  const origin = SERVER_ORIGIN.replace(/\/+$/, "");

  if (!origin) {
    console.warn(
      "[Mana Santa] MOBILE_SERVER_ORIGIN is not set, so server-function calls (order " +
        "notification emails, admin order status, combos, phone password reset) cannot " +
        "reach the backend. Set MOBILE_SERVER_ORIGIN in .env and rebuild. Everything " +
        "else -- browsing, sign-in, cart, checkout, orders -- is unaffected.",
    );
    return;
  }

  const existing = window.__TSS_START_OPTIONS__;
  const previousFetch = existing?.serverFns?.fetch;

  window.__TSS_START_OPTIONS__ = {
    ...existing,
    serverFns: {
      ...existing?.serverFns,
      fetch: (input: RequestInfo | URL, init?: RequestInit) => {
        const raw =
          typeof input === "string"
            ? input
            : input instanceof URL
              ? input.pathname
              : input.url;
        const isServerFnCall =
          typeof raw === "string" && SERVER_FN_PATH.test(raw);

        if (!isServerFnCall) {
          return (previousFetch ?? fetch)(input as RequestInfo, init);
        }

        const path = raw.replace(/^\/(?:\.\/)?/, "/");
        const url = `${origin}${path}`;

        if (input instanceof Request) {
          return fetch(new Request(url, input), init);
        }
        return fetch(url, init);
      },
    },
  };
}

installServerFnOrigin();

async function bootstrap() {
  const router = getRouter();
  const root = document.getElementById("app");
  if (!root) throw new Error("Missing #app element in mobile/index.html");
  const rootNode = createRoot(root);
  rootNode.render(<RouterProvider router={router} />);
}

bootstrap().catch((e) => {
  console.error("Mobile bootstrap failed", e);
});
