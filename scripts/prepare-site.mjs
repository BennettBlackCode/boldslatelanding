// Package only the public parts of the approved design. Keep the preview
// server, contact handler, templates and editable sources out of public/.
import { copyFileSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

const source = 'design/pe/round4'
const output = 'public/slate'
const assets = ['style.css', 'pages.css', 'art.js', 'covers.js', 'page.js', 'conversation.js']
for (const asset of readdirSync(join(source, 'assets'))) {
  if (/^[\w.-]+\.(?:jpg|png|svg|ttf|woff2|txt)$/.test(asset)) assets.push('assets/' + asset)
}
mkdirSync(join(output, 'assets'), { recursive: true })
for (const file of assets) copyFileSync(join(source, file), join(output, file))

const paths = ['/', '/about', '/careers', '/privacy', '/terms', '/industries', '/blog']
for (const section of ['industries', 'blog']) {
  for (const entry of readdirSync(join(source, section), { withFileTypes: true })) {
    if (entry.isDirectory() && /^[a-z0-9-]+$/.test(entry.name)) paths.push('/' + section + '/' + entry.name)
  }
}

const pages = {}
for (const path of paths) {
  const html = readFileSync(join(source, path, 'index.html'), 'utf8')
  const canonical = 'https://www.boldslate.com' + path
  pages[path] = html
    .replace('<meta name="robots" content="noindex,nofollow">', '<link rel="canonical" href="' + canonical + '">')
    .replace(/(src|href)="(?:\.\.\/)*([^"]+)"/g, (original, attr, file) => {
      if (assets.includes(file)) return attr + '="/slate/' + file + '"'
      if (/^\/[a-z0-9/-]+\/$/.test(file)) return 'href="' + file.slice(0, -1) + '"'
      return original
    })
  if (pages[path].includes('noindex') || !pages[path].includes('rel="canonical"')) {
    throw new Error('Check production metadata for ' + path)
  }
}
mkdirSync('src/generated', { recursive: true })
writeFileSync('src/generated/site.json', JSON.stringify(pages))
console.log('Prepared ' + paths.length + ' Bold Slate pages')
