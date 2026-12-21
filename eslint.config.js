import js from '@eslint/js'
import globals from 'globals'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import tseslint from 'typescript-eslint'
import { defineConfig, globalIgnores } from 'eslint/config'

export default defineConfig([
  globalIgnores([
    'dist',
    'apps/**',
    'build',
    '.react-router',
    '.react-router/**',
  ]),

  {
    files: ['**/*.{ts,tsx}'],

    extends: [
      js.configs.recommended,
      tseslint.configs.recommended,
      reactHooks.configs.flat.recommended,
      reactRefresh.configs.vite,
    ],

    languageOptions: {
      globals: globals.browser,
    },
  },

  {
    files: [
      'src/pages/**/*.{ts,tsx}',
      'src/root.tsx',
      'src/layouts/**/*.{ts,tsx}',
    ],

    rules: {
      'react-refresh/only-export-components': 'off',
    },
  },

  {
    files: ['src/designs/*/src/contexts/**/*.{ts,tsx}'],
    rules: {
      'react-refresh/only-export-components': 'off',
    },
  },
])
