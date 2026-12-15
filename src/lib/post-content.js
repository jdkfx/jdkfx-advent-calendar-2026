import MarkdownIt from 'markdown-it'

const markdown = new MarkdownIt({ html: true })

/** @param {string} source @param {string} date */
export function parsePost(source, date) {
  const tokens = markdown.parse(source, {})
  const headingIndex = tokens.findIndex((token) => token.type === 'heading_open' && token.tag === 'h1')
  const heading = headingIndex >= 0 ? tokens[headingIndex + 1] : undefined
  const title = heading?.children
    ?.filter((token) => token.type !== 'html_inline')
    .map((token) => token.type === 'softbreak' || token.type === 'hardbreak' ? ' ' : token.content)
    .join('').trim() || date

  return { date, title, html: markdown.render(source) }
}
