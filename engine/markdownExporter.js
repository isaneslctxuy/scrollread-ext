/**
 * ScrollRead (卷帙) — Clean Obsidian / Notion Markdown Exporter
 * Generates YAML frontmatter, highlights callouts, and structured article body.
 */

function yamlEscape(s) {
  return `"${String(s ?? '').replace(/\\/g, '\\\\').replace(/"/g, '\\"')}"`;
}

export function buildObsidianMarkdown({ article, highlights = [], solarTerm = '', savedAt = new Date().toISOString() }) {
  const lines = [
    '---',
    `title: ${yamlEscape(article.title || 'Untitled')}`,
    `source: ${yamlEscape(article.url || '')}`,
    `saved_at: ${yamlEscape(savedAt.slice(0, 10))}`,
    `reading_minutes: ${article.stats?.minutes || 1}`,
    `solar_term: ${yamlEscape(solarTerm)}`,
    'tags: [scrollread, reading-notes]',
    '---',
    '',
    `# ${article.title || 'Untitled'}`,
    '',
  ];

  if (highlights.length > 0) {
    lines.push('## 朱砂批注与摘录 (Highlights)', '');
    for (const h of highlights) {
      lines.push(`> ${h.text}`);
      if (h.note) lines.push(`> — *批注：${h.note}*`);
      lines.push('');
    }
    lines.push('---', '');
  }

  for (const b of article.blocks || []) {
    if (b.tag === 'h1') lines.push(`# ${b.text}`, '');
    else if (b.tag === 'h2') lines.push(`## ${b.text}`, '');
    else if (b.tag === 'h3') lines.push(`### ${b.text}`, '');
    else if (b.tag === 'blockquote') lines.push(`> ${b.text}`, '');
    else if (b.tag === 'pre') lines.push('```', b.text, '```', '');
    else if (b.tag === 'li') lines.push(`- ${b.text}`);
    else lines.push(b.text, '');
  }

  return lines.join('\n').replace(/\n{3,}/g, '\n\n').trim() + '\n';
}
