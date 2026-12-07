import { defineConfig } from 'vitest/config'

export default defineConfig({
  test: {
    globals: true,
    coverage: {
      provider: 'v8',
      reporter: ['clover', 'json', 'lcov', 'text', 'text-summary'],
      exclude: ['**/bundle-metadata.ts'], // Rollup injects the bundle version and update time.
    },
  },
})
