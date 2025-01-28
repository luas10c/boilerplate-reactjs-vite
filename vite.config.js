import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import svgr from '@svgr/rollup'

const config = defineConfig({
  plugins: [react({ compiler: true }), tailwindcss(), svgr({ icon: true })],
  resolve: {
    tsconfigPaths: true
  },

  test: {
    environment: 'happy-dom',
    setupFiles: ['tests/setup.ts'],
    include: ['src/**/*.{spec,test}.{ts,tsx}'],

    coverage: {
      provider: 'v8',
      reporter: ['text', 'html', 'lcov'],

      include: ['src/**/*.{ts,tsx}'],
      exclude: [
        'src/**/*.d.ts',
        'src/**/index.{ts,tsx}',

        'src/app.tsx',
        'src/main.tsx',
        'src/router.tsx',

        'src/layouts/**'
      ],

      thresholds: {
        branches: 90,
        functions: 90,
        lines: 90,
        statements: 90
      }
    }
  }
})

export default config
