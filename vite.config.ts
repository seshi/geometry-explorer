import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'

const base = '/geometry-explorer/'

function offlineServiceWorker(): Plugin {
  return {
    name: 'geometry-explorer-offline-worker',
    generateBundle(_options, bundle) {
      const assets = Object.keys(bundle)
        .filter((file) => file !== 'sw.js' && file.slice(-4) !== '.map')
        .map((file) => base + file)
      const candidates = [base, base + 'index.html', base + 'manifest.webmanifest', base + 'icons/icon.svg', base + 'icons/maskable.svg', ...assets]
      const precache = candidates.filter((url, index) => candidates.indexOf(url) === index)
      const cacheVersion = assets.reduce((hash, value) => {
        for (let i = 0; i < value.length; i++) hash = (hash * 31 + value.charCodeAt(i)) % 2147483647
        return hash
      }, 7).toString(36)
      const worker = `const CACHE_PREFIX = 'geometry-explorer-'
const CACHE_NAME = CACHE_PREFIX + '${cacheVersion}'
const APP_SCOPE = '/geometry-explorer/'
const PRECACHE_URLS = ${JSON.stringify(precache)}

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(PRECACHE_URLS))
      .then(() => self.skipWaiting())
  )
})

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((key) => key.startsWith(CACHE_PREFIX) && key !== CACHE_NAME).map((key) => caches.delete(key))))
      .then(() => self.clients.claim())
  )
})

self.addEventListener('fetch', (event) => {
  const request = event.request
  const url = new URL(request.url)
  if (request.method !== 'GET' || url.origin !== self.location.origin || !url.pathname.startsWith(APP_SCOPE)) return

  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request).then((response) => {
        if (response.ok) {
          const copy = response.clone()
          caches.open(CACHE_NAME).then((cache) => cache.put(APP_SCOPE, copy))
        }
        return response
      }).catch(async () => (await caches.match(request)) || (await caches.match(APP_SCOPE)) || (await caches.match(APP_SCOPE + 'index.html'))
    )
    return
  }

  event.respondWith(
    caches.match(request).then((cached) => {
      if (cached) return cached
      return fetch(request).then((response) => {
        if (response.ok) {
          const copy = response.clone()
          caches.open(CACHE_NAME).then((cache) => cache.put(request, copy))
        }
        return response
      })
    })
  )
})
`
      this.emitFile({ type: 'asset', fileName: 'sw.js', source: worker })
    }
  }
}

export default defineConfig({
  plugins: [react(), offlineServiceWorker()],
  base
})
