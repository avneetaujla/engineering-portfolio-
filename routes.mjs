import { createServer } from 'vite'
import { createElement } from 'react'
import { renderToString } from 'react-dom/server'
import { readFile, writeFile, mkdir, access } from 'node:fs/promises'
const origin = (
  process.env.SITE_URL ||
  process.env.URL ||
  'https://avneets-portfolio.netlify.app'
).replace(/\/$/, '')
const base = await readFile('dist/index.html', 'utf8')
const vite = await createServer({
  server: { middlewareMode: true, hmr: false, watch: null },
  appType: 'custom',
  optimizeDeps: { noDiscovery: true, include: [] },
})
try {
  const { App, pages } = await vite.ssrLoadModule('/src/App.tsx')
  for (const [path, title, desc, img] of pages) {
    const html = renderToString(createElement(App, { path }))
    for (const [, url] of html.matchAll(
      /(?:href|src|poster)="(\/[^"]+\.(?:pdf|webp|mp4|svg))"/g,
    ))
      await access('dist' + url)
    const folder = path === '/404' ? 'dist' : 'dist' + path
    await mkdir(folder, { recursive: true })
    const full = title + ' | Avneet Aujla'
    const contents = base
      .replace(/<title>.*?<\/title>/, '<title>' + full + '</title>')
      .replace(
        /<meta\s+name="description"[^>]+>/,
        '<meta name="description" content="' +
          desc +
          '"><meta property="og:title" content="' +
          full +
          '"><meta property="og:description" content="' +
          desc +
          '"><meta property="og:image" content="' +
          origin +
          '/media/' +
          img +
          '.webp">',
      )
      .replace(
        '<div id="root"></div>',
        () => '<div id="root">' + html + '</div>',
      )
    await writeFile(
      folder + (path === '/404' ? '/404.html' : '/index.html'),
      contents,
    )
  }
  console.log(
    'Pre-rendered ' + pages.length + ' pages and verified referenced media.',
  )
} finally {
  await vite.close()
}
