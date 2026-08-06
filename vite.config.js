import { defineConfig, loadEnv } from 'vite'
import vue from '@vitejs/plugin-vue'
import { callGemini } from './api/_gemini.js'

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')

  return {
    plugins: [
      vue(),
      {
        // Vercel's /api/gemini.js serverless function only runs when deployed
        // (or under `vercel dev`). This middleware mirrors its logic so the
        // chat also works locally with plain `vite dev`.
        name: 'gemini-api-dev-middleware',
        configureServer(server) {
          server.middlewares.use('/api/gemini', async (req, res) => {
            if (req.method !== 'POST') {
              res.statusCode = 405
              res.end(JSON.stringify({ error: 'Method not allowed' }))
              return
            }

            const apiKey = env.GEMINI_API_KEY
            if (!apiKey) {
              res.statusCode = 500
              res.setHeader('Content-Type', 'application/json')
              res.end(JSON.stringify({ error: 'Missing GEMINI_API_KEY' }))
              return
            }

            let raw = ''
            for await (const chunk of req) raw += chunk
            const body = raw ? JSON.parse(raw) : {}

            try {
              const { status, data } = await callGemini(body, apiKey)
              res.statusCode = status
              res.setHeader('Content-Type', 'application/json')
              res.end(JSON.stringify(data))
            } catch {
              res.statusCode = 502
              res.setHeader('Content-Type', 'application/json')
              res.end(JSON.stringify({ error: 'Failed to reach Gemini API' }))
            }
          })
        },
      },
    ],
  }
})
