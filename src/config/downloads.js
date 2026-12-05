import confetti from 'canvas-confetti';
import { trackDownload } from '../services/analyticsService';

export const APP_VERSION = '1.0.9';

export const DOWNLOAD_FILES = {
  windowsExe: {
    platform: 'windows',
    url: '/downloads/LoccoMirror_Setup_v1.0.9.exe',
    fileName: 'LoccoMirror_Setup_v1.0.9.exe',
    sizeLabel: '13.8 MB',
    shortLabel: 'Windows 10/11 (64-bit)',
  },
  windowsZip: {
    platform: 'windows_zip',
    url: '/downloads/LoccoMirror_Setup_v1.0.9.zip',
    fileName: 'LoccoMirror_Setup_v1.0.9.zip',
    sizeLabel: '13.3 MB',
    shortLabel: 'Portable ZIP Installer',
  },
  androidApk: {
    platform: 'android',
    url: '/downloads/LoccoMirror.apk',
    fileName: 'LoccoMirror.apk',
    sizeLabel: '14.7 MB',
    shortLabel: 'Android 6.0+ Companion APK',
  },
};

export const ANDROID_CLOUD_FALLBACK =
  'https://github.com/RaghavKainse/screenmirrorLoco/releases/download/v1.0.9/LoccoMirror.apk';

export function getAbsoluteUrl(path) {
  if (typeof window !== 'undefined' && window.location?.origin) {
    return `${window.location.origin}${path}`;
  }
  return `https://www.loccomirror.in${path}`;
}

export function detectClientOs() {
  if (typeof navigator === 'undefined') return 'windows';
  const ua = (navigator.userAgent || '').toLowerCase();
  if (/android/.test(ua)) return 'android';
  if (/windows|win32|win64/.test(ua)) return 'windows';
  return 'other';
}

export function triggerDownloadEffects({ platform, fileName, location }) {
  trackDownload({ platform, fileName, location });
  window.gtag?.('event', 'download_click', {
    platform,
    file_name: fileName,
    location,
  });

  const isAndroid = platform === 'android';
  confetti({
    particleCount: 80,
    spread: 72,
    origin: { y: 0.65 },
    colors: isAndroid
      ? ['#059669', '#10b981', '#ffffff', '#6000d9']
      : ['#0052d1', '#1769ff', '#ffffff', '#00d4ff'],
  });
}

