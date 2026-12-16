import minecraftLinting from "eslint-plugin-minecraft-linting";
import tsParser from "@typescript-eslint/parser";

export default [
  { ignores: ["archive/**", "dist/**", "lib/**"] },
  {
    files: ["scripts/**/*.ts", "behavior_packs/*/scripts/**/*.js"],
    ignores: ["**/*.d.ts"],
    languageOptions: {
      parser: tsParser,
      ecmaVersion: "latest",
    },
    plugins: {
      "minecraft-linting": minecraftLinting,
    },
    rules: {
      "minecraft-linting/avoid-unnecessary-command": "error",
    },
  },
];
