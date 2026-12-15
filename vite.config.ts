import { readCounts, url } from './vote.mjs'
import type { ViteDevServer, PreviewServer } from 'vite'

function install(server: ViteDevServer | PreviewServer) {
  let last = 0
  let pending: Promise<number[]> | undefined
  server.middlewares.use('/drinkup-results.json', async (_req, res) => {
    res.setHeader('Content-Type', 'application/json')
    res.setHeader('Cache-Control', 'no-store')
    try {
      if (!pending || Date.now() - last >= 3000) {
        last = Date.now()
        pending = fetch(url + '/results', {
          headers: { 'Accept-Language': 'en', 'Cache-Control': 'no-cache' },
          signal: AbortSignal.timeout(5000),
        }).then(async response => {
          if (!response.ok) throw Error('StrawPoll unavailable')
          return readCounts(await response.text())
        })
      }
      res.end(JSON.stringify(await pending))
    } catch {
      res.statusCode = 502
      res.end('null')
    }
  })
}

export default {
  plugins: [{ name: 'drinkup-results', configureServer: install, configurePreviewServer: install }],
}
