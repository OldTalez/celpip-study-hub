// LEARNING NOTE: packs the site files into one JavaScript file that the Worker serves from memory.
// Why: Cloudflare's normal static-assets upload is blocked from the cloud build session (same
// reason as the visit guide). The site is small (about 2.5 MB, 0.7 MB zipped), so bundling is fine.
// Output: cloudflare/assets-bundle.mjs (git-ignored, rebuilt on every deploy).
import { readFileSync, writeFileSync, readdirSync, statSync } from "node:fs"
import { join, extname } from "node:path"

const ROOT = new URL("../", import.meta.url).pathname
// Only these top-level entries are part of the site (dev files, tests and docs stay out).
const INCLUDE = ["index.html", "sw.js", "manifest.webmanifest", "robots.txt", "favicon.svg", "css", "js", "fonts"]
const TYPES = { ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".css": "text/css; charset=utf-8", ".webmanifest": "application/manifest+json", ".svg": "image/svg+xml", ".png": "image/png", ".woff2": "font/woff2", ".txt": "text/plain; charset=utf-8" }
const walk = (p) => (statSync(p).isDirectory() ? readdirSync(p).flatMap((f) => walk(join(p, f))) : [p])
const top = readdirSync(ROOT).filter((f) => INCLUDE.includes(f) || /\.png$/.test(f))
const files = {}
for (const t of top) for (const p of walk(join(ROOT, t))) {
  files["/" + p.slice(ROOT.length)] = { type: TYPES[extname(p)] ?? "application/octet-stream", b64: readFileSync(p).toString("base64") }
}
writeFileSync(new URL("../cloudflare/assets-bundle.mjs", import.meta.url), `export default ${JSON.stringify(files)}\n`)
console.log(`Bundled ${Object.keys(files).length} files`)
