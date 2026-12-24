import { Buffer } from "node:buffer";
import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

function connectionHints(env) {
  const origins = new Set();
  function addOrigin(value) {
    if (!value) return;
    try {
      const url = new URL(value);
      if (["http:", "https:"].includes(url.protocol)) origins.add(url.origin);
    } catch {
      // Relative API paths already share the document connection.
    }
  }
  addOrigin(env.VITE_API_URL);
  const encoded = env.VITE_CLERK_PUBLISHABLE_KEY?.match(/^pk_(?:test|live)_(.+)$/)?.[1];
  if (encoded) {
    const host = Buffer.from(encoded, "base64").toString("utf8").replace(/\$$/, "");
    if (/^[a-z0-9.-]+$/i.test(host)) addOrigin(`https://${host}`);
  }
  return {
    name: "nexhire-connection-hints",
    transformIndexHtml() {
      return [...origins].map(href => ({
        tag: "link", attrs: { rel: "preconnect", href, crossorigin: "use-credentials" },
        injectTo: "head-prepend",
      }));
    },
  };
}

export default defineConfig(({ mode }) => ({
  plugins: [react(), tailwindcss(), connectionHints(loadEnv(mode, process.cwd(), "VITE_"))],
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes("commonjsHelpers.js") || id.includes("vite/preload-helper")) return "commonjs-runtime";
          if (!id.includes("/node_modules/") || id.endsWith(".css")) return;
          if (/\/node_modules\/(react|react-dom|scheduler)\//.test(id)) return "react-vendor";
          if (id.includes("/node_modules/@clerk/")) return "clerk-vendor";
          if (/\/node_modules\/(?:@monaco-editor\/[^/]+|monaco-editor)\//.test(id)) return "monaco-vendor";
          if (/\/node_modules\/(?:@stream-io\/[^/]+|stream-chat(?:-react)?)\//.test(id)) return "stream-vendor";
        },
      },
    },
  },
}));
