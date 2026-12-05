const PROFILE_STORAGE_KEY = 'locco_web_chat_profile';

function getChatOrigins() {
  const list = [];
  if (typeof window !== 'undefined') {
    const host = window.location.hostname;
    if (host === 'localhost' || host === '127.0.0.1') {
      list.push('http://127.0.0.1:5173');
    } else if (window.location.origin) {
      list.push(window.location.origin);
    }
  }
  list.push('https://screenmirror-loco.vercel.app');
  list.push('https://loccomirror-api.vercel.app');
  return Array.from(new Set(list));
}

async function fetchChatJson(pathWithQuery, options = {}) {
  const origins = getChatOrigins();
  let lastError = 'Live chat server is currently unreachable.';

  for (const base of origins) {
    try {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 9000);
      const res = await fetch(`${base}/api/support/chat${pathWithQuery}`, {
        cache: 'no-store',
        ...options,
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
      if (err?.message && /passcode|required|access/i.test(err.message)) {
        throw err;
      }
      lastError = err?.message || lastError;
    }
  }

  throw new Error(lastError);
}

export function buildWebsiteThreadEmail(phoneRaw) {
  const digits = String(phoneRaw || '').replace(/\D+/g, '');
  const slug = digits || 'visitor';
  return `web_${slug}@webchat.loccomirror`;
}

export function loadSavedChatProfile() {
  try {
    const raw = localStorage.getItem(PROFILE_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (parsed && parsed.name && parsed.phone && parsed.threadEmail) {
      return parsed;
    }
    return null;
  } catch {
    return null;
  }
}

export function saveChatProfile(profile) {
  try {
    localStorage.setItem(PROFILE_STORAGE_KEY, JSON.stringify(profile));
  } catch {
    // Ignore storage errors in private mode
  }
}

export function clearChatProfile() {
  try {
    localStorage.removeItem(PROFILE_STORAGE_KEY);
  } catch {
    // Ignore
  }
}

export const WebsiteChatService = {
  async getUserMessages(threadEmail, markRead = false) {
    const qs = new URLSearchParams({
      mode: 'user',
      email: threadEmail,
      _t: String(Date.now()),
    });
    if (markRead) qs.set('markRead', 'user');
    return fetchChatJson(`?${qs.toString()}`, {
      method: 'GET',
      headers: { Accept: 'application/json' },
    });
  },

  async sendUserMessage({ threadEmail, name, phone, message }) {
    const cleanName = String(name || '').trim();
    const cleanPhone = String(phone || '').trim();
    const displayLabel = cleanPhone ? `${cleanName} (${cleanPhone})` : cleanName;

    return fetchChatJson('', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        threadEmail,
        userName: displayLabel,
        userPhone: cleanPhone,
        source: 'website',
        senderRole: 'user',
        senderEmail: threadEmail,
        message,
      }),
    });
  },

  async getAdminThreads(passcode) {
    const qs = new URLSearchParams({
      mode: 'admin_threads',
      passcode,
      _t: String(Date.now()),
    });
    return fetchChatJson(`?${qs.toString()}`, {
      method: 'GET',
      headers: {
        Accept: 'application/json',
        'X-Admin-Passcode': passcode,
      },
    });
  },

  async getAdminThreadMessages(threadEmail, passcode) {
    const qs = new URLSearchParams({
      mode: 'admin_thread',
      threadEmail,
      passcode,
      _t: String(Date.now()),
    });
    return fetchChatJson(`?${qs.toString()}`, {
      method: 'GET',
      headers: {
        Accept: 'application/json',
        'X-Admin-Passcode': passcode,
      },
    });
  },

  async sendAdminReply({ threadEmail, userName, userPhone = '', source = 'website', passcode, message }) {
    return fetchChatJson('', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
        'X-Admin-Passcode': passcode,
      },
      body: JSON.stringify({
        threadEmail,
        userName,
        userPhone,
        source,
        senderRole: 'admin',
        senderEmail: 'raghavkainse@gmail.com',
        passcode,
        message,
      }),
    });
  },
};

