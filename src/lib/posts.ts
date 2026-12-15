import { parsePost } from './post-content.js'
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

  return [parsePost(source, date)]
}).sort((a, b) => a.date.localeCompare(b.date))

export function getPost(date: string): Post | undefined {
  return posts.find((post) => post.date === date)
}

export function formatDate(date: string): string {
  return `2026年12月${Number(date.slice(-2))}日`
}
