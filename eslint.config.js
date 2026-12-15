import js from "@eslint/js";
import prettier from "eslint-config-prettier";
import jsxA11y from "eslint-plugin-jsx-a11y";
import react from "eslint-plugin-react";
import reactHooks from "eslint-plugin-react-hooks";
import reactRefresh from "eslint-plugin-react-refresh";
import globals from "globals";

const browserFiles = ["src/**/*.js"];
const forBrowser = (config) => ({ ...config, files: browserFiles });

export default [
  { ignores: ["dist"] },
  js.configs.recommended,
  forBrowser(react.configs.flat.recommended),
  forBrowser(react.configs.flat["jsx-runtime"]),
  forBrowser(jsxA11y.flatConfigs.recommended),
  forBrowser(reactHooks.configs.flat.recommended),
  forBrowser(reactRefresh.configs.vite),
  {
    files: browserFiles,
    languageOptions: {
      globals: globals.browser,
      parserOptions: { ecmaFeatures: { jsx: true } },
    },
    settings: { react: { version: "detect" } },
    // Plain JS without PropTypes, which React 19 no longer checks.
    rules: { "react/prop-types": "off" },
  },
  {
    files: ["*.js", "scripts/**/*.js"],
    languageOptions: { globals: globals.node },
  },
  prettier,
];
