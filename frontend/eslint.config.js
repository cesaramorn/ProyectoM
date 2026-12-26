import js from '@eslint/js'
import globals from 'globals'
import jsdoc from 'eslint-plugin-jsdoc'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import { defineConfig, globalIgnores } from 'eslint/config'

// Funciones con nombre: declaradas o asignadas a una constante.
// Los callbacks anónimos quedan fuera a propósito.
const namedFunctions = [
  'FunctionDeclaration',
  'VariableDeclarator > ArrowFunctionExpression',
  'VariableDeclarator > FunctionExpression',
]

// Con useCallback, el comentario va sobre la constante y no sobre la función interna.
const useCallbackConstants =
  'VariableDeclaration[declarations.0.init.callee.name="useCallback"]'

// A los componentes (en mayúscula) no se les exige @return: siempre devuelven JSX.
// Tampoco a las flechas sin llaves, que a menudo solo llaman a otra función.
const nonComponents = [
  'FunctionDeclaration[id.name=/^[a-z]/]',
  'VariableDeclarator[id.name=/^[a-z]/] > ArrowFunctionExpression[body.type="BlockStatement"]',
  'VariableDeclarator[id.name=/^[a-z]/] > FunctionExpression',
]

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{js,jsx}'],
    extends: [
      js.configs.recommended,
      reactHooks.configs.flat.recommended,
      reactRefresh.configs.vite,
    ],
    languageOptions: {
      globals: globals.browser,
      parserOptions: { ecmaFeatures: { jsx: true } },
    },
  },
  {
    files: ['src/**/*.{js,jsx}', 'scripts/**/*.js'],
    plugins: { jsdoc },
    settings: {
      jsdoc: { mode: 'typescript', tagNamePreference: { returns: 'return' } },
    },
    rules: {
      'jsdoc/require-jsdoc': ['error', {
        require: { FunctionDeclaration: false },
        contexts: [...namedFunctions, useCallbackConstants],
      }],
      'jsdoc/require-description': ['error', { contexts: namedFunctions }],
      'jsdoc/require-param': ['error', { contexts: namedFunctions }],
      'jsdoc/require-param-type': 'error',
      'jsdoc/require-param-description': 'error',
      'jsdoc/check-param-names': 'error',
      'jsdoc/require-returns': ['error', { contexts: nonComponents }],
      'jsdoc/require-returns-type': 'error',
      'jsdoc/require-returns-description': 'error',
      'jsdoc/require-returns-check': 'error',
      'jsdoc/check-tag-names': 'error',
      'jsdoc/check-types': 'error',
      'jsdoc/valid-types': 'error',
    },
  },
])
