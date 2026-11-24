import { defineConfig, globalIgnores } from 'eslint/config'
import tseslint from 'typescript-eslint'

const CORE_PORTABLE =
  'packages/core no importa next, react-dom ni APIs de browser: tiene que viajar a Expo.'

export default defineConfig([
  ...tseslint.configs.recommended,
  {
    files: ['src/**/*.ts'],
    rules: {
      'no-restricted-imports': [
        'error',
        { patterns: [{ group: ['next', 'next/*', 'react-dom', 'react-dom/*'], message: CORE_PORTABLE }] },
      ],
      'no-restricted-globals': [
        'error',
        ...['window', 'document', 'localStorage', 'navigator'].map((name) => ({ name, message: CORE_PORTABLE })),
      ],
    },
  },
  globalIgnores(['node_modules/**']),
])
