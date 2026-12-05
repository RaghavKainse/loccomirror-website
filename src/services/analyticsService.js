const API_ORIGINS = () => {
  const list = [];
  if (typeof window !== 'undefined') {
    const host = window.location.hostname;
    if (host === 'localhost' || host === '127.0.0.1') {
      list.push('http://127.0.0.1:5173');
    }
  }
  list.push('https://screenmirror-loco.vercel.app');
  return Array.from(new Set(list));
};

function getVisitorId() {
  try {
    let vid = localStorage.getItem('locco_vid');
    if (!vid) {
      vid =
        typeof crypto !== 'undefined' && crypto.randomUUID
          ? crypto.randomUUID()
          : `v_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 10)}`;
      localStorage.setItem('locco_vid', vid);
    }
    return vid;
  } catch {
    return '';
  }
}

function getVersionFromFile(fileName = '') {
  const m = String(fileName).match(/v?(\d+\.\d+\.\d+)/i);
  return m ? m[1] : '1.1.0';
}

export function trackWebsiteEvent(payload) {
  if (typeof window === 'undefined') return;
  const fullPayload = {
    visitorId: getVisitorId(),
    referrer: document.referrer || '',
    path: window.location.pathname || '/',
    ...payload,
  };
  const json = JSON.stringify(fullPayload);
  const origins = API_ORIGINS();

  for (const base of origins) {
    const endpoint = `${base}/api/website/track`;
    try {
      if (navigator.sendBeacon) {
        const blob = new Blob([json], { type: 'text/plain;charset=UTF-8' });
        if (navigator.sendBeacon(endpoint, blob)) {
          return;
        }
      }
      fetch(endpoint, {
        method: 'POST',
        keepalive: true,
        headers: { 'Content-Type': 'text/plain;charset=UTF-8' },
        body: json,
      }).catch(() => {});
      return;
    } catch {
      // Try next origin
    }
  }
}

export function trackDownload({ platform, fileName, location = 'website', version }) {
  trackWebsiteEvent({
    eventType: 'download',
    platform: platform || 'windows',
    fileName: fileName || '',
    version: version || getVersionFromFile(fileName),
    location,
  });
}

export function trackPageView(path) {
  trackWebsiteEvent({
    eventType: 'pageview',
    platform: 'page',
    location: 'landing',
    path: path || (typeof window !== 'undefined' ? window.location.pathname : '/'),
  });
}

export async function fetchWebsiteAnalytics({ passcode = '', range = '30d' } = {}) {
  const origins = API_ORIGINS();
  let lastError = 'Unable to connect to analytics API';

  for (const base of origins) {
    try {
      const url = `${base}/api/website/analytics?range=${encodeURIComponent(range)}&passcode=${encodeURIComponent(passcode)}`;
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 10000);
      const res = await fetch(url, {
        method: 'GET',
        cache: 'no-store',
        headers: {
          Accept: 'application/json',
          'X-Admin-Passcode': passcode,
        },
        signal: controller.signal,
      });
      clearTimeout(timer);

      const data = await res.json().catch(() => null);
      if (res.ok && data && data.success) {
        return data;
      }
      lastError = data?.message || `HTTP ${res.status}`;
      if (res.status === 403) {
        throw new Error(lastError);
      }
    } catch (err) {
      if (err.message && /passcode|required/i.test(err.message)) {
        throw err;
      }
      lastError = err.message || lastError;
    }
  }

  throw new Error(lastError);
}

