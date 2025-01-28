import { defineConfig } from 'neostaged/config'

export default defineConfig({
  tasks: {
    '**/*.{js,ts,tsx}': [
      'eslint --cache --concurrency=auto'
    ]
  }
})
