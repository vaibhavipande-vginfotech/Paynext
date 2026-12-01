// Post-build step (runs after `next build`, locally and on Vercel).
//
// Removes the need for script-src 'unsafe-inline': every inline <script> Next.js writes into each
// exported page (page data, theme switcher) is hashed (SHA-256), and the page gets a
// <meta http-equiv="Content-Security-Policy"> that allows only those exact scripts plus same-origin
// script files. Any injected script (XSS) has no matching hash and is blocked by the browser.
//
// The HTTP header policy in vercel.json holds everything a <meta> policy cannot (frame-ancestors, etc.)
// and deliberately has no script-src, so the per-page hash list below is what governs scripts.
import { createHash } from "node:crypto"
import { copyFileSync, existsSync, readdirSync, readFileSync, statSync, writeFileSync } from "node:fs"
import { join, relative, sep } from "node:path"

const dir = (rel) => new URL(rel, import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, "$1")
// out/ = the static export (any static host); .next/server/app/ = the copies Vercel's Next.js builder serves.
const ROOTS = [dir("../out/"), dir("../.next/server/app/")].filter((d) => {
  try { return statSync(d).isDirectory() } catch { return false }
})
const EXECUTABLE = /^\s*$|^\s*type\s*=\s*["']?(text\/javascript|module|application\/javascript)["']?\s*$/i

function htmlFiles(dir) {
  return readdirSync(dir).flatMap((name) => {
    const p = join(dir, name)
    return statSync(p).isDirectory() ? htmlFiles(p) : name.endsWith(".html") ? [p] : []
  })
}

let pages = 0
let total = 0
if (ROOTS.length === 0) throw new Error("CSP: no build output found")
for (const file of ROOTS.flatMap(htmlFiles)) {
  let html = readFileSync(file, "utf8")
  if (html.includes('http-equiv="Content-Security-Policy"')) continue // already processed
  const hashes = new Set()
  for (const m of html.matchAll(/<script(?![^>]*\bsrc=)([^>]*)>([\s\S]*?)<\/script>/g)) {
    const attrs = m[1].replace(/\s(id|nonce|async|defer|crossorigin)(=("[^"]*"|'[^']*'|[^\s>]+))?/gi, "")
    if (!EXECUTABLE.test(attrs)) continue // JSON-LD and other data blocks never execute
    hashes.add(`'sha256-${createHash("sha256").update(m[2], "utf8").digest("base64")}'`)
  }
  const policy = [
    "default-src 'self'",
    `script-src 'self' ${[...hashes].join(" ")}`.trim(),
    "script-src-attr 'none'",
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data: blob:",
    "font-src 'self' data:",
    "connect-src 'self' https://formspree.io https://api.web3forms.com",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
  ].join("; ")
  const meta = `<meta http-equiv="Content-Security-Policy" content="${policy}"/>`
  if (!/<head[^>]*>/.test(html)) throw new Error(`No <head> in ${file}`)
  html = html.replace(/<head[^>]*>/, (tag) => tag + meta) // first thing in <head>, before any script
  writeFileSync(file, html)
  pages++
  total += hashes.size
}
// Static hosting: the Next.js client requests page data as e.g. /platform/coconet/__next.platform.coconet.__PAGE__.txt,
// but the export writes it as platform/coconet/__next.platform/coconet/__PAGE__.txt. Add the flat-named copy
// so client-side navigation finds it on any static host (Vercel's Next.js builder did this mapping itself).
let flat = 0
const outDir = dir("../out/")
if (existsSync(outDir)) {
  const walk = (d) => readdirSync(d).forEach((name) => {
    const p = join(d, name)
    if (!statSync(p).isDirectory()) return
    if (name.startsWith("__next.")) {
      const files = (function all(x) { return readdirSync(x).flatMap((n) => statSync(join(x, n)).isDirectory() ? all(join(x, n)) : [join(x, n)]) })(p)
      for (const f of files) {
        const target = join(d, [name, ...relative(p, f).split(sep)].join("."))
        if (!existsSync(target)) { copyFileSync(f, target); flat++ }
      }
    } else walk(p)
  })
  walk(outDir)
}
console.log(`Static export: added ${flat} flat-named page-data files`)
console.log(`CSP: hashed ${total} inline scripts across ${pages} pages in ${ROOTS.length} folder(s)`)
