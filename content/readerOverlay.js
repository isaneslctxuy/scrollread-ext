/**
 * ScrollRead (卷帙) — Shadow DOM Isolated Xuan-Paper Reader Overlay
 * Injected on-demand via chrome.scripting.executeScript (minimal activeTab permission).
 */
(() => {
  const HOST_ID = '__scrollread_overlay_host__';
  const existing = document.getElementById(HOST_ID);
  if (existing) {
    existing.remove();
    return;
  }

  const THEMES = {
    moyun:    { accent: '#823B2A', mist: '#2B463C' },
    qinglv:   { accent: '#2F5D73', mist: '#4E8270' },
    dunhuang: { accent: '#9A4530', mist: '#3F6E7D' },
    qingci:   { accent: '#3E6A64', mist: '#6C86A0' },
  };

  const NOISE_RE = /(nav|sidebar|footer|comment|cookie|banner|advert|promo|subscribe|newsletter|popup|modal|share|social|related)/i;

  function extractArticle() {
    const title = (document.querySelector('h1')?.textContent || document.title || 'Untitled Scroll').trim();
    const candidates = Array.from(document.querySelectorAll('article, main, [role="main"], .post-content, .article-content, .entry-content'));
    let best = null;
    let bestScore = -1;
    for (const el of candidates) {
      if (NOISE_RE.test(`${el.className || ''} ${el.id || ''}`)) continue;
      const len = (el.textContent || '').trim().length;
      const pCount = el.querySelectorAll('p').length;
      const linkLen = Array.from(el.querySelectorAll('a')).reduce((s, a) => s + (a.textContent || '').length, 0);
      const score = len * (1 - Math.min(0.85, len > 0 ? linkLen / len : 1)) + pCount * 120;
      if (score > bestScore) { bestScore = score; best = el; }
    }
    const root = best || document.body;
    const blocks = [];
    for (const n of root.querySelectorAll('h1,h2,h3,p,blockquote,pre,li')) {
      if (NOISE_RE.test(`${n.className || ''} ${n.id || ''}`)) continue;
      const text = (n.textContent || '').replace(/\s+/g, ' ').trim();
      const tag = n.tagName.toLowerCase();
      if (!text || (tag === 'p' && text.length < 18)) continue;
      blocks.push({ tag, text });
    }
    return { title, url: location.href, domain: location.hostname, blocks };
  }

  const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const article = extractArticle();
  const cfg = window.__SCROLLREAD_BOOT__ || { theme: 'moyun', isPro: false };
  let themeId = THEMES[cfg.theme] ? cfg.theme : 'moyun';
  let fontSize = 18;
  const highlights = [];

  const host = document.createElement('div');
  host.id = HOST_ID;
  host.style.cssText = 'position:fixed;inset:0;z-index:2147483647;';
  const shadow = host.attachShadow({ mode: 'open' });

  function render() {
    const pal = THEMES[themeId] || THEMES.moyun;
    const bodyHtml = article.blocks.map((b, i) => {
      if (b.tag === 'h1') return '';
      if (b.tag === 'h2') return `<h2>${esc(b.text)}</h2>`;
      if (b.tag === 'h3') return `<h3>${esc(b.text)}</h3>`;
      if (b.tag === 'blockquote') return `<blockquote>${esc(b.text)}</blockquote>`;
      if (b.tag === 'pre') return `<pre><code>${esc(b.text)}</code></pre>`;
      if (b.tag === 'li') return `<p class="li">· ${esc(b.text)}</p>`;
      return `<p data-idx="${i}">${esc(b.text)}</p>`;
    }).join('');

    shadow.innerHTML = `
      <style>
        * { box-sizing: border-box; }
        .backdrop { position:fixed; inset:0; background:#FBF9F4; color:#1A1C1A; overflow-y:auto; font-family:'PingFang SC','Noto Sans SC','Microsoft YaHei',-apple-system,sans-serif; }
        .bar { position:sticky; top:0; z-index:10; background:rgba(251,249,244,0.94); border-bottom:1px solid rgba(26,28,26,0.10); padding:12px 28px; display:flex; align-items:center; justify-content:space-between; gap:12px; backdrop-filter:blur(6px); }
        .brand { display:flex; align-items:center; gap:10px; font-family:'Noto Serif SC','Songti SC',Georgia,serif; font-weight:700; font-size:15px; }
        .seal { background:#823B2A; color:#FBF9F4; padding:3px 7px; border-radius:2px; font-size:12px; letter-spacing:2px; }
        .tools { display:flex; align-items:center; gap:8px; flex-wrap:wrap; }
        .btn { height:30px; padding:0 11px; border-radius:4px; border:1px solid rgba(26,28,26,0.18); background:#FBF9F4; color:#1A1C1A; font-size:12px; cursor:pointer; }
        .btn.primary { background:${pal.accent}; border-color:${pal.accent}; color:#FBF9F4; font-weight:600; }
        .paper { max-width:740px; margin:36px auto 72px; padding:44px 52px 56px; background:#FBF9F4; border:1.5px solid rgba(26,28,26,0.22); outline:0.75px solid rgba(26,28,26,0.09); outline-offset:-5px; border-radius:2px; }
        h1 { font-family:'Noto Serif SC','Songti SC',Georgia,serif; font-size:32px; line-height:1.35; margin:0 0 12px; color:#1A1C1A; }
        .meta { font-size:13px; color:#4A504C; padding-bottom:20px; margin-bottom:28px; border-bottom:1px solid rgba(26,28,26,0.10); }
        .content { font-size:${fontSize}px; line-height:1.88; color:#1A1C1A; }
        .content p { margin:0 0 20px; }
        .content h2 { font-family:'Noto Serif SC',Georgia,serif; font-size:22px; margin:32px 0 14px; color:#1A1C1A; border-left:3px solid ${pal.accent}; padding-left:12px; }
        .content h3 { font-size:18px; margin:24px 0 10px; }
        .content blockquote { margin:20px 0; padding:12px 18px; background:#F4F1EB; border-left:3px solid ${pal.accent}; color:#4A504C; }
        .content pre { background:#F4F1EB; padding:14px 16px; border-radius:4px; overflow-x:auto; font-size:13px; line-height:1.55; }
        .hl-bar { margin-top:24px; padding:12px 16px; background:#F4F1EB; border-radius:4px; font-size:12.5px; color:#4A504C; }
      </style>
      <div class="backdrop">
        <div class="bar">
          <div class="brand"><span class="seal">卷帙</span><span>ScrollRead · ${esc(article.domain)}</span></div>
          <div class="tools">
            <button class="btn" id="srSmall">A-</button>
            <button class="btn" id="srLarge">A+</button>
            <button class="btn" id="srSaveQuote">摘录选中句</button>
            <button class="btn primary" id="srExportMd">导出 Obsidian (.md)</button>
            <button class="btn" id="srClose">退出书卷 (Esc)</button>
          </div>
        </div>
        <article class="paper">
          <h1>${esc(article.title)}</h1>
          <div class="meta">${esc(article.domain)} · ${article.blocks.length} 段 · 宣纸护眼排印（选中任意句子点“摘录选中句”）</div>
          <div class="content">${bodyHtml || '<p>未能从此页面识别出长文正文。</p>'}</div>
          <div class="hl-bar" id="srStatus">已收集 ${highlights.length} 条朱砂摘录。</div>
        </article>
      </div>`;

    shadow.getElementById('srClose').onclick = () => host.remove();
    shadow.getElementById('srSmall').onclick = () => { fontSize = Math.max(14, fontSize - 2); render(); };
    shadow.getElementById('srLarge').onclick = () => { fontSize = Math.min(26, fontSize + 2); render(); };
    shadow.getElementById('srSaveQuote').onclick = () => {
      const sel = String(shadow.getSelection ? shadow.getSelection() : window.getSelection()).trim();
      if (!sel || sel.length < 6) {
        shadow.getElementById('srStatus').textContent = '请先用鼠标选中一段正文再点击摘录。';
        return;
      }
      highlights.push({ text: sel });
      shadow.getElementById('srStatus').textContent = `已收入第 ${highlights.length} 条摘录：“${sel.slice(0, 28)}…”`;
    };
    shadow.getElementById('srExportMd').onclick = () => {
      const md = [
        '---',
        `title: "${article.title.replace(/"/g, '\\"')}"`,
        `source: "${article.url}"`,
        `saved_at: "${new Date().toISOString().slice(0, 10)}"`,
        'tags: [scrollread]',
        '---',
        '',
        `# ${article.title}`,
        '',
        ...(highlights.length ? ['## Highlights', '', ...highlights.map((h) => `> ${h.text}\n`), '---', ''] : []),
        ...article.blocks.map((b) => (b.tag === 'h2' ? `## ${b.text}\n` : `${b.text}\n`)),
      ].join('\n');
      const blob = new Blob([md], { type: 'text/markdown;charset=utf-8' });
      const u = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = u;
      a.download = `${article.title.replace(/[^a-zA-Z0-9\u4e00-\u9fff]+/g, '-').slice(0, 40) || 'scrollread'}.md`;
      a.click();
      setTimeout(() => URL.revokeObjectURL(u), 1000);
    };
  }

  render();
  document.documentElement.appendChild(host);
  window.addEventListener('keydown', function onEsc(e) {
    if (e.key === 'Escape') { host.remove(); window.removeEventListener('keydown', onEsc); }
  });
})();
