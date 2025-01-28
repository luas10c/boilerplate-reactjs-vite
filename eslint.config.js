import { defineConfig, globalIgnores } from 'eslint/config'

import globals from 'globals'

import js from '@eslint/js'

import ts from 'typescript-eslint'

import stylistic from '@stylistic/eslint-plugin'

import react from '@eslint-react/eslint-plugin'
import tailwindcss from 'eslint-plugin-tailwindcss'

import vitest from '@vitest/eslint-plugin'
import tl from 'eslint-plugin-testing-library'

export default defineConfig([
  globalIgnores(['node_modules', 'dist', 'build', 'coverage']),
  js.configs.recommended,
  ts.configs.recommended,
  {
    name: 'stylistic/customized',
    ...stylistic.configs.customize({
      indent: 2,
      quotes: 'single',
      semi: false,
      commaDangle: 'never',
      jsx: true,
      arrowParens: true,
      braceStyle: '1tbs',
      blockSpacing: true,
      quoteProps: 'consistent',
      jsxQuoteStyle: 'double',
      objectCurlySpacing: 'always'
    })
  },
  react.configs.recommended,
  {
    name: 'tailwindcss/recommended',
    plugins: {
      tailwindcss
    },
    settings: {
      tailwindcss: {
        cssConfigPath: 'src/globals.css'
      }
    },
    rules: {
      ...tailwindcss.configs.recommended.rules
    }
  },
  {
    files: ['**/*.{spec,test}.ts?(x)'],
    languageOptions: {
      globals: {
        ...globals.vitest
      }
    },
    ...vitest.configs.recommended
  },
  {
    files: ['**/*.{spec,test}.ts?(x)'],
    ...tl.configs['flat/react']
  }
])
