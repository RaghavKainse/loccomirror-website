import React from 'react';
import { WindowsIcon, AndroidIcon } from './icons/PlatformIcons';
import { ShieldCheck } from 'lucide-react';
import { APP_VERSION, DOWNLOAD_FILES, triggerDownloadEffects } from '../config/downloads';

export function CtaBanner({ onDownloadStarted }) {
  const { windowsExe, androidApk } = DOWNLOAD_FILES;

  const handleDownload = (fileObj) => {
    triggerDownloadEffects({
      platform: fileObj.platform,
      fileName: fileObj.fileName,
      location: 'bottom_cta',
    });
    if (onDownloadStarted) {
      onDownloadStarted(fileObj);
    }
  };

  return (
    <section className="cta-banner-section">
      <div className="container-max">
        <div className="cta-banner-card">
          <div className="cta-banner-text">
            <div className="cta-trust-pill">
              <ShieldCheck size={14} />
              <span>v{APP_VERSION} Signed Release • USB + 5ms Wi-Fi • 100% Free Forever</span>
            </div>
            <h2 className="font-headline-lg cta-banner-title">
              Ready for Zero-Lag Mirroring Over USB or 5ms Wi-Fi?
            </h2>
            <p className="font-body-md cta-banner-desc">
              Download the Windows 1-click installer + Android APK now. Connect over 5GHz Wi-Fi or USB cable, and sign in free with Google inside the app to remove the watermark permanently.
            </p>
          </div>

          <div className="cta-banner-actions">
            <a
              href={windowsExe.url}
              download={windowsExe.fileName}
              onClick={() => handleDownload(windowsExe)}
              className="btn-cta-white"
            >
              <WindowsIcon size={18} color="#0052d1" />
              <span>Download Windows (.EXE)</span>
            </a>

            <a
              href={androidApk.url}
              download={androidApk.fileName}
              onClick={() => handleDownload(androidApk)}
              className="btn-cta-green"
            >
              <AndroidIcon size={18} color="#ffffff" />
              <span>Android APK ({androidApk.sizeLabel})</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default CtaBanner;
