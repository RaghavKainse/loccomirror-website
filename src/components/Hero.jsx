import React, { useState, useMemo } from 'react';
import {
  ShieldCheck,
  CheckCircle2,
  Sparkles,
  Wifi,
  Usb,
  Video,
  Star,
  Volume2,
  RotateCw,
  Zap,
  Download,
} from 'lucide-react';
import { WindowsIcon, AndroidIcon } from './icons/PlatformIcons';
import {
  APP_VERSION,
  DOWNLOAD_FILES,
  detectClientOs,
  getAbsoluteUrl,
  triggerDownloadEffects,
} from '../config/downloads';

const SIM_MODES = {
  wifi: {
    id: 'wifi',
    label: '5ms Wi-Fi',
    tagText: '5GHz WI-FI • WFV1 + WFA1 ENGINE',
    latency60: '5.6ms',
    latency120: '4.9ms',
    transport: 'Zero-Cable LAN / Hotspot',
    audioLabel: '48kHz Zero-Jitter Audio',
    resText: '1920×1080 • Hardware Sync',
    dropStat: '0 JITTER • ANTI-FREEZE ON',
    bottomLeft: 'Auto PC Discovery + Adaptive Jitter Buffer',
    bottomRight: 'Landscape & Rotation Safe',
    accentColor: '#059669',
    badgeText: 'NO CABLE NEEDED',
  },
  usb: {
    id: 'usb',
    label: 'Direct USB',
    tagText: 'USB 3.2 DIRECT AOA STREAM',
    latency60: '8.9ms',
    latency120: '8.4ms',
    transport: 'Charge + Cast Simultaneously',
    audioLabel: 'Uncompressed 48kHz PCM',
    resText: '3840×2160 (64-bit GPU)',
    dropStat: '0 DROP FRAMES',
    bottomLeft: 'Direct H.265 / H.264 GPU Decode',
    bottomRight: 'PC Mouse & Keys Ready',
    accentColor: '#0052d1',
    badgeText: 'NO USB DEBUGGING',
  },
  cam: {
    id: 'cam',
    label: '4K Webcam',
    tagText: 'LOCCO 4K VIRTUAL CAMERA',
    latency60: '11.4ms',
    latency120: '9.2ms',
    transport: 'OBS / Zoom / Discord Ready',
    audioLabel: 'Local LAN / USB Privacy',
    resText: '3840×2160 @ 60 FPS Sensor',
    dropStat: 'MULTI-LENS SWITCH',
    bottomLeft: 'Front / Rear + Mirror Controls',
    bottomRight: 'Zero Cloud Upload',
    accentColor: '#6000d9',
    badgeText: 'STUDIO OPTICS',
  },
};

