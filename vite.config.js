import { fileURLToPath, URL } from "node:url";
import react from "@vitejs/plugin-react";
import { defineConfig, loadEnv, transformWithOxc } from "vite";
import { sitePlugin } from "./scripts/vite-plugin-site.js";
import { readEnv } from "./src/config/env.js";
import { createSiteConfig } from "./src/config/site.js";

const fromRoot = (path) => fileURLToPath(new URL(path, import.meta.url));

// Lets us write JSX in plain .js files, the way Create React App projects do.
const jsxInJs = {
  name: "jsx-in-js",
  enforce: "pre",
  transform(code, id) {
    if (!/[\\/]src[\\/].*\.js$/.test(id)) return null;
    return transformWithOxc(code, id, { lang: "jsx" });
  },
};

const aliases = [
  "assets",
  "components",
  "config",
  "constants",
  "data",
  "hooks",
  "styles",
  "utils",
];

export default defineConfig(({ mode }) => {
  const env = readEnv(loadEnv(mode, process.cwd()));

  return {
    plugins: [jsxInJs, react(), sitePlugin(createSiteConfig(env))],
    resolve: {
      alias: Object.fromEntries(
        aliases.map((name) => [`@/${name}`, fromRoot(`./src/${name}`)]),
      ),
    },
    optimizeDeps: {
      rolldownOptions: { moduleTypes: { ".js": "jsx" } },
    },
  };
});
