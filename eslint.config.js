import globals from "globals";
import pluginJs from "@eslint/js";
import tseslint from "typescript-eslint";
import pluginVue from "eslint-plugin-vue";
import eslintPluginPrettierRecommended from "eslint-plugin-prettier/recommended"


/** @type {import('eslint').Linter.Config[]} */
export default [
  {
    files: ["**/*.{js,mjs,cjs,ts,vue}"],
    linterOptions: {
      reportUnusedDisableDirectives: "error"
    },
  },
  {
    languageOptions: {
      globals: {
        ...globals.browser,
        uni: true,
        wx: true,
      }
    }
  },
  pluginJs.configs.recommended,
  ...tseslint.configs.recommended,
  ...pluginVue.configs["flat/recommended"],
  {
    files: ["**/*.vue",],
    languageOptions: {
      parserOptions: {parser: tseslint.parser}
    },
    plugins: {
      "vue3-strongly-recommended": pluginVue.configs["vue3-strongly-recommended"]
    },
    rules: {
      "no-undef": "off",
      'vue/script-setup-uses-vars': 'error',
      "vue/multi-word-component-names": [
        "error",
        {
          ignores: ["index", 'transfer', 'detail', 'list', 'representative', 'service'] // 关闭组建名称要求以驼峰格式命名
        }
      ],
      "vue/no-mutating-props": [ "off" ],
      "vue/no-irregular-whitespace": [ "off" ],
      "vue/valid-v-on": [ "off" ],
      "@typescript-eslint/no-explicit-any": [ "off" ],
      "@typescript-eslint/no-unused-vars": [ "warn" ],
    }
  },
  {
    files: ["**/*.ts"],
    rules: {
      "@typescript-eslint/no-explicit-any": [
        "off"
      ],
      "@typescript-eslint/no-unused-vars": [
        "off"
      ],
      "@typescript-eslint/no-unsafe-function-type": [
        "off"
      ],

    }
  },
  {
    ignores: [
        ".config/*",
        "**/*.md",
        "**/**.json",
        "**/*.yaml",
        "**/env.*",
        "**/.env.*",
        "**/*.d.*",
        "dist",
        "node_modules",
        "components.d.ts",
        "src/uni_modules/*",
        "src/static/*",
        "src/config.ts",
        "src/env.d.ts",
        "src/shime-uni.d.ts",
        "unpackage",
        "devops",
        ".hbuilderx",
        "package.json",
        "package-lock.json",
        "tsconfig.json",
        "vite.config.ts",
        "shims-uni.d.ts",
        "eslint.config.js"
    ]
  },
  eslintPluginPrettierRecommended
];
