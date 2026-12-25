import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    "scratch/**",
    "scripts/**",
    "!scripts/fix-unescaped-entities.ps1",
    "spline-3d-skill/**",
    "warsiwebworks.com-audit/**",
  ]),
  {
    rules: {
      // All unescaped entities have been fixed across the codebase.
      "react/no-unescaped-entities": "error",
      // All `any` types have been replaced with proper types.
      "@typescript-eslint/no-explicit-any": "error",
      // Underscore prefix signals intentional non-use (common in callbacks).
      "@typescript-eslint/no-unused-vars": ["error", {
        "argsIgnorePattern": "^_",
        "varsIgnorePattern": "^_",
        "caughtErrorsIgnorePattern": "^_",
      }],
    },
  },
]);

export default eslintConfig;
