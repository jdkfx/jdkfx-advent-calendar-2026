import { readdir, readFile, mkdir, writeFile } from 'node:fs/promises'
import { parsePost } from '../src/lib/post-content.js'

const siteName = 'jdkfx-advent-calendar-2026'
const defaultDescription = '2026年12月の日記を綴るアドベントカレンダーです。'
const configuredUrl = process.env.SITE_URL
  || (process.env.VERCEL_PROJECT_PRODUCTION_URL && `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`)
const origin = configuredUrl ? new URL(configuredUrl).origin : undefined
if (origin && !/^https?:\/\//.test(origin)) throw new Error('SITE_URL must use http or https')
const template = await readFile(new URL('../dist/index.html', import.meta.url), 'utf8')
const output = new URL('../dist/social/posts/', import.meta.url)
await mkdir(output, { recursive: true })

const escape = (value) => value.replace(/[&<>"']/g, (char) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
})[char])

function render(title, description, path, type) {
  const tags = [
    ['name', 'twitter:card', 'summary'],
    ['name', 'twitter:title', title],
    ['name', 'twitter:description', description],
    ['property', 'og:title', title],
    ['property', 'og:description', description],
    ['property', 'og:type', type],
    ['property', 'og:site_name', siteName],
    ['property', 'og:locale', 'ja_JP'],
  ]
  if (origin) tags.push(['property', 'og:url', new URL(path, origin).href])
  return template
    .replace(/<title>[^]*?<\/title>/, `<title>${escape(title)}</title>`)
    .replace(/<meta name="description"[^>]*>/, `<meta name="description" content="${escape(description)}" />`)
    .replace('</head>', `${tags.map(([attr, name, value]) => `    <meta ${attr}="${name}" content="${escape(value)}" />`).join('\n')}\n  </head>`)
}

await writeFile(new URL('../dist/index.html', import.meta.url), render(siteName, defaultDescription, '/', 'website'))
const postsDirectory = new URL('../src/posts/', import.meta.url)
for (const file of await readdir(postsDirectory)) {
  if (!/^2026-12-(?:0[1-9]|[12]\d|3[01])\.md$/.test(file)) continue
  const date = file.slice(0, -3)
  const source = await readFile(new URL(file, postsDirectory), 'utf8')
  const { title } = parsePost(source, date)
  const description = `${date}の日記「${title}」。${defaultDescription}`
  await writeFile(new URL(`${date}.html`, output), render(title, description, `/posts/${date}`, 'article'))
}
// Missing dates still load the Vue 404 page, including on direct access.
for (let day = 1; day <= 31; day++) {
  const date = `2026-12-${String(day).padStart(2, '0')}`
  try {
    await writeFile(new URL(`${date}.html`, output), template, { flag: 'wx' })
  } catch (error) {
    if (error.code !== 'EEXIST') throw error
  }
}
