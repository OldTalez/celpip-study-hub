// LEARNING NOTE: a "Worker" is a small program Cloudflare runs when someone visits the site.
// This one only hands back the bundled files (see scripts/build-assets.mjs). Nothing is stored.
import assets from "./assets-bundle.mjs"

const decode = (b64) => Uint8Array.from(atob(b64), (c) => c.charCodeAt(0))

export default {
  async fetch(request) {
    if (request.method !== "GET" && request.method !== "HEAD") return new Response("Method not allowed", { status: 405 })
    let path = new URL(request.url).pathname
    if (path.endsWith("/")) path += "index.html"
    const hit = assets[path]
    if (!hit) return new Response("Not found", { status: 404 })
    // Why: the service worker file and the page must always be re-checked so phones pick up new
    // versions; everything else is versioned through the service worker's own cache.
    const fresh = path === "/sw.js" || path === "/index.html" || path === "/manifest.webmanifest"
    return new Response(request.method === "HEAD" ? null : decode(hit.b64), {
      headers: {
        "content-type": hit.type,
        "cache-control": fresh ? "no-cache" : "public, max-age=3600",
        "x-content-type-options": "nosniff",
        "referrer-policy": "no-referrer",
      },
    })
  },
}
