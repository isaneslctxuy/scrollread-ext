/**
 * Unified Creem License Key SDK (Zero Dependencies)
 * Works identically across:
 *   - Web Apps & GitHub Pages (localStorage)
 *   - Chrome / Edge / Firefox MV3 Extensions (chrome.storage.local)
 *   - Desktop WebView2 / Tauri / Electron Apps
 *
 * Connects to your hardened verifier (`https://citeready.crismon.studio/api/license/verify`)
 * with strict `product` slug binding to prevent cross-product key reuse.
 */

const DEFAULT_VERIFY_URL = 'https://citeready.crismon.studio/api/license/verify';

function createStorageAdapter(namespace) {
  const keyName = `${namespace}_license_v1`;
  const hasChromeStorage = typeof globalThis.chrome !== 'undefined' && globalThis.chrome?.storage?.local;

  if (hasChromeStorage) {
    return {
      async get() {
        return new Promise((resolve) => {
          globalThis.chrome.storage.local.get([keyName], (res) => resolve(res?.[keyName] || null));
        });
      },
      async set(val) {
        return new Promise((resolve) => {
          globalThis.chrome.storage.local.set({ [keyName]: val }, () => resolve());
        });
      },
      async remove() {
        return new Promise((resolve) => {
          globalThis.chrome.storage.local.remove([keyName], () => resolve());
        });
      },
    };
  }

  return {
    async get() {
      try {
        const raw = globalThis.localStorage?.getItem(keyName);
        return raw ? JSON.parse(raw) : null;
      } catch {
        return null;
      }
    },
    async set(val) {
      try {
        globalThis.localStorage?.setItem(keyName, JSON.stringify(val));
      } catch {
        // Ignore private browsing quota errors
      }
    },
    async remove() {
      try {
        globalThis.localStorage?.removeItem(keyName);
      } catch {
        // Ignore
      }
    },
  };
}

/**
 * Create a product-bound Creem License Client.
 * @param {{ product: string, checkoutUrl: string, instanceName?: string, verifyUrl?: string, fetchImpl?: typeof fetch, storage?: { get: Function, set: Function, remove: Function } }} config
 */
export function createCreemLicenseClient(config) {
  if (!config?.product) {
    throw new Error('createCreemLicenseClient requires a `product` slug matching CREEM_PRODUCT_MAP.');
  }
  const product = String(config.product).trim().toLowerCase();
  const checkoutUrl = config.checkoutUrl || '';
  const verifyUrl = config.verifyUrl || DEFAULT_VERIFY_URL;
  const instanceName = config.instanceName || `${product}-client`;
  const fetchImpl = config.fetchImpl || globalThis.fetch;
  const storage = config.storage || createStorageAdapter(`gf_${product}`);

  return {
    product,
    checkoutUrl,
    verifyUrl,

    async getSaved() {
      const saved = await storage.get();
      if (!saved || !saved.key) return { active: false, tier: 'free', key: '', instanceId: '' };
      return {
        active: Boolean(saved.active),
        tier: saved.tier || 'pro',
        key: saved.key,
        instanceId: saved.instanceId || '',
        verifiedAt: saved.verifiedAt || 0,
      };
    },

    async activate(rawKey) {
      const key = String(rawKey || '').trim();
      if (key.length < 8) {
        return { valid: false, error: 'Please enter a valid Creem license key.' };
      }

      const prev = await storage.get();
      const reuseInstanceId = prev?.key === key ? (prev.instanceId || '') : '';

      try {
        const res = await fetchImpl(verifyUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            key,
            product,
            instanceId: reuseInstanceId,
            instanceName,
          }),
        });
        const data = await res.json().catch(() => ({}));
        if (res.ok && (data.valid || data.status === 'active')) {
          const record = {
            active: true,
            key,
            tier: data.tier || 'pro',
            productId: data.productId || '',
            instanceId: data.instanceId || reuseInstanceId,
            verifiedAt: Date.now(),
          };
          await storage.set(record);
          return { valid: true, ...record };
        }
        return { valid: false, error: data.error || data.reason || 'Invalid or inactive license key.' };
      } catch (err) {
        return { valid: false, error: `Network error verifying license: ${err?.message || err}` };
      }
    },

    async deactivateLocal() {
      await storage.remove();
      return { active: false };
    },
  };
}
