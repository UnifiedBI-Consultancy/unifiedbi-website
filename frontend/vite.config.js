import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { sentryVitePlugin } from '@sentry/vite-plugin'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    // Upload source maps to Sentry during CI/production builds.
    // Only activates when SENTRY_AUTH_TOKEN is present (set as a Vercel build secret).
    // Requires SENTRY_ORG and SENTRY_PROJECT env vars alongside the auth token.
    ...(process.env.SENTRY_AUTH_TOKEN
      ? [sentryVitePlugin({
          org:     process.env.SENTRY_ORG,
          project: process.env.SENTRY_PROJECT,
          // Automatically set the release to the git SHA for error linking.
          release: { inject: true, create: true, finalize: true },
        })]
      : []),
  ],
  build: {
    // Generate source maps so Sentry shows readable stack traces.
    // 'hidden' means maps are created and uploaded to Sentry but never served
    // publicly — source code stays private while errors stay readable.
    sourcemap: process.env.SENTRY_AUTH_TOKEN ? 'hidden' : false,
  },
})
