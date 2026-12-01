import MarkdownIt from 'markdown-it'

const markdown = new MarkdownIt({ html: false })
const files = import.meta.glob<string>('../posts/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
})

export interface Post {
  date: string
  title: string
  html: string
}

export const posts: Post[] = Object.entries(files).flatMap(([path, source]) => {
  const date = path.match(/\/(2026-12-(?:0[1-9]|[12]\d|3[01]))\.md$/)?.[1]
  if (!date) return []

  const tokens = markdown.parse(source, {})
  const headingIndex = tokens.findIndex((token) => token.type === 'heading_open' && token.tag === 'h1')
  const heading = headingIndex >= 0 ? tokens[headingIndex + 1] : undefined
  const title = heading?.children
    ?.filter((token) => token.type !== 'html_inline')
    .map((token) => token.type === 'softbreak' || token.type === 'hardbreak' ? ' ' : token.content)
    .join('').trim() || date

  return [{ date, title, html: markdown.render(source) }]
}).sort((a, b) => a.date.localeCompare(b.date))

export function getPost(date: string): Post | undefined {
  return posts.find((post) => post.date === date)
}

export function formatDate(date: string): string {
  return `2026年12月${Number(date.slice(-2))}日`
}
