import { createCreemLicenseClient } from './monetization/creem-license.js';

const license = createCreemLicenseClient({
  product: 'scrollread',
  checkoutUrl: 'https://www.creem.io/product/prod_1S1ychIhkXkXJ7JVIrahuX',
  instanceName: 'scrollread-chrome',
});

const $ = (id) => document.getElementById(id);
let selectedTheme = 'moyun';
let isPro = false;

async function boot() {
  const saved = await license.getSaved();
  isPro = saved.active;
  if (isPro) {
    $('tierTag').textContent = 'Pro';
    $('statusMsg').textContent = 'Pro 永久版已激活。';
  }

  document.querySelectorAll('.t-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (btn.dataset.t !== 'moyun' && !isPro) {
        $('statusMsg').textContent = '青绿/敦煌/青瓷矿彩主题需 Pro ($15) 解锁。';
        return;
      }
      selectedTheme = btn.dataset.t;
      document.body.dataset.gfTheme = selectedTheme;
      document.querySelectorAll('.t-btn').forEach((x) => x.classList.toggle('active', x.dataset.t === selectedTheme));
    });
  });

  $('btnOpenReader').addEventListener('click', async () => {
    try {
      const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
      if (!tab?.id) return;
      await chrome.scripting.executeScript({
        target: { tabId: tab.id },
        func: (bootCfg) => { window.__SCROLLREAD_BOOT__ = bootCfg; },
        args: [{ theme: selectedTheme, isPro }],
      });
      await chrome.scripting.executeScript({
        target: { tabId: tab.id },
        files: ['content/readerOverlay.js'],
      });
      window.close();
    } catch (err) {
      $('statusMsg').textContent = `无法在系统内部页启动：${err?.message || err}`;
    }
  });

  $('btnActivate').addEventListener('click', async () => {
    $('statusMsg').textContent = '正在核验授权码...';
    const res = await license.activate($('keyInput').value);
    if (res.valid) {
      isPro = true;
      $('tierTag').textContent = 'Pro';
      $('statusMsg').textContent = 'Pro 永久版已解锁！';
    } else {
      $('statusMsg').textContent = res.error;
    }
  });
}

boot();
