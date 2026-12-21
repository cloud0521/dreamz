import { defineConfig, loadEnv, type Plugin } from 'vite'
import { reactRouter } from '@react-router/dev/vite'
import tailwindcss from '@tailwindcss/vite'
import { handleRsvp } from './api/rsvp.js'
import { designCssIsolationPlugin } from './scripts/design-css-isolation.mjs'

function localRsvpApi(environment: Record<string, string>): Plugin {
  return {
    name: 'dreamz-local-rsvp-api',
    configureServer(server) {
      server.middlewares.use('/api/rsvp', (request, response) =>
        handleRsvp(request, response, environment),
      )
    },
  }
}

export default defineConfig(({ mode }) => {
  const loaded = loadEnv(mode, process.cwd(), '')
  const submissionMode = loaded.RSVP_SUBMISSION_MODE
    || process.env.RSVP_SUBMISSION_MODE
    || 'demo'
  const environment = {
    ...process.env,
    ...loaded,
    RSVP_SUBMISSION_MODE: submissionMode,
  }

  return {
    resolve: {
      dedupe: ['react', 'react-dom'],
    },
    optimizeDeps: {
      exclude: ['framer-motion'],
    },
    plugins: [
      designCssIsolationPlugin(process.cwd()),
      localRsvpApi(environment),
      reactRouter(),
      tailwindcss(),
    ],
    define: {
      'import.meta.env.VITE_DREAMZ_RSVP_DEMO': JSON.stringify(submissionMode === 'demo'),
      'import.meta.env.VITE_DREAMZ_RSVP_INTEGRATION': JSON.stringify(submissionMode === 'integration'),
    },
  }
})