export function Hero({ onDownloadStarted }) {
  const [simMode, setSimMode] = useState('wifi');
  const [activeFps, setActiveFps] = useState(120);
  const [orientation, setOrientation] = useState('landscape');
  const [copiedPcLink, setCopiedPcLink] = useState(false);

  const clientOs = useMemo(() => detectClientOs(), []);
  const currentSim = SIM_MODES[simMode];
  const currentLatency = activeFps === 120 ? currentSim.latency120 : currentSim.latency60;

  const { windowsExe, windowsZip, androidApk } = DOWNLOAD_FILES;

  const handleDownloadClick = (fileObj) => {
    triggerDownloadEffects({
      platform: fileObj.platform,
      fileName: fileObj.fileName,
      location: 'hero',
    });
    if (onDownloadStarted) {
      onDownloadStarted(fileObj);
    }
  };

  const handleCopyPcLink = () => {
    const url = getAbsoluteUrl(windowsExe.url);
    navigator.clipboard?.writeText(url);
    window.gtag?.('event', 'copy_pc_link', { location: 'hero' });
    setCopiedPcLink(true);
    setTimeout(() => setCopiedPcLink(false), 3000);
  };

  return (
    <section className="hero-section">
      {/* Ambient Top Glow */}
      <div className="hero-ambient-glow" />

      <div className="container-max hero-container">
        <div className="hero-grid">
          {/* Left Column: High-Conversion Hero Content */}
          <div className="hero-content">
            {/* Brand + Dual Mode Pill */}
            <div className="hero-pill-row">
              <div className="hero-pill">
                <img src="/logo.png" alt="Locco Mirror" className="hero-pill-logo" />
                <span className="hero-pill-dot" />
                <span className="hero-pill-text">
                  v{APP_VERSION} • USB + New 5ms Wi-Fi + 4K Webcam
                </span>
              </div>
              <div className="hero-rating-chip" title="Rated 4.9 out of 5 by gamers & streamers">
                <Star size={12} fill="#eab308" color="#eab308" />
                <span>4.9/5 (2,480+ Users)</span>
              </div>
            </div>

            {/* Main Headline */}
            <h1 className="hero-headline">
              Mirror Phone to PC via USB or{' '}
              <span className="hero-headline-accent">5ms Wi-Fi.</span>{' '}
              Zero Lag.
            </h1>

            {/* Subtitle */}
            <p className="hero-subtitle">
              Stream up to <strong>4K 120 FPS</strong> mobile games and studio 4K webcam to your PC with crisp{' '}
              <strong>48kHz zero-jitter audio</strong>. Connect wirelessly in 1 click over{' '}
              <strong>5ms Dual-Band Wi-Fi</strong> or plug in any standard USB cable — zero root, no USB debugging needed.
            </p>

            {/* Clean Dual Download Buttons in Hero Section */}
            <div className="hero-simple-actions">
              {/* Windows 64-bit 1-Click Installer */}
              <a
                href={windowsExe.url}
                download={windowsExe.fileName}
                className={`hero-simple-btn btn-win-simple ${clientOs === 'windows' ? 'is-recommended-cta' : ''}`}
                onClick={() => handleDownloadClick(windowsExe)}
                title="Download 1-Click Signed Windows Installer (.exe)"
              >
                <WindowsIcon size={20} color="#ffffff" />
                <span className="btn-txt-stack">
                  <span className="btn-main-txt">Download for Windows</span>
                  <span className="btn-sub-micro">
                    {clientOs === 'windows' ? 'Recommended for this PC' : `1-Click Setup • ${windowsExe.sizeLabel}`}
                  </span>
                </span>
                <span className="btn-arch-tag">.EXE</span>
              </a>

              {/* Android APK Download Button */}
              <a
                href={androidApk.url}
                download={androidApk.fileName}
                className={`hero-simple-btn btn-apk-simple ${clientOs === 'android' ? 'is-recommended-cta' : ''}`}
                onClick={() => handleDownloadClick(androidApk)}
                title="Download Locco Mirror Android APK (5ms Wi-Fi + USB AOA)"
              >
                <AndroidIcon size={20} color="#ffffff" />
                <span className="btn-txt-stack">
                  <span className="btn-main-txt">Download Android App</span>
                  <span className="btn-sub-micro">
                    {clientOs === 'android' ? 'Recommended for your Phone' : `Wi-Fi & USB • ${androidApk.sizeLabel}`}
                  </span>
                </span>
                <span className="btn-arch-tag apk-tag">.APK</span>
              </a>
            </div>

            {/* Micro Details + Quick Secondary Options */}
            <div className="hero-file-meta">
              <span>Windows 11 / 10 (v{APP_VERSION} • {windowsExe.sizeLabel})</span>
              <span className="meta-sep">•</span>
              <span>Android 6.0+ ({androidApk.sizeLabel})</span>
              <span className="meta-sep">•</span>
              <span className="meta-free">100% Free Forever</span>
              <span className="meta-sep">•</span>
              <a
                href={windowsZip.url}
                download={windowsZip.fileName}
                onClick={() => handleDownloadClick(windowsZip)}
                className="meta-inline-link"
              >
                .ZIP Archive
              </a>
              <span className="meta-sep">•</span>
              <button
                type="button"
                onClick={handleCopyPcLink}
                className="meta-inline-btn"
                title="Browsing on your phone? Copy the Windows installer link for your PC"
              >
                {copiedPcLink ? '✓ Copied PC Link' : 'On Phone? Copy PC Link'}
              </button>
            </div>

            {/* Trust Highlights */}
            <div className="hero-simple-trust">
              <span className="trust-item">
                <Wifi size={15} className="text-emerald" />
                <span>5ms Wi-Fi Auto-Discovery</span>
              </span>
              <span className="trust-item">
                <Volume2 size={15} className="text-blue" />
                <span>48kHz Zero-Jitter Game Audio</span>
              </span>
              <span className="trust-item">
                <ShieldCheck size={15} className="text-emerald" />
                <span>Signed Setup • Zero Adware</span>
              </span>
              <span className="trust-item">
                <CheckCircle2 size={15} className="text-blue" />
                <span>Free Sign-In Removes Watermark</span>
              </span>
            </div>

            {/* Quick Specs 4-Card Strip */}
            <div className="hero-specs-grid">
              <div className="spec-card">
                <div className="spec-value">~5 ms</div>
                <div className="spec-label">Wi-Fi &amp; USB Engine</div>
              </div>
              <div className="spec-card">
                <div className="spec-value">120 FPS</div>
                <div className="spec-label">Silky Refresh Rate</div>
              </div>
              <div className="spec-card">
                <div className="spec-value">4K UHD</div>
                <div className="spec-label">Screen &amp; Webcam</div>
              </div>
              <div className="spec-card">
                <div className="spec-value">48 kHz</div>
                <div className="spec-label">No-Jitter Sound</div>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Live Studio Simulator */}
          <div className="hero-visual">
            <div className="studio-window-card">
              {/* Window Header */}
              <div className="studio-window-header">
                <div className="studio-window-controls">
                  <span className="window-dot dot-red" />
                  <span className="window-dot dot-yellow" />
                  <span className="window-dot dot-green" />
                  <img src="/logo.png" alt="Locco" className="studio-window-logo" />
                  <span className="studio-window-title">Locco Mirror Studio</span>
                </div>
                <div className="studio-window-badge">
                  <button
                    type="button"
                    className={`fps-toggle-btn ${activeFps === 60 ? 'active' : ''}`}
                    onClick={() => setActiveFps(60)}
                  >
                    60 FPS
                  </button>
                  <button
                    type="button"
                    className={`fps-toggle-btn ${activeFps === 120 ? 'active' : ''}`}
                    onClick={() => setActiveFps(120)}
                  >
                    120 FPS
                  </button>
                  <span className="latency-stat">• {currentLatency}</span>
                </div>
              </div>

              {/* Interactive Transport / Feature Mode Tabs */}
              <div className="studio-mode-switcher" role="tablist" aria-label="Try Connection Modes">
                <button
                  type="button"
                  role="tab"
                  aria-selected={simMode === 'wifi'}
                  className={`studio-mode-btn ${simMode === 'wifi' ? 'active is-wifi' : ''}`}
                  onClick={() => setSimMode('wifi')}
                >
                  <Wifi size={13} />
                  <span>5ms Wi-Fi</span>
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={simMode === 'usb'}
                  className={`studio-mode-btn ${simMode === 'usb' ? 'active' : ''}`}
                  onClick={() => setSimMode('usb')}
                >
                  <Usb size={13} />
                  <span>Direct USB</span>
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={simMode === 'cam'}
                  className={`studio-mode-btn ${simMode === 'cam' ? 'active is-cam' : ''}`}
                  onClick={() => setSimMode('cam')}
                >
                  <Video size={13} />
                  <span>4K Webcam</span>
                </button>
                <button
                  type="button"
                  className="studio-rotate-btn"
                  onClick={() => setOrientation((o) => (o === 'landscape' ? 'portrait' : 'landscape'))}
                  title="Preview Landscape Gaming vs Portrait View"
                >
                  <RotateCw size={12} />
                  <span>{orientation === 'landscape' ? 'Landscape' : 'Portrait'}</span>
                </button>
              </div>

              {/* Viewport Screen Content */}
              <div className={`studio-viewport ${orientation === 'portrait' ? 'is-portrait-sim' : ''}`}>
                <img
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuAoic_m-qe8CVVqjHOND5Y0n4pV8VwGzNM4-SPBshbEHUnIXE9LWdUsDdWxU75xaFlEQRw_FyiKGVMBo3webIu5DaUKYtqzNskKstsDcNFNvFgVa19S0MRNKcMb9GjDlrnBrIGIJfvKoaLJy8qsH6aLjDpulVN_ABUpMPjkhnZ4GZiQk5-CmRj8HsNa5JVpmZH9W5ls_PFhIi25ejIsuyDXWEPhrCLfd0WwQU8RKoUsyyrj4zgUl2Nl"
                  alt="Locco Mirror High-FPS Mobile Screen Mirroring to PC"
                  className={`studio-preview-image ${orientation === 'portrait' ? 'portrait-crop' : ''}`}
                />

                {/* Live Overlay Pill */}
                <div className="studio-live-overlay">
                  <span
                    className="live-ping-dot"
                    style={{ backgroundColor: simMode === 'wifi' ? '#34d399' : '#00ff88' }}
                  />
                  <span className="live-tag-text">{currentSim.tagText}</span>
                </div>

                {/* Live Simulated Hover Controller Preview Bar */}
                <div className="studio-mini-controller" title="Player controller dock always on top">
                  <span>❚❚</span>
                  <span>⟳ Rotate</span>
                  <span>🔊 Audio</span>
                  <span>⛶ Full</span>
                </div>

                {/* Telemetry Badge */}
                <div className="studio-telemetry-badge">
                  <span>{currentSim.resText}</span>
                  <span className="telemetry-separator">•</span>
                  <span className="telemetry-success">{currentSim.dropStat}</span>
                </div>
              </div>

              {/* Live Mode Metrics Strip inside Card */}
              <div className="studio-live-metrics-row">
                <div className="studio-metric-chip">
                  <Zap size={12} style={{ color: currentSim.accentColor }} />
                  <span><strong>{currentLatency}</strong> Sync</span>
                </div>
                <div className="studio-metric-chip">
                  <Volume2 size={12} style={{ color: currentSim.accentColor }} />
                  <span>{currentSim.audioLabel}</span>
                </div>
                <div className="studio-metric-chip">
                  <Sparkles size={12} style={{ color: currentSim.accentColor }} />
                  <span>{currentSim.badgeText}</span>
                </div>
              </div>

              {/* Virtual Control Floating Bar */}
              <div className="studio-bottom-bar">
                <div className="studio-bottom-left">
                  <span className="material-symbols-outlined icon-18 text-primary">
                    {simMode === 'wifi' ? 'wifi' : simMode === 'cam' ? 'videocam' : 'usb'}
                  </span>
                  <span>{currentSim.bottomLeft}</span>
                </div>
                <a
                  href={windowsExe.url}
                  download={windowsExe.fileName}
                  onClick={() => handleDownloadClick(windowsExe)}
                  className="studio-bottom-download-link"
                >
                  <Download size={13} />
                  <span>Try Live on PC</span>
                </a>
              </div>
            </div>

            {/* Overlapping Floating Card: 5ms Wi-Fi + 4K Camera */}
            <div className="camera-floating-card">
              <div className="camera-card-icon">
                <Wifi size={22} />
              </div>
              <div>
                <div className="camera-card-title">New: 5ms Wi-Fi Engine Ready</div>
                <p className="camera-card-desc">
                  Zero-jitter 48kHz audio + instant PC discovery over Wi-Fi or Hotspot. No cables!
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
