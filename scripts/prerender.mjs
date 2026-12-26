// Prerender: po `vite build` vygeneruje hotové HTML pre každú stránku, aby
// Google a sociálne siete videli obsah aj meta tagy bez spúšťania JavaScriptu.
//
// Výstup: dist/index.html a dist/sluzby/<slug>.html. Cloudflare Workers
// (html_handling: auto-trailing-slash) servíruje sluzby/vratniky.html na
// adrese /sluzby/vratniky, teda bez lomky na konci.
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import { dirname, resolve } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const dist = resolve(root, 'dist')
const ssrDir = resolve(root, 'dist-ssr')

const { render, getAllPages, SITE_URL } = await import(
  pathToFileURL(resolve(ssrDir, 'entry-server.js')).href
)
const template = await readFile(resolve(dist, 'index.html'), 'utf8')

const escapeAttr = (s) =>
  s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

// Nahradí hodnotu v tagu, ktorý v šablóne musí byť práve raz.
function replaceOnce(html, regex, replacement, name) {
  const count = (html.match(new RegExp(regex.source, 'g')) ?? []).length
  if (count !== 1) throw new Error(`prerender: "${name}" je v index.html ${count}×, čakal som 1×`)
  return html.replace(regex, replacement)
}

for (const page of getAllPages()) {
  const url = SITE_URL + page.path
  let html = template
  html = replaceOnce(html, /<title>[^<]*<\/title>/, `<title>${escapeAttr(page.title)}</title>`, 'title')
  html = replaceOnce(html, /(<meta property="og:title" content=")[^"]*/, `$1${escapeAttr(page.title)}`, 'og:title')
  html = replaceOnce(html, /(<link rel="canonical" href=")[^"]*/, `$1${url}`, 'canonical')
  html = replaceOnce(html, /(<meta property="og:url" content=")[^"]*/, `$1${url}`, 'og:url')
  if (page.description) {
    const d = escapeAttr(page.description)
    html = replaceOnce(html, /(<meta name="description" content=")[^"]*/, `$1${d}`, 'description')
    html = replaceOnce(html, /(<meta property="og:description" content=")[^"]*/, `$1${d}`, 'og:description')
  }
  // React 19 pri renderovaní na serveri pridá <link rel="preload" as="image">
  // pre každý <img> (na úvodnej stránke 24). Prehliadač by potom sťahoval
  // všetky fotky galérie naraz s vysokou prioritou, preto ich vynecháme.
  const body = render(page.path).replace(/<link rel="preload" as="image"[^>]*\/>/g, '')
  html = replaceOnce(
    html,
    /<div id="root"><\/div>/,
    `<div id="root" data-prerendered="${page.path}">${body}</div>`,
    'div#root',
  )

  const file = page.path === '/' ? 'index.html' : `${page.path.slice(1)}.html`
  await mkdir(dirname(resolve(dist, file)), { recursive: true })
  await writeFile(resolve(dist, file), html)
  console.log(`prerender: ${page.path} → dist/${file}`)
}

// Serverový build bol potrebný iba na prerender, do nasadenia nepatrí.
await rm(ssrDir, { recursive: true, force: true })
