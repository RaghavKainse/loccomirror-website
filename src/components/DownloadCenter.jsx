import React, { useState, useMemo } from 'react';
import {
  QrCode,
  ShieldCheck,
  CheckCircle2,
  Copy,
  Check,
  ArrowRight,
  Download,
  Sparkles,
  Smartphone,
  Laptop,
  Wifi,
  Usb,
  BookOpen,
} from 'lucide-react';
import { WindowsIcon, AndroidIcon, AppleIcon } from './icons/PlatformIcons';
import {
  APP_VERSION,
  DOWNLOAD_FILES,
  detectClientOs,
  getAbsoluteUrl,
  triggerDownloadEffects,
} from '../config/downloads';

export function DownloadCenter({ onOpenNotifyModal, onDownloadStarted }) {
  const [showQrCode, setShowQrCode] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const [downloadToast, setDownloadToast] = useState(null);

  const clientOs = useMemo(() => detectClientOs(), []);
  const { windowsExe, windowsZip, androidApk } = DOWNLOAD_FILES;
  const androidDirectLink = getAbsoluteUrl(androidApk.url);

  const handleDownload = (fileObj) => {
    triggerDownloadEffects({
      platform: fileObj.platform,
      fileName: fileObj.fileName,
      location: 'download_center',
    });

    setDownloadToast({
      platform: fileObj.platform,
      filename: fileObj.fileName,
      size: fileObj.sizeLabel,
    });
    setTimeout(() => {
      setDownloadToast(null);
    }, 6000);

    if (onDownloadStarted) {
      onDownloadStarted(fileObj);
    }
  };

  const handleCopyLink = () => {
    navigator.clipboard?.writeText(androidDirectLink);
    setCopiedLink(true);
    setTimeout(() => {
      setCopiedLink(false);
    }, 3000);
  };

  return (
    <section className="download-center-section" id="download">
      <div className="container-max">
        {/* Main Title Header */}
        <div className="section-header-center">
          <span className="section-pill-tag">
            <Sparkles size={14} className="tag-sparkle-icon" />
            Official &amp; Digitally Verified Binaries (v{APP_VERSION})
          </span>
          <h2 className="font-headline-lg section-title">
            Download Locco Mirror — Ready in Under 30 Seconds
          </h2>
          <p className="font-body-lg section-subtitle">
            Install the Windows PC app + Android APK to unlock both <strong>Plug &amp; Play Direct USB</strong> and{' '}
            <strong>5ms Wi-Fi Mirroring with Zero-Jitter Audio</strong>.
          </p>
        </div>

        {/* Global Live Download Toast Notification */}
        {downloadToast && (
          <div className="download-toast-banner" role="status" aria-live="polite">
            <div className="toast-icon-wrapper">
              <CheckCircle2 size={20} color="#10b981" />
            </div>
            <div className="toast-content">
              <div className="toast-title">Download Started!</div>
              <div className="toast-details">
                {downloadToast.filename} ({downloadToast.size})
              </div>
            </div>
            <button
              className="toast-close-btn"
              onClick={() => setDownloadToast(null)}
              aria-label="Close notification"
            >
              ×
            </button>
          </div>
        )}

        {/* Two-Column Download Card */}
        <div className="douwan-main-card">
          <div className="douwan-layout-grid">
            {/* Left Column: Official App Icon & Key Badges */}
            <div className="douwan-brand-column">
              <div className="douwan-app-box">
                <img
                  src="/logo.png"
                  alt="Locco Mirror App Icon"
                  className="douwan-logo-image"
                />
                <div className="douwan-app-shine" />
              </div>

              <div className="douwan-brand-name">LOCCO MIRROR</div>
              <span className="douwan-brand-version">v{APP_VERSION} • 100% Free</span>

              <div className="douwan-badge-list">
                <div className="douwan-badge-item">
                  <Wifi size={14} className="text-emerald" />
                  <span>5ms Wi-Fi Engine</span>
                </div>
                <div className="douwan-badge-item">
                  <Usb size={14} className="text-blue" />
                  <span>Direct USB AOA 2.0</span>
                </div>
                <div className="douwan-badge-item">
                  <ShieldCheck size={14} className="text-emerald" />
                  <span>Zero Adware • Signed</span>
                </div>
              </div>
            </div>

            {/* Right Column: Platform Categories & Download Buttons */}
            <div className="douwan-platforms-column">
              {/* CATEGORY 1: DESKTOP */}
              <div className="platform-category-block">
                <div className="platform-category-header">
                  <div className="platform-category-title-group">
                    <Laptop size={18} className="category-title-icon" />
                    <h3 className="platform-category-title">
                      Step 1 · Desktop PC Client (Receiver, Controls &amp; Virtual Cam)
                    </h3>
                  </div>
                  <div className="platform-category-links">
                    <a href="#user-guide" className="cat-link cat-link-accent">
                      SmartScreen Guide
                    </a>
                    <span className="cat-divider">|</span>
                    <a href="#wifi-mirroring" className="cat-link">5ms Wi-Fi Details</a>
                  </div>
                </div>

                <div className="platform-buttons-row">
                  {/* Windows 64-bit Button (1-Click Signed .EXE) */}
                  <a
                    href={windowsExe.url}
                    download={windowsExe.fileName}
                    onClick={() => handleDownload(windowsExe)}
                    className={`douwan-platform-btn btn-windows ${clientOs === 'windows' ? 'is-device-match' : ''}`}
                    title="Download Locco Mirror 1-Click Installer for Windows 11 / 10 (.exe)"
                  >
                    <div className="btn-icon-box">
                      <WindowsIcon size={24} color="#ffffff" />
                    </div>
                    <div className="btn-label-group">
                      <div className="btn-main-label">
                        Windows 64-bit (.EXE) <span className="btn-version-pill">v{APP_VERSION}</span>
                      </div>
                      <div className="btn-sub-label">
                        1-Click Signed Setup • {windowsExe.sizeLabel} •{' '}
                        <span style={{ textDecoration: 'underline' }}>Direct Install</span>
                      </div>
                    </div>
                    <div className="btn-download-action">
                      <Download size={18} />
                    </div>
                  </a>

                  {/* Windows .ZIP Alternative (For restricted networks) */}
                  <a
                    href={windowsZip.url}
                    download={windowsZip.fileName}
                    onClick={() => handleDownload(windowsZip)}
                    className="douwan-platform-btn btn-macos"
                    style={{ opacity: 0.94 }}
                    title="Alternative compressed .ZIP package for corporate/school firewalls"
                  >
                    <div className="btn-icon-box">
                      <ShieldCheck size={24} color="#ffffff" />
                    </div>
                    <div className="btn-label-group">
                      <div className="btn-main-label">
                        Windows Archive (.ZIP) <span className="btn-version-pill">Alt</span>
                      </div>
                      <div className="btn-sub-label">
                        {windowsZip.sizeLabel} • Same Signed Setup Inside ZIP
                      </div>
                    </div>
                    <div className="btn-download-action">
                      <Download size={18} />
                    </div>
                  </a>
                </div>

                <div style={{ marginTop: '10px', fontSize: '12px', color: 'var(--on-surface-variant)' }}>
                  💡 <strong>Tip:</strong> Install Windows app first — it supports <strong>5ms Wi-Fi Discovery</strong> right out of the box AND can auto-push the Android APK over USB.{' '}
                  <button
                    type="button"
                    onClick={() => onOpenNotifyModal && onOpenNotifyModal('macOS Universal')}
                    style={{
                      background: 'none',
                      border: 'none',
                      padding: 0,
                      color: '#0052d1',
                      fontWeight: 600,
                      cursor: 'pointer',
                      textDecoration: 'underline',
                      fontSize: '12px',
                    }}
                  >
                    Need macOS? Get notified →
                  </button>
                </div>
              </div>

              {/* CATEGORY 2: MOBILE RECEIVER / COMPANION */}
              <div className="platform-category-block">
                <div className="platform-category-header">
                  <div className="platform-category-title-group">
                    <Smartphone size={18} className="category-title-icon" />
                    <h3 className="platform-category-title">
                      Step 2 · Android App (Required for 5ms Wi-Fi, USB &amp; 4K Camera)
                    </h3>
                  </div>
                  <div className="platform-category-links">
                    <button
                      type="button"
                      onClick={() => setShowQrCode(!showQrCode)}
                      className={`qr-toggle-btn ${showQrCode ? 'active' : ''}`}
                    >
                      <QrCode size={16} />
                      <span>{showQrCode ? 'Hide QR Code' : 'Phone QR Scan'}</span>
                    </button>
                  </div>
                </div>

                <div className="platform-buttons-row">
                  {/* Android APK Button */}
                  <a
                    href={androidApk.url}
                    download={androidApk.fileName}
                    onClick={() => handleDownload(androidApk)}
                    className={`douwan-platform-btn btn-android ${clientOs === 'android' ? 'is-device-match' : ''}`}
                    title="Download Locco Mirror Android APK (with 5ms Wi-Fi + USB AOA + 4K Cam)"
                  >
                    <div className="btn-icon-box">
                      <AndroidIcon size={24} color="#ffffff" />
                    </div>
                    <div className="btn-label-group">
                      <div className="btn-main-label">
                        Android APK <span className="btn-version-pill">v{APP_VERSION}</span>
                      </div>
                      <div className="btn-sub-label">
                        5ms Wi-Fi + USB • {androidApk.sizeLabel} • Android 6.0+
                      </div>
                    </div>
                    <div className="btn-download-action">
                      <Download size={18} />
                    </div>
                  </a>

                  {/* iOS Button (COMING SOON) */}
                  <button
                    type="button"
                    onClick={() => onOpenNotifyModal && onOpenNotifyModal('iPhone / iPad')}
                    className="douwan-platform-btn btn-ios"
                    title="Get notified when iOS version releases"
                  >
                    <div className="btn-icon-box">
                      <AppleIcon size={24} color="#ffffff" />
                    </div>
                    <div className="btn-label-group">
                      <div className="btn-main-label">
                        iOS / iPadOS <span className="btn-version-pill soon-pill">Coming Soon</span>
                      </div>
                      <div className="btn-sub-label">
                        Apple App Store • Notify Me
                      </div>
                    </div>
                    <div className="btn-arrow-action">
                      <ArrowRight size={18} />
                    </div>
                  </button>
                </div>

                {/* Interactive Expandable Phone QR Scan Box */}
                {showQrCode && (
                  <div className="douwan-qr-panel">
                    <div className="qr-image-wrapper">
                      <img
                        src={`https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${encodeURIComponent(androidDirectLink)}`}
                        alt="Scan QR code to download Locco Mirror APK directly on phone"
                        className="qr-image"
                        width="110"
                        height="110"
                      />
                    </div>
                    <div className="qr-info-content">
                      <div className="qr-title-row">
                        <h4 className="qr-heading">Scan to Install Directly on Phone</h4>
                        <span className="qr-badge">Direct v{APP_VERSION} APK</span>
                      </div>
                      <p className="qr-instructions">
                        Open your phone camera or Google Lens to scan and download <strong>LoccoMirror.apk</strong> directly — then connect over <strong>5ms Wi-Fi</strong> with zero cables!
                      </p>
                      <div className="qr-actions">
                        <button
                          type="button"
                          onClick={handleCopyLink}
                          className="qr-btn-action"
                        >
                          {copiedLink ? <Check size={14} color="#10b981" /> : <Copy size={14} />}
                          <span>{copiedLink ? 'Link Copied to Clipboard!' : 'Copy Direct APK Link'}</span>
                        </button>
                        <a
                          href={androidApk.url}
                          download={androidApk.fileName}
                          onClick={() => handleDownload(androidApk)}
                          className="qr-btn-action link-only"
                        >
                          <Download size={14} />
                          <span>Direct Browser Download</span>
                        </a>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Bottom Driver & Compatibility Banner */}
          <div className="douwan-bottom-banner">
            <div className="banner-left-trust">
              <ShieldCheck size={18} className="shield-trust-icon" />
              <span className="trust-text">
                Universal UsbDk drivers + 5ms Wi-Fi LAN discovery ready for Samsung, OnePlus, Realme, Xiaomi, Vivo &amp; Motorola.
              </span>
            </div>
            <div className="banner-right-links">
              <span className="trust-pill">5GHz Wi-Fi Ready</span>
              <span className="trust-pill">Free Google Unwatermark</span>
              <a href="#user-guide" className="instructions-link">
                <span>Connection Guide</span>
                <BookOpen size={14} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default DownloadCenter;
