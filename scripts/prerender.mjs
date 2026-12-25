/**
 * Runs after `vite build`. Saves every public page as a ready-made HTML file so
 * Google can read it without running JavaScript.
 *
 * New public page? Add it to PAGES below, to src/App.jsx and to public/sitemap.xml.
 */
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { dirname, resolve } from 'node:path'
import { pathToFileURL } from 'node:url'

const PAGES = {
  '/': ['products', 'solutions', 'partners'],
  '/products': ['products', 'categories'],
  '/solutions': ['solutions'],
  '/partners': ['partners'],
  '/contact': [],
  '/cctv-installation-patna': [],
  '/cctv-camera-price-patna': [],
}
const OPERATION_PAGES = ['', '/login', '/products', '/partners', '/solutions', '/enquiries', '/promotions']
const FIRESTORE = 'https://firestore.googleapis.com/v1/projects/telecom-electronics/databases/(default)/documents'

const decode = (v) => {
  if ('arrayValue' in v) return (v.arrayValue.values ?? []).map(decode)
  if ('mapValue' in v) return decodeFields(v.mapValue.fields)
  if ('integerValue' in v) return Number(v.integerValue)
  if ('nullValue' in v) return null
  return Object.values(v)[0]
}
const decodeFields = (fields = {}) =>
  Object.fromEntries(Object.entries(fields).map(([k, v]) => [k, decode(v)]))

async function fetchCollection(name) {
  const docs = []
  let pageToken = ''
  try {
    do {
      const res = await fetch(`${FIRESTORE}/${name}?pageSize=300&pageToken=${encodeURIComponent(pageToken)}`, {
        signal: AbortSignal.timeout(15000),
      })
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      const body = await res.json()
      for (const d of body.documents ?? []) docs.push({ id: d.name.split('/').pop(), ...decodeFields(d.fields) })
      pageToken = body.nextPageToken ?? ''
    } while (pageToken)
  } catch (error) {
    // The page still works: it loads this data in the browser instead.
    console.warn(`[prerender] WARNING: could not load "${name}" (${error.message}). It will be missing from the saved HTML.`)
    return []
  }
  return docs
}

const dist = resolve('dist')
const template = await readFile(resolve(dist, 'index.html'), 'utf8')
if (!template.includes('<!--app-head-->') || !template.includes('<div id="root"></div>')) {
  throw new Error('index.html must contain <!--app-head--> and <div id="root"></div>')
}
const { render } = await import(pathToFileURL(resolve('dist-ssr/entry-server.js')).href)

const save = async (file, html) => {
  await mkdir(dirname(resolve(dist, file)), { recursive: true })
  await writeFile(resolve(dist, file), html)
}

function buildPage(url, marker, data) {
  globalThis.__INITIAL_DATA__ = data
  let body = render(url)
  // React puts <title>, <meta> and <link> first; they belong in <head>.
  const head = body.match(/^(?:<title[^>]*>[^<]*<\/title>|<meta[^>]*>|<link[^>]*>)*/)[0]
  body = body.slice(head.length)
  if (!head.includes('<title')) throw new Error(`No <title> found for ${url}`)
  const json = JSON.stringify(data).replace(/</g, '\\u003c')
  return template
    .replace('<!--app-head-->', () => head)
    .replace('<div id="root"></div>', () =>
      `<div id="root" data-prerendered="${marker}">${body}</div>\n    <script>window.__INITIAL_DATA__=${json}</script>`)
}

const collections = {}
for (const name of new Set(Object.values(PAGES).flat())) collections[name] = await fetchCollection(name)
collections.partners.sort((a, b) => a.name.localeCompare(b.name))

for (const [url, names] of Object.entries(PAGES)) {
  const data = Object.fromEntries(names.map((n) => [n, collections[n]]))
  await save(url === '/' ? 'index.html' : `${url.slice(1)}.html`, buildPage(url, url, data))
}
await save('404.html', buildPage('/404', '404', {}))

const adminShell = template.replace('<!--app-head-->', '<title>Operations | Telecom Electronics</title><meta name="robots" content="noindex, nofollow" />')
for (const page of OPERATION_PAGES) await save(`operation${page}.html`, adminShell)

console.log(`[prerender] Saved ${Object.keys(PAGES).length} public pages. Products included: ${collections.products.length}`)
process.exit(0)
