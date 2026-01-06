import js from '@eslint/js'
import globals from 'globals'
import tseslint from 'typescript-eslint'
import pluginVue from 'eslint-plugin-vue'
import vueParser from 'vue-eslint-parser'
import prettier from 'eslint-plugin-prettier'
import { defineConfig } from 'eslint/config'

export default defineConfig([
  // ✅ 0) 忽略文件（建议放最前面，替代 .eslintignore）
  {
    ignores: [
      '**/node_modules/**',
      '**/dist/**',
      '**/.vite/**',
      '**/coverage/**',
      '**/*.min.*',
    ],
  },

  // 1) 基础 JS / TS / Vue 通用配置
  {
    files: ['**/*.{js,mjs,cjs,ts,mts,cts,vue}'],
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
      globals: {
        ...globals.browser,
        ...globals.node,
        ...globals.jest,
      },
      parser: vueParser,
      parserOptions: {
        parser: tseslint.parser,
        ecmaFeatures: { jsx: true },
        jsxPragma: 'React',
      },
    },
  },

  // 2) eslint:recommended
  js.configs.recommended,

  // 3) TypeScript 推荐规则
  ...tseslint.configs.recommended,

  // 4) Vue3 essential
  pluginVue.configs['flat/essential'],

  // 5) Prettier 推荐规则
  {
    plugins: { prettier },
    rules: {
      ...prettier.configs.recommended.rules,
    },
  },

  // 6) 自定义 rules
  {
    rules: {
      // ✅ 关键：让「引号、分号」完全交给 Prettier，ESLint 不插手
      quotes: 'off',
      '@typescript-eslint/quotes': 'off',
      semi: 'off',
      '@typescript-eslint/semi': 'off',

      // ---------- ESLint ----------
      'no-var': 'error',
      'no-multiple-empty-lines': ['warn', { max: 1 }],
      'no-console': process.env.NODE_ENV === 'production' ? 'error' : 'off',
      'no-debugger': process.env.NODE_ENV === 'production' ? 'error' : 'off',
      'no-unexpected-multiline': 'error',
      'no-useless-escape': 'off',

      // ---------- TypeScript ----------
      '@typescript-eslint/no-unused-vars': 'error',
      '@typescript-eslint/prefer-ts-expect-error': 'error',
      '@typescript-eslint/no-explicit-any': 'off',
      '@typescript-eslint/no-non-null-assertion': 'off',
      '@typescript-eslint/no-namespace': 'off',

      // ---------- Vue ----------
      'vue/multi-word-component-names': 'off',
      'vue/no-mutating-props': 'off',
      'vue/attribute-hyphenation': 'off',

      'prettier/prettier': 'off',
      'linebreak-style': 'off',
    },
  },
])
