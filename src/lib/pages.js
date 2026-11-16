import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import { renderMarkdown } from '@/lib/markdown';

const contentDirectory = path.join(process.cwd(), 'content');

/**
 * Reads a standalone Markdown page from `content/<name>.md`.
 */
export function getContentPage(name) {
  const fullPath = path.join(contentDirectory, `${name}.md`);
  if (!fs.existsSync(fullPath)) {
    return { data: {}, contentHtml: '' };
  }

  const { data, content } = matter(fs.readFileSync(fullPath, 'utf8'));
  const { contentHtml } = renderMarkdown(content);
  return { data, contentHtml };
}
