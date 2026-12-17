import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";
import prettier from "eslint-config-prettier/flat";

const config = defineConfig([
  ...nextVitals,
  ...nextTs,
  prettier,
  globalIgnores([
    ".next/**",
    "out/**",
    "build/**",
    "node_modules/**",
    "playwright-report/**",
    "test-results/**",
    "next-env.d.ts",
  ]),
  {
    rules: {
      // textos em portuguÃªs tÃªm aspas e apÃ³strofos de sobra
      "react/no-unescaped-entities": "off",
      "@typescript-eslint/no-unused-vars": ["error", { argsIgnorePattern: "^_", varsIgnorePattern: "^_" }],
      "@typescript-eslint/consistent-type-imports": ["error", { fixStyle: "inline-type-imports" }],
      "no-console": ["error", { allow: ["error", "warn"] }],
      eqeqeq: ["error", "always"],
    },
  },
  {
    // fotos vindas do Instagram/galeria sÃ£o exibidas com <img> e tamanho fixo no CSS
    files: [
      "src/features/projetos/**",
      "src/features/eventos/**",
      "src/features/institucional/**",
      "src/features/produtos/**",
    ],
    rules: { "@next/next/no-img-element": "off" },
  },
]);

export default config;
