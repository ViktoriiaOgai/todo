import js from "@eslint/js";
import globals from "globals";
import pluginReact from "eslint-plugin-react";
import json from "@eslint/json";
import markdown from "@eslint/markdown";
import { defineConfig } from "eslint/config";

export default defineConfig([
  // Настройки для JS/JSX
  {
    files: ["**/*.{js,mjs,cjs,jsx}"],
    plugins: { js, react: pluginReact },
    extends: [
      "js/recommended",
      "plugin:react/recommended",       // React правила
      "plugin:prettier/recommended"     // Prettier интеграция
    ],
    languageOptions: {
      globals: globals.browser
    },
    rules: {
      // здесь можно добавить свои правила ESLint
      "react/react-in-jsx-scope": "off" // если используешь React 17+, JSX не требует импорта React
    },
    settings: {
      react: {
        version: "detect" // автоматически определяет версию React
      }
    }
  },

  // Настройки для JSON
  {
    files: ["**/*.json"],
    plugins: { json },
    language: "json/json",
    extends: ["json/recommended"]
  },

  // Настройки для Markdown
  {
    files: ["**/*.md"],
    plugins: { markdown },
    language: "markdown/gfm",
    extends: ["markdown/recommended"]
  }
]);