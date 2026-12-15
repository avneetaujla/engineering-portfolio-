import { createServer } from 'vite'
import { createElement } from 'react'
import { renderToString } from 'react-dom/server'
import { readFile, writeFile, mkdir, access } from 'node:fs/promises'

const origin = (
  process.env.SITE_URL ||
  process.env.URL ||
  'https://avneets-portfolio.netlify.app'
).replace(/\/$/, '')

const portfolioCard = {
  file: 'avneet-aujla-robot-arm.jpg',
  type: 'image/jpeg',
  width: 1200,
  height: 630,
  alt: 'Avneet Aujla, Mechanical Engineering. Design, robotics and automation. An industrial robot arm guides a pen across paper.',
}

function metadata(path, title, description, card) {
  const url = origin + '/media/' + card.file
  const properties = {
    description,
    'og:type': 'website',
    'og:site_name': 'Avneet Aujla',
    'og:url': origin + path,
    'og:title': title,
    'og:description': description,
    'og:image': url,
    'og:image:type': card.type,
    'og:image:width': card.width,
    'og:image:height': card.height,
    'og:image:alt': card.alt,
    'twitter:card': 'summary_large_image',
    'twitter:title': title,
    'twitter:description': description,
    'twitter:image': url,
    'twitter:image:alt': card.alt,
  }
  return Object.entries(properties)
    .filter(([, value]) => value != null)
    .map(([key, content]) =>
      createElement('meta', {
        [key.startsWith('og:') ? 'property' : 'name']: key,
        content,
      }),
    )
    .map((tag) => renderToString(tag))
    .join('\n    ')
}

const base = await readFile('dist/index.html', 'utf8')
const vite = await createServer({
  server: { middlewareMode: true, hmr: false, watch: null },
  appType: 'custom',
  optimizeDeps: { noDiscovery: true, include: [] },
})
try {
  const { App, pages } = await vite.ssrLoadModule('/src/App.tsx')
  for (const [path, title, desc, cover, alt] of pages) {
    const html = renderToString(createElement(App, { path }))
    for (const [, url] of html.matchAll(
      /(?:href|src|poster)="(\/[^"]+\.(?:pdf|webp|mp4|svg))"/g,
    ))
      await access('dist' + url)

    // Only project pages supply their own cover and alt text.
    const card = cover
      ? { file: cover + '.webp', type: 'image/webp', alt }
      : portfolioCard
    await access('dist/media/' + card.file)

    const folder = path === '/404' ? 'dist' : 'dist' + path
    await mkdir(folder, { recursive: true })
    const full = title + ' | Avneet Aujla'
    const contents = base
      .replace(/<title>.*?<\/title>/, () =>
        renderToString(createElement('title', null, full)),
      )
      .replace(/<meta\s+name="description"[^>]+>/, () =>
        metadata(path, full, desc, card),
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
