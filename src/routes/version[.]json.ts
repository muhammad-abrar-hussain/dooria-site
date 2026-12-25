import { createFileRoute } from "@tanstack/react-router";
import type {} from "@tanstack/react-start";

// GET /version.json — which build is live, without opening the Vercel dashboard.
//
//   curl -s https://dooria.app/version.json
//
// This site has no release tags: Vercel deploys every push to main, so the commit
// IS the version. Vercel supplies these as system environment variables, available
// to a server handler at request time; they read "unknown" on a local `bun dev`,
// which is correct — a dev server is not a deploy.
//
// Deliberately uncached. A cached answer would keep reporting the previous build
// for an hour after a deploy, which defeats the only reason to ask.
export const Route = createFileRoute("/version.json")({
  server: {
    handlers: {
      GET: async () => {
        const body = {
          commit: process.env["VERCEL_GIT_COMMIT_SHA"]?.slice(0, 7) ?? "unknown",
          branch: process.env["VERCEL_GIT_COMMIT_REF"] ?? "unknown",
          environment: process.env["VERCEL_ENV"] ?? "development",
        };

        return new Response(JSON.stringify(body, null, 2), {
          headers: {
            "Content-Type": "application/json",
            "Cache-Control": "no-store",
          },
        });
      },
    },
  },
});
