// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - tanstackStart, viteReact, tailwindcss, tsConfigPaths, nitro (build-only using cloudflare as a default target),
//     componentTagger (dev-only), VITE_* env injection, @ path alias, React/TanStack dedupe,
//     error logger plugins, and sandbox detection (port/host/strictPort).
// You can pass additional config via defineConfig({ vite: { ... }, etc... }) if needed.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";

// GitHub Pages build: the deploy workflow sets GITHUB_PAGES=true and BASE_PATH ("/<repo>/",
// or "/" with a custom domain). The site is then rendered to static HTML at build time.
// Without those variables the build is the normal Lovable one.
const githubPages = process.env["GITHUB_PAGES"] === "true";
const rawBase = process.env["BASE_PATH"] ?? "/";
const base = githubPages ? `/${rawBase.replace(/^\/+|\/+$/g, "")}/`.replace(/^\/\/$/, "/") : "/";

export default defineConfig({
  ...(githubPages ? { vite: { base } } : {}),
  tanstackStart: {
    // Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
    // nitro/vite builds from this
    server: { entry: "server" },
    ...(githubPages
      ? {
          pages: [{ path: "/" }],
          prerender: { enabled: true, autoStaticPathsDiscovery: false },
        }
      : {}),
  },
});
