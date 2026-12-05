import React, { useState, useEffect } from 'react';
import { Download, X, Wifi } from 'lucide-react';
import { WindowsIcon, AndroidIcon } from './icons/PlatformIcons';
import { APP_VERSION, DOWNLOAD_FILES, triggerDownloadEffects } from '../config/downloads';

export function FloatingDownloadBar({ onDownloadStarted }) {
  const [visible, setVisible] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (dismissed) return;
      const y = window.scrollY || 0;
      const dlSection = document.querySelector('#download');
      let inDownloadSection = false;
      if (dlSection) {
        const rect = dlSection.getBoundingClientRect();
        inDownloadSection = rect.top < window.innerHeight * 0.78 && rect.bottom > 100;
      }
      setVisible(y > 540 && !inDownloadSection);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [dismissed]);

  if (!visible || dismissed) return null;

  const { windowsExe, androidApk } = DOWNLOAD_FILES;

  const handleClick = (fileObj) => {
    triggerDownloadEffects({
      platform: fileObj.platform,
      fileName: fileObj.fileName,
      location: 'floating_dock',
    });
    if (onDownloadStarted) {
      onDownloadStarted(fileObj);
    }
  };

  return (
    <aside className="floating-dl-dock" aria-label="Quick Download Bar">
      <div className="floating-dl-inner">
        <div className="floating-dl-brand">
          <img src="/logo.png" alt="Locco Mirror" className="floating-dl-logo" />
          <div className="floating-dl-text">
            <div className="floating-dl-title">
              <span>Locco Mirror v{APP_VERSION}</span>
              <span className="floating-wifi-chip">
                <Wifi size={11} />
                <span>5ms Wi-Fi + USB</span>
              </span>
            </div>
            <div className="floating-dl-sub">100% Free Forever • 4K 120FPS • 48kHz Audio</div>
          </div>
        </div>

        <div className="floating-dl-actions">
          <a
            href={windowsExe.url}
            download={windowsExe.fileName}
            onClick={() => handleClick(windowsExe)}
            className="floating-dl-btn is-win"
          >
            <WindowsIcon size={15} color="#ffffff" />
            <span>Windows (.EXE)</span>
            <Download size={13} />
          </a>
          <a
            href={androidApk.url}
            download={androidApk.fileName}
            onClick={() => handleClick(androidApk)}
            className="floating-dl-btn is-apk"
          >
            <AndroidIcon size={15} color="#ffffff" />
            <span>Android (.APK)</span>
          </a>
          <button
            type="button"
            className="floating-dl-close"
            onClick={() => setDismissed(true)}
            aria-label="Hide floating download bar"
            title="Dismiss"
          >
            <X size={16} />
          </button>
        </div>
      </div>
    </aside>
  );
}

export default FloatingDownloadBar;

