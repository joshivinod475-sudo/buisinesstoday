// @ts-check
import { defineConfig } from 'astro/config';

/** Article links to other websites open in a new tab with rel="noopener".
 *  Links within buisinesstoday.com are left as they are. */
function externalLinksNewTab() {
  const walk = (node) => {
    if (node.type === 'element' && node.tagName === 'a') {
      const href = String(node.properties?.href ?? '');
      if (/^https?:\/\//i.test(href) && !/^https?:\/\/(www\.)?buisinesstoday\.com/i.test(href)) {
        node.properties.target = '_blank';
        node.properties.rel = ['noopener'];
      }
    }
    for (const child of node.children ?? []) walk(child);
  };
  return (tree) => walk(tree);
}

// Sitemaps are built by src/pages/sitemap.xml.ts, news-sitemap.xml.ts and sitemap-index.xml.ts.
export default defineConfig({
  site: 'https://buisinesstoday.com',
  build: { format: 'directory' },
  markdown: { rehypePlugins: [externalLinksNewTab] },
});
