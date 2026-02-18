import { unified } from 'unified'
import remarkParse from 'remark-parse'
import remarkRehype from 'remark-html'
import rehypeParse from 'rehype-parse'
import rehypeRemark from 'rehype-remark'
import remarkStringify from 'remark-stringify'

/**
 * Converts Markdown string to HTML for the editor.
 */
export async function htmlFromMarkdown(markdown: string): Promise<string> {
  const result = await unified()
    .use(remarkParse)
    .use(remarkRehype)
    .process(markdown)
  return result.toString()
}

/**
 * Converts HTML from the editor to a clean Markdown string.
 */
export async function markdownFromHTML(html: string): Promise<string> {
  const result = await unified()
    .use(rehypeParse)
    .use(rehypeRemark)
    .use(remarkStringify)
    .process(html)
  return result.toString()
}
