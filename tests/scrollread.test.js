import test from 'node:test';
import assert from 'node:assert/strict';

import { extractFromHtmlString, estimateReadingStats } from '../engine/extractor.js';
import { buildObsidianMarkdown } from '../engine/markdownExporter.js';
import { wrapQuoteLines, renderQuoteCardSvg } from '../engine/quoteCard.js';

test('extractFromHtmlString strips nav/script noise and extracts clean article blocks', () => {
  const html = `
    <html><head><title>Calm Tools</title><script>alert(1)</script></head>
    <body>
      <nav><a href="/">Home</a></nav>
      <article>
        <h1>Calm Tools Outlast Hype</h1>
        <p>Local-first software respects your focus and keeps your notes readable decades from now without subscription anxiety.</p>
        <blockquote>Good typography removes friction instead of adding decoration.</blockquote>
      </article>
      <footer>Copyright 2027</footer>
    </body></html>`;
  const art = extractFromHtmlString(html, { url: 'https://example.com/calm' });
  assert.equal(art.title, 'Calm Tools');
  assert.equal(art.blocks.length, 3);
  assert.ok(!art.blocks.some((b) => b.text.includes('Copyright')));
  assert.ok(estimateReadingStats('宣纸留白，阅读如临静案。').cjkChars >= 10);
});

test('buildObsidianMarkdown produces valid YAML frontmatter and highlight callouts', () => {
  const md = buildObsidianMarkdown({
    article: { title: 'Test Essay', url: 'https://example.com', stats: { minutes: 4 }, blocks: [{ tag: 'p', text: 'Body text paragraph.' }] },
    highlights: [{ text: 'Highlighted sentence.', note: 'My margin note' }],
    solarTerm: '冬至',
    savedAt: '2027-01-01T00:00:00Z',
  });
  assert.match(md, /^---[\s\S]*title: "Test Essay"/);
  assert.match(md, /> Highlighted sentence\./);
  assert.match(md, /My margin note/);
});

test('wrapQuoteLines & renderQuoteCardSvg render clean NaN-free 3:4 Song-woodblock quote cards', () => {
  const lines = wrapQuoteLines('真正高级的界面从不喧哗，宣纸底色与留白是为了替眼睛省下每天三小时的视觉摩擦。', 16, 10);
  assert.ok(lines.length >= 2);
  const svg = renderQuoteCardSvg({
    quote: lines.join(''),
    note: '克制即力量',
    articleTitle: '冷静复利',
    sourceDomain: 'crismon.studio',
    themeId: 'qingci',
    isPro: true,
  });
  assert.match(svg, /^<svg /);
  assert.match(svg, /#FBF9F4/);
  assert.ok(!svg.includes('NaN'));
});
