import { marked } from 'marked'
import DOMPurify from 'dompurify'

const renderer = new marked.Renderer()
renderer.link = ({ href, title, text }) =>
  `<a href="${href}" ${title ? `title="${title}"` : ''} target="_blank" rel="noopener noreferrer">${text}</a>`

marked.setOptions({ breaks: true, gfm: true, renderer })

// Renders bold text, links, and line breaks — the "markdown-lite" subset
// used in chat bubbles — and sanitizes the result before it hits v-html.
export function renderMarkdownLite(text) {
  const html = marked.parse(text ?? '')
  return DOMPurify.sanitize(html, {
    ALLOWED_TAGS: ['b', 'strong', 'em', 'i', 'a', 'br', 'p', 'ul', 'ol', 'li', 'code'],
    ALLOWED_ATTR: ['href', 'target', 'rel', 'title'],
  })
}
