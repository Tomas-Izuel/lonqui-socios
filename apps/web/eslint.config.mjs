import { defineConfig, globalIgnores } from 'eslint/config'
import nextVitals from 'eslint-config-next/core-web-vitals'
import nextTs from 'eslint-config-next/typescript'

const VIEWS_PURE =
  'Las vistas son presentación pura: sin @supabase/* ni funciones de datos importadas directo (CLAUDE.md). Los datos entran por props desde la page.'

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    files: ['src/views/**/*.{ts,tsx}'],
    rules: {
      'no-restricted-imports': [
        'error',
        { patterns: [{ group: ['@supabase/*', '@/server/*'], message: VIEWS_PURE }] },
      ],
    },
  },
  {
    // Páginas y layouts no tocan Supabase: pasan por adaptadores. Excepto las rutas /api.
    files: ['src/app/**/*.{ts,tsx}'],
    ignores: ['src/app/api/**'],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            {
              group: ['@supabase/*', '@/lib/supabase/*', '@/server/*'],
              message: 'Las páginas no importan Supabase ni server/: llaman a un adaptador de src/adapters/ (CLAUDE.md).',
            },
          ],
        },
      ],
    },
  },
  {
    files: ['src/**/*.tsx'],
    rules: {
      'no-restricted-syntax': [
        'error',
        {
          // Un form con `action={función}` (Server Action) queda exento: React fija el método solo y avisa si se lo pasan.
          selector:
            "JSXOpeningElement[name.name='form']:not(:has(JSXAttribute[name.name='method'])):not(:has(JSXAttribute[name.name='action'][value.type='JSXExpressionContainer']))",
          message: 'Todo <form> lleva method="post": sin JS, un form sin method se envía por GET con los campos en la URL.',
        },
      ],
    },
  },
  globalIgnores(['.next/**', 'out/**', 'build/**', 'next-env.d.ts']),
])

export default eslintConfig
