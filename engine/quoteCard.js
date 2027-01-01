/**
 * ScrollRead (卷帙) — 3:4 Song-Woodblock Xuan-Paper Quote Card Vector Generator (900x1200)
 * Deterministic bilingual line-wrapping + Five-Color mineral themes + dual chop seals.
 */

const THEMES = {
  moyun:    { accent: '#823B2A', mist: '#2B463C', gold: '#C2A066' },
  qinglv:   { accent: '#2F5D73', mist: '#4E8270', gold: '#A57850' },
  dunhuang: { accent: '#9A4530', mist: '#3F6E7D', gold: '#C49A45' },
  qingci:   { accent: '#3E6A64', mist: '#6C86A0', gold: '#B89A62' },
};

function esc(s) {
  return String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

/**
 * Measure approximate glyph width (CJK = 1.0, ASCII = 0.54) and wrap cleanly without orphan punctuation.
 */
export function wrapQuoteLines(text, maxUnits = 19, maxLines = 11) {
  const raw = String(text || '').replace(/\s+/g, ' ').trim();
  if (!raw) return ['开卷有益，留白见意。'];
  const lines = [];
  let cur = '';
  let units = 0;

  for (const ch of Array.from(raw)) {
    const isCjk = /[\u4e00-\u9fff\u3000-\u303f\uff00-\uffef]/.test(ch);
    const w = isCjk ? 1.0 : 0.54;
    if (units + w > maxUnits && cur.length > 0) {
      // Avoid breaking inside an English word
      if (!isCjk && ch !== ' ' && cur.includes(' ') && !cur.endsWith(' ')) {
        const lastSpace = cur.lastIndexOf(' ');
        const tail = cur.slice(lastSpace + 1);
        if (tail.length < 12) {
          lines.push(cur.slice(0, lastSpace).trim());
          cur = tail + ch;
          units = Array.from(cur).reduce((s, c) => s + (/[\u4e00-\u9fff]/.test(c) ? 1 : 0.54), 0);
          continue;
        }
      }
      lines.push(cur.trim());
      cur = ch === ' ' ? '' : ch;
      units = ch === ' ' ? 0 : w;
    } else {
      cur += ch;
      units += w;
    }
  }
  if (cur.trim()) lines.push(cur.trim());
  if (lines.length > maxLines) {
    const clipped = lines.slice(0, maxLines);
    clipped[maxLines - 1] = clipped[maxLines - 1].replace(/[，。,.；;]?$/, '……');
    return clipped;
  }
  return lines;
}

export function renderQuoteCardSvg({
  quote,
  note = '',
  articleTitle = '书卷摘录',
  sourceDomain = '',
  term = { name: '冬至', phenology: '蚯蚓结 · 麋角解 · 水泉动' },
  themeId = 'moyun',
  isPro = false,
}) {
  const pal = THEMES[themeId] || THEMES.moyun;
  const W = 900;
  const H = 1200;
  const lines = wrapQuoteLines(quote, 19, 10);
  const lineH = 54;
  const startY = Math.max(290, 480 - Math.floor((lines.length * lineH) / 2));

  const quoteTspans = lines
    .map((ln, idx) => `<text x="108" y="${startY + idx * lineH}" fill="#1A1C1A" font-family="Noto Serif SC,Songti SC,Georgia,serif" font-size="32" font-weight="600" letter-spacing="1.2">${esc(ln)}</text>`)
    .join('\n');

  const noteY = startY + lines.length * lineH + 46;
  const noteBlock = note
    ? `<rect x="108" y="${noteY}" width="684" height="84" rx="4" fill="#F4F1EB" stroke="#1A1C1A" stroke-opacity="0.08"/>
       <rect x="108" y="${noteY}" width="4" height="84" fill="${pal.accent}"/>
       <text x="130" y="${noteY + 30}" fill="#4A504C" font-family="PingFang SC,Microsoft YaHei,sans-serif" font-size="14">眉批 · MARGIN NOTE</text>
       <text x="130" y="${noteY + 60}" fill="#1A1C1A" font-family="Noto Serif SC,Microsoft YaHei,sans-serif" font-size="19">${esc(note.slice(0, 34))}</text>`
    : '';

  const watermark = isPro
    ? ''
    : `<text x="${W - 88}" y="${H - 64}" text-anchor="end" fill="#4A504C" fill-opacity="0.65" font-family="PingFang SC,sans-serif" font-size="14">Excerpted with ScrollRead · Crismon Studio</text>`;

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="${esc(articleTitle)}">
  <defs>
    <filter id="scrollGrain">
      <feTurbulence type="fractalNoise" baseFrequency="0.82" numOctaves="3" stitchTiles="stitch"/>
      <feColorMatrix type="saturate" values="0"/>
    </filter>
  </defs>

  <rect width="${W}" height="${H}" fill="#FBF9F4"/>
  <rect width="${W}" height="${H}" filter="url(#scrollGrain)" opacity="0.042"/>
  <path d="M0,${H} L0,${H - 170} Q240,${H - 255} 480,${H - 188} T900,${H - 210} L900,${H} Z" fill="${pal.mist}" fill-opacity="0.065"/>

  <!-- Song Woodblock Double Rule -->
  <rect x="44" y="44" width="${W - 88}" height="${H - 88}" fill="none" stroke="#1A1C1A" stroke-opacity="0.25" stroke-width="2"/>
  <rect x="52" y="52" width="${W - 104}" height="${H - 104}" fill="none" stroke="#1A1C1A" stroke-opacity="0.11" stroke-width="1"/>

  <!-- Top Left Baiwen Seal -->
  <rect x="88" y="94" width="58" height="30" rx="2" fill="#823B2A"/>
  <text x="117" y="115" text-anchor="middle" fill="#FBF9F4" font-family="Noto Serif SC,Songti SC,SimSun,serif" font-size="16" font-weight="700" letter-spacing="3">卷帙</text>
  <text x="162" y="115" fill="#4A504C" font-family="PingFang SC,Microsoft YaHei,sans-serif" font-size="15">${esc(term.name)} · ${esc(term.phenology)}</text>

  <!-- Top Right Zhuwen Seasonal Seal -->
  <rect x="${W - 140}" y="94" width="52" height="52" rx="2" fill="none" stroke="#823B2A" stroke-width="1.8"/>
  <text x="${W - 114}" y="127" text-anchor="middle" fill="#823B2A" font-family="Noto Serif SC,Songti SC,SimSun,serif" font-size="18" font-weight="700">${esc(term.name)}</text>

  <!-- Opening Hairline Quote Mark -->
  <line x1="88" y1="210" x2="148" y2="210" stroke="${pal.accent}" stroke-width="3"/>

  <!-- Main Quote -->
  ${quoteTspans}
  ${noteBlock}

  <!-- Source Colophon -->
  <line x1="88" y1="${H - 180}" x2="${W - 88}" y2="${H - 180}" stroke="#1A1C1A" stroke-opacity="0.13" stroke-width="1"/>
  <text x="88" y="${H - 134}" fill="#1A1C1A" font-family="Noto Serif SC,Microsoft YaHei,sans-serif" font-size="20" font-weight="700">${esc(articleTitle.slice(0, 32))}</text>
  <text x="88" y="${H - 102}" fill="#4A504C" font-family="PingFang SC,sans-serif" font-size="14.5">${esc(sourceDomain || 'ScrollRead Book Archive')}</text>

  <text x="88" y="${H - 64}" fill="#4A504C" font-family="Noto Serif SC,Songti SC,serif" font-size="16" letter-spacing="3">宣纸护眼 · 书卷留白</text>
  ${watermark}
</svg>`;
}
