import React, { useState } from 'react';
import {
  X,
  CheckCircle2,
  Download,
  Copy,
  Check,
  ShieldCheck,
  Wifi,
  Usb,
  QrCode,
} from 'lucide-react';
import { WindowsIcon, AndroidIcon } from './icons/PlatformIcons';
import {
  DOWNLOAD_FILES,
  getAbsoluteUrl,
  triggerDownloadEffects,
} from '../config/downloads';

export function PostDownloadModal({ fileInfo, onClose }) {
  const [copiedPcLink, setCopiedPcLink] = useState(false);

  if (!fileInfo) return null;

  const isAndroidDownload = fileInfo.platform === 'android';
  const { windowsExe, androidApk } = DOWNLOAD_FILES;
  const androidAbsoluteUrl = getAbsoluteUrl(androidApk.url);
  const windowsAbsoluteUrl = getAbsoluteUrl(windowsExe.url);

  const handleCopyPcLink = () => {
    navigator.clipboard?.writeText(windowsAbsoluteUrl);
    setCopiedPcLink(true);
    setTimeout(() => setCopiedPcLink(false), 3000);
  };

  const handleCompanionClick = (targetFile) => {
    triggerDownloadEffects({
      platform: targetFile.platform,
      fileName: targetFile.fileName,
      location: 'post_download_modal',
    });
  };

  return (
    <div className="post-dl-backdrop" onClick={onClose} role="dialog" aria-modal="true" aria-labelledby="post-dl-heading">
      <div className="post-dl-card" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className="post-dl-close"
          onClick={onClose}
          aria-label="Close download assistant"
        >
          <X size={20} />
        </button>

        {/* Top Confirmation Banner */}
        <div className="post-dl-top">
          <div className="post-dl-check">
            <CheckCircle2 size={24} color="#059669" />
          </div>
          <div>
            <h3 id="post-dl-heading" className="post-dl-title">
              Downloading {fileInfo.fileName}...
            </h3>
            <p className="post-dl-sub">
              {fileInfo.sizeLabel} • Safe Verified Release.{' '}
              <a href={fileInfo.url} download={fileInfo.fileName} className="post-dl-retry">
                Click here if download didn&apos;t start
              </a>
            </p>
          </div>
        </div>

        {/* Two-Column Next Step Assistant */}
        {!isAndroidDownload ? (
          <div className="post-dl-grid">
            {/* Left: Windows SmartScreen 2-Click Visual Help */}
            <div className="post-dl-pane">
              <div className="post-dl-pane-head">
                <ShieldCheck size={17} className="text-blue" />
                <span>Step 1 · Smooth Windows Install (2 Clicks)</span>
              </div>
              <p className="post-dl-pane-desc">
                When you open <strong>{fileInfo.fileName}</strong>, if Windows shows SmartScreen once, just click <strong>More info</strong> → <strong>Run anyway</strong>:
              </p>
              <div className="post-dl-shots">
                <div className="post-dl-shot">
                  <img src="/images/install_step1_more_info.png" alt="Click More info" />
                  <span>1. More info</span>
                </div>
                <div className="post-dl-shot">
                  <img src="/images/install_step2_run_anyway.png" alt="Click Run anyway" />
                  <span>2. Run anyway</span>
                </div>
              </div>
            </div>

            {/* Right: Grab Companion Android APK via QR or Direct */}
            <div className="post-dl-pane is-highlight">
              <div className="post-dl-pane-head">
                <Wifi size={17} className="text-emerald" />
                <span>Step 2 · Get Android App (For 5ms Wi-Fi &amp; USB)</span>
              </div>
              <p className="post-dl-pane-desc">
                Scan with your phone camera to install <strong>LoccoMirror.apk ({androidApk.sizeLabel})</strong> directly — unlock 5ms Wi-Fi discovery right away!
              </p>
              <div className="post-dl-qr-row">
                <img
                  src={`https://api.qrserver.com/v1/create-qr-code/?size=120x120&data=${encodeURIComponent(androidAbsoluteUrl)}`}
                  alt="Scan QR to download Android APK"
                  width="92"
                  height="92"
                  className="post-dl-qr-img"
                />
                <div className="post-dl-qr-meta">
                  <div className="post-dl-qr-badge">
                    <QrCode size={13} />
                    <span>Scan with Phone Camera</span>
                  </div>
                  <a
                    href={androidApk.url}
                    download={androidApk.fileName}
                    onClick={() => handleCompanionClick(androidApk)}
                    className="post-dl-companion-btn is-apk"
                  >
                    <AndroidIcon size={16} color="#ffffff" />
                    <span>Download APK on PC</span>
                    <Download size={14} />
                  </a>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="post-dl-grid">
            {/* Left: Quick Android Tips */}
            <div className="post-dl-pane">
              <div className="post-dl-pane-head">
                <Wifi size={17} className="text-emerald" />
                <span>Step 1 · Open App &amp; Pick Wi-Fi or USB</span>
              </div>
              <ul className="post-dl-steps">
                <li>1. Tap the downloaded <strong>LoccoMirror.apk</strong> and allow installation.</li>
                <li>2. For <strong>5ms Wi-Fi</strong>: connect phone &amp; PC to same Wi-Fi/Hotspot, open the <strong>Wi-Fi</strong> tab, and tap <strong>Scan PCs</strong>.</li>
                <li>3. Or plug in a USB cable via the <strong>Mirror</strong> tab — zero USB debugging required!</li>
              </ul>
            </div>

            {/* Right: Get Windows PC Receiver */}
            <div className="post-dl-pane is-highlight">
              <div className="post-dl-pane-head">
                <Usb size={17} className="text-blue" />
                <span>Step 2 · Install Locco Mirror on Your PC</span>
              </div>
              <p className="post-dl-pane-desc">
                You also need the free <strong>Windows PC Client ({windowsExe.sizeLabel})</strong> running on your computer to receive the mirror &amp; 48kHz audio.
              </p>
              <div className="post-dl-pc-actions">
                <button
                  type="button"
                  onClick={handleCopyPcLink}
                  className="post-dl-copy-btn"
                >
                  {copiedPcLink ? <Check size={15} className="text-emerald" /> : <Copy size={15} />}
                  <span>{copiedPcLink ? 'Copied Windows Link!' : 'Copy Windows Setup Link for PC'}</span>
                </button>
                <a
                  href={windowsExe.url}
                  download={windowsExe.fileName}
                  onClick={() => handleCompanionClick(windowsExe)}
                  className="post-dl-companion-btn is-win"
                >
                  <WindowsIcon size={16} color="#ffffff" />
                  <span>Download Windows .EXE Here</span>
                  <Download size={14} />
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default PostDownloadModal;

