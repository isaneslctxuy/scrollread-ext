/**
 * ScrollRead (卷帙) — Offline Deterministic Article Extractor & Clean Typography Parser
 * Zero external dependencies. Works both on live DOM (content script) and raw HTML strings (Node tests / Demo).
 */

const NOISE_TAGS = new Set(['script', 'style', 'noscript', 'nav', 'footer', 'aside', 'iframe', 'form', 'button', 'svg']);
const NOISE_PATTERN = /(nav|sidebar|footer|comment|cookie|banner|advert|promo|subscribe|newsletter|popup|modal|share|social|related)/i;

export function estimateReadingStats(text) {
  const clean = String(text || '').trim();
  const cjkChars = (clean.match(/[\u4e00-\u9fff]/g) || []).length;
  const latinWords = (clean.replace(/[\u4e00-\u9fff]/g, ' ').match(/[A-Za-z0-9_'-]+/g) || []).length;
  const totalUnits = cjkChars + latinWords;
  const minutes = Math.max(1, Math.ceil(cjkChars / 380 + latinWords / 220));
  return { cjkChars, latinWords, totalUnits, minutes };
}

/**
 * Extract structured readable blocks from raw HTML (Node-safe & browser-safe fallback).
 */
export function extractFromHtmlString(html, { url = '', fallbackTitle = 'Untitled Scroll' } = {}) {
  let cleaned = String(html || '');
  // Strip noisy tags & comments
  cleaned = cleaned
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/<(script|style|noscript|nav|footer|aside|iframe|form|svg)\b[^>]*>[\s\S]*?<\/\1>/gi, '');

  const titleMatch = cleaned.match(/<title[^>]*>([\s\S]*?)<\/title>/i) || cleaned.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i);
  const stripTags = (s) => s.replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/\s+/g, ' ').trim();
  const title = titleMatch ? stripTags(titleMatch[1]) : fallbackTitle;

  // Prefer <article> or <main> if present
  const mainMatch = cleaned.match(/<article\b[^>]*>([\s\S]*?)<\/article>/i) || cleaned.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i);
  const scope = mainMatch ? mainMatch[1] : cleaned;

  const blocks = [];
  const blockRegex = /<(h1|h2|h3|p|blockquote|pre|li)\b[^>]*>([\s\S]*?)<\/\1>/gi;
  let m;
  while ((m = blockRegex.exec(scope)) !== null) {
    const tag = m[1].toLowerCase();
    const text = stripTags(m[2]);
    if (!text) continue;
    if (tag === 'p' && text.length < 18) continue;
    blocks.push({ tag, text });
  }

  const fullText = blocks.map((b) => b.text).join('\n\n');
  const stats = estimateReadingStats(fullText);
  return { title, url, blocks, stats };
}

/**
 * Extract readable article directly from live browser `document`.
 */
export function extractFromDocument(doc) {
  const title = (doc.querySelector('h1')?.textContent || doc.title || 'Untitled Scroll').trim();
  const candidates = Array.from(doc.querySelectorAll('article, main, [role="main"], .post-content, .article-content, .entry-content'));

  let bestEl = null;
  let bestScore = -1;

  for (const el of candidates) {
    const cls = `${el.className || ''} ${el.id || ''}`;
    if (NOISE_PATTERN.test(cls)) continue;
    const textLen = (el.textContent || '').trim().length;
    const pCount = el.querySelectorAll('p').length;
    const linkLen = Array.from(el.querySelectorAll('a')).reduce((s, a) => s + (a.textContent || '').length, 0);
    const linkRatio = textLen > 0 ? linkLen / textLen : 1;
    const score = textLen * (1 - Math.min(0.85, linkRatio)) + pCount * 120;
    if (score > bestScore) {
      bestScore = score;
      bestEl = el;
    }
  }

  const root = bestEl || doc.body;
  const blocks = [];
  const nodes = root.querySelectorAll('h1, h2, h3, p, blockquote, pre, li');
  for (const node of nodes) {
    if (NOISE_TAGS.has(node.tagName.toLowerCase())) continue;
    const cls = `${node.className || ''} ${node.id || ''}`;
    if (NOISE_PATTERN.test(cls)) continue;
    const text = (node.textContent || '').replace(/\s+/g, ' ').trim();
    if (!text) continue;
    const tag = node.tagName.toLowerCase();
    if (tag === 'p' && text.length < 18) continue;
    blocks.push({ tag, text });
  }

  const fullText = blocks.map((b) => b.text).join('\n\n');
  return {
    title,
    url: doc.location?.href || '',
    blocks,
    stats: estimateReadingStats(fullText),
  };
}
