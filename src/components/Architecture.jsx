import React from 'react';
import { Check, X, ShieldCheck, Download } from 'lucide-react';
import { DOWNLOAD_FILES, triggerDownloadEffects } from '../config/downloads';
import { WindowsIcon, AndroidIcon } from './icons/PlatformIcons';

const COMPARISON_ROWS = [
  {
    feature: 'Wireless Wi-Fi Latency & Speed',
    locco: '~5ms Wi-Fi Engine (WFV1+WFA1)',
    douwan: '45–90ms (Paid VIP)',
    scrcpy: 'Requires ADB TCP Setup',
    wifi: '185+ ms (Severe Lag)',
  },
  {
    feature: 'Direct USB Latency (No Dev Mode)',
    locco: '<10ms (Plug & Play AOA 2.0)',
    douwan: '25–35ms (VIP Feature)',
    scrcpy: 'Requires USB Debugging',
    wifi: 'No Wired Option',
  },
  {
    feature: '48kHz Zero-Jitter Game Sound',
    locco: 'Synced Over Both Wi-Fi & USB',
    douwan: 'VIP Subscription Only',
    scrcpy: 'Complex Audio Setup',
    wifi: 'Frequent Audio Desync',
  },
  {
    feature: '10+ Hr Anti-Freeze & Clean Rotate',
    locco: 'WFK1 Recovery + WakeLock Guard',
    douwan: 'Periodic Cuts in Free Tier',
    scrcpy: 'Manual Restart on Drop',
    wifi: 'Drops / Freezes Often',
  },
  {
    feature: 'GPU Hardware Decode Load',
    locco: '<2% CPU (Direct3D 11)',
    douwan: '6% – 10% CPU',
    scrcpy: '8% – 14% CPU',
    wifi: '18%+ High CPU',
  },
  {
    feature: '4K Virtual Webcam (OBS / Zoom)',
    locco: 'Included 100% Free',
    douwan: 'Not Included',
    scrcpy: 'V4L2 Workaround Only',
    wifi: 'Not Included',
  },
  {
    feature: 'Software Price & Time Limit',
    locco: '100% Free Forever • Unlimited',
    douwan: '$29 / Year VIP Paywall',
    scrcpy: 'CLI Only (No GUI)',
    wifi: 'Ads & Session Cutoffs',
  },
];

export function Architecture({ onDownloadStarted }) {
  const { windowsExe, androidApk } = DOWNLOAD_FILES;

  const handleDownload = (fileObj) => {
    triggerDownloadEffects({
      platform: fileObj.platform,
      fileName: fileObj.fileName,
      location: 'comparison_matrix',
    });
    if (onDownloadStarted) {
      onDownloadStarted(fileObj);
    }
  };

  return (
    <section className="comparison-section" id="compare">
      <div className="container-max">
        <div className="section-header-center">
          <span className="section-pill-tag">Head-to-Head Comparison</span>
          <h2 className="font-headline-lg section-title">
            Why Gamers Switch to Locco Mirror Over Alternatives
          </h2>
          <p className="font-body-lg section-subtitle">
            Compare USB AOA, 5ms Wi-Fi performance, internal audio sync, and pricing before you install.
          </p>
        </div>

        <div className="comparison-card">
          <div className="comparison-table-wrap">
            <table className="comparison-table">
              <thead>
                <tr>
                  <th>Feature / Capability</th>
                  <th className="col-locco-head">
                    <div className="col-locco-head-inner">
                      <span>Locco Mirror (v1.0.9)</span>
                      <span className="col-best-badge">FREE &amp; FASTEST</span>
                    </div>
                  </th>
                  <th>DouWan</th>
                  <th>Scrcpy (ADB)</th>
                  <th>Generic Wi-Fi Cast</th>
                </tr>
              </thead>
              <tbody>
                {COMPARISON_ROWS.map((row) => (
                  <tr key={row.feature}>
                    <td className="col-feature-name">{row.feature}</td>
                    <td className="col-locco-cell">
                      <span className="cell-check-wrap">
                        <Check size={16} className="text-emerald" />
                        <span>{row.locco}</span>
                      </span>
                    </td>
                    <td className="col-other-cell">{row.douwan}</td>
                    <td className="col-other-cell">{row.scrcpy}</td>
                    <td className="col-slow-cell">
                      <span className="cell-check-wrap">
                        <X size={15} />
                        <span>{row.wifi}</span>
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="comparison-footer-cta">
            <div className="comparison-footer-note">
              <ShieldCheck size={18} className="text-emerald" />
              <span>Ready to upgrade? Zero bloatware, signed setup, instant USB &amp; 5ms Wi-Fi ready.</span>
            </div>
            <div className="comparison-footer-btns">
              <a
                href={windowsExe.url}
                download={windowsExe.fileName}
                onClick={() => handleDownload(windowsExe)}
                className="compare-dl-btn is-win"
              >
                <WindowsIcon size={16} color="#ffffff" />
                <span>Download Windows (.EXE)</span>
                <Download size={14} />
              </a>
              <a
                href={androidApk.url}
                download={androidApk.fileName}
                onClick={() => handleDownload(androidApk)}
                className="compare-dl-btn is-apk"
              >
                <AndroidIcon size={16} color="#ffffff" />
                <span>Android APK</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Architecture;
