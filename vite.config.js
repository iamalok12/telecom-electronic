import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// Lets `npm run dev` open the plain HTML pages in public/ without ".html",
// the same way the live site does.
const STANDALONE_PAGES = ['/security-zone']

const standalonePages = {
  name: 'standalone-pages',
  configureServer(server) {
    server.middlewares.use((req, res, next) => {
      const [path, query] = req.url.split('?')
      const page = path.replace(/\/$/, '')
      if (STANDALONE_PAGES.includes(page)) req.url = `${page}.html${query ? `?${query}` : ''}`
      next()
    })
  },
}

export default defineConfig({
  plugins: [react(), tailwindcss(), standalonePages],
})
