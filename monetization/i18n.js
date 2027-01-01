/**
 * Lightweight Bilingual (ZH / EN) Copy Engine with Restrained Guofeng & Imagist English Defaults.
 */

export const BASE_COPY = {
  zh: {
    activateBtn: '激活授权码',
    upgradeBtn: '解锁 Pro 买断版',
    proBadge: 'Pro 已激活',
    freeBadge: '免费版',
    modalTitle: '激活 Creem 永久授权码',
    modalDesc: '输入购买后收到的 Creem License Key，一次买断、本地生效、无需月费订阅。',
    keyPlaceholder: '粘贴您的 Creem License Key...',
    verifyBtn: '立即验证',
    verifying: '正在核验授权...',
    activatedOk: '授权已激活，全功能已解锁。',
    buyLink: '前往 Creem 购买永久版 ↗',
    closeBtn: '关闭',
    privacyNote: '100% 本地离线运算 · 零用户数据上传 · 仅校验授权码时联网。',
    themeLabel: '矿彩主题',
  },
  en: {
    activateBtn: 'Activate Key',
    upgradeBtn: 'Unlock Lifetime Pro',
    proBadge: 'Pro Active',
    freeBadge: 'Free',
    modalTitle: 'Activate Creem License Key',
    modalDesc: 'Paste the license key from your Creem receipt. One-time purchase, zero recurring fees.',
    keyPlaceholder: 'Paste your Creem License Key...',
    verifyBtn: 'Verify & Unlock',
    verifying: 'Verifying license...',
    activatedOk: 'License verified. Pro features unlocked.',
    buyLink: 'Buy Lifetime Pro on Creem ↗',
    closeBtn: 'Close',
    privacyNote: '100% local offline processing. Network used only for license verification.',
    themeLabel: 'Mineral Palette',
  },
};

export function createI18n(customDict = {}, initialLang) {
  const dict = {
    zh: { ...BASE_COPY.zh, ...(customDict.zh || {}) },
    en: { ...BASE_COPY.en, ...(customDict.en || {}) },
  };
  let lang = initialLang || (typeof navigator !== 'undefined' && navigator.language?.startsWith('zh') ? 'zh' : 'en');

  return {
    getLang: () => lang,
    setLang(next) {
      lang = next === 'zh' ? 'zh' : 'en';
      return lang;
    },
    toggle() {
      lang = lang === 'zh' ? 'en' : 'zh';
      return lang;
    },
    t(key) {
      return dict[lang]?.[key] ?? dict.en?.[key] ?? key;
    },
  };
}
