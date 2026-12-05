import React, { useState } from 'react';
import {
  Wifi,
  Zap,
  Volume2,
  RotateCw,
  ShieldCheck,
  Search,
  Smartphone,
  Laptop,
  Check,
  Download,
  Activity,
  Radio,
  Sliders,
} from 'lucide-react';
import { DOWNLOAD_FILES, triggerDownloadEffects } from '../config/downloads';
import { WindowsIcon, AndroidIcon } from './icons/PlatformIcons';

const SCENARIOS = [
  {
    id: 'gaming',
    label: '5ms Wi-Fi Gaming',
    badge: '4.9ms Wireless',
    headline: 'Play BGMI, Free Fire & CODM Without Any Cable Pulling Your Hands',
    summary:
      'Locco Mirror bypasses sluggish standard Miracast casting by streaming raw hardware-encoded frames through our custom WFV1/WFA1 transport with GlFramePacer — giving wired-grade ~5ms responsiveness on 5GHz Wi-Fi or PC Hotspot.',
    metrics: [
      { label: 'Frame Delivery', value: '~4.9 ms', tone: 'emerald' },
      { label: 'Refresh Rate', value: '60–120 FPS', tone: 'blue' },
      { label: 'Setup Effort', value: '1-Tap LAN Scan', tone: 'violet' },
    ],
    pipeline: [
      { step: 'Phone Surface', detail: 'Hardware H.264/H.265 + +250ms Nudge' },
      { step: '5ms Wi-Fi Transport', detail: 'WFV1 Video + WFA1 Audio' },
      { step: 'PC Direct3D 11', detail: '<2% CPU GPU Decode' },
      { step: 'Desktop Display', detail: '120 FPS + Mouse/Keyboard' },
    ],
    checklist: [
      'Auto-discovers your Windows PC on LAN — no typing IP addresses every time',
      'Works on home router (5GHz recommended) OR direct Phone Hotspot to Laptop',
      'Keeps hands completely free for 4-finger claw grip without stiff USB cords',
    ],
  },
  {
    id: 'audio',
    label: 'Zero-Jitter Audio',
    badge: '48kHz Stereo',
    headline: 'Crystal-Clear Internal Game Footsteps & Voice Sync Over Wi-Fi',
    summary:
      'Most wireless mirroring tools skip sound completely or drift 150ms+ behind video. Locco’s adaptive WFA1 jitter guard locks 48kHz internal Android audio directly to video frames cleanly with zero crackling.',
    metrics: [
      { label: 'Sample Rate', value: '48 kHz PCM', tone: 'emerald' },
      { label: 'Audio Jitter', value: '< 1 ms Lock', tone: 'blue' },
      { label: 'Mic & Game Mix', value: 'OBS / Discord Ready', tone: 'violet' },
    ],
    pipeline: [
      { step: 'Internal AudioTap', detail: '48kHz Stereo Capture' },
      { step: 'Adaptive Jitter Guard', detail: 'Underrun & Burst Smoothing' },
      { step: 'A/V Clock Lock', detail: 'WASAPI Low-Latency Output' },
      { step: 'Headphones / OBS', detail: 'Synced Sound, Zero Buzz' },
    ],
    checklist: [
      'Toggle Live Audio ON/OFF anytime directly from the Android Wi-Fi tab',
      'Zero AUX splitter cables or noisy Bluetooth lag needed',
      'Clean stereo feed ready for Discord calls, YouTube, and Twitch OBS scenes',
    ],
  },
  {
    id: 'stability',
    label: 'Anti-Freeze & Rotate',
    badge: '10+ Hr Stable',
    headline: 'No 10-Minute Freeze. No Blurry Scratch Frames on Landscape Switch.',
    summary:
      'Cheap Wi-Fi apps freeze into blurry artifacts after 10 minutes or crash when rotating into landscape. Locco actively keeps screen/Wi-Fi WakeLocks active and triggers instant WFK1 keyframe recovery on any packet hiccup.',
    metrics: [
      { label: 'Session Uptime', value: '10+ Hr Continuous', tone: 'emerald' },
      { label: 'Rotation Sync', value: 'Instant Rescale', tone: 'blue' },
      { label: 'Recovery Protocol', value: 'WFK1 Heartbeat', tone: 'violet' },
    ],
    pipeline: [
      { step: 'Rotation Detect', detail: 'Clean Buffer Reset + IDR Sync' },
      { step: 'Keep-Alive Heartbeat', detail: 'WakeLock + 4.5s Recovery' },
      { step: 'WFK1 Keyframe Push', detail: 'Zero Blur or Frozen Frames' },
      { step: 'Player Dock', detail: 'Always-on-Top Quick Controls' },
    ],
    checklist: [
      'Landscape orientation changes reset encoder cleanly with zero screen stretching',
      'Heartbeat + WakeLock prevents Android Doze from cutting video while audio plays',
      'Floating Player Controller bar lets you rotate, screenshot, or mute in 1 click',
    ],
  },
  {
    id: 'hybrid',
    label: 'USB + Wi-Fi Hybrid',
    badge: 'Best of Both',
    headline: 'Use 5ms Wi-Fi for Freedom or Plug USB Anytime to Fast-Charge & Play',
    summary:
      'Both engines come built into one lightweight 13.8 MB Windows app and one Android APK. Chill wirelessly across your room with 5ms Wi-Fi, or plug in a cable when your battery drops below 20% for simultaneous charging.',
    metrics: [
      { label: 'Dual Transports', value: 'Wi-Fi + USB AOA', tone: 'emerald' },
      { label: 'CPU Footprint', value: '< 2% GPU Decode', tone: 'blue' },
      { label: 'Cost Forever', value: '100% Free', tone: 'violet' },
    ],
    pipeline: [
      { step: 'Open Locco PC', detail: 'Auto-Listening USB + Wi-Fi' },
      { step: 'Pick Tab on Phone', detail: 'Wi-Fi Scan OR USB Plug-In' },
      { step: '1-Click Connect', detail: 'Instant Hardware Handshake' },
      { step: 'Mirror + Control', detail: 'PC Screen, Audio & Keys' },
    ],
    checklist: [
      'Zero USB Debugging or Developer Options needed for either USB AOA or Wi-Fi',
      'Full keyboard & mouse control works identically over both connections',
      'Sign in once with free Google account to permanently unlock watermark-free mode',
    ],
  },
];

const WIFI_CARDS = [
  {
    icon: Search,
    color: 'emerald',
    title: 'One-Click Auto PC Discovery',
    desc: 'Open the Wi-Fi tab on your phone and tap "Scan PCs" — Locco finds your Windows laptop automatically on your network with zero IP typing.',
  },
  {
    icon: Volume2,
    color: 'blue',
    title: 'Zero-Jitter 48kHz Game Audio',
    desc: 'Custom WFA1 packet smoothing keeps internal phone sound crystal clear and tightly locked to video frames — no desync or crackling.',
  },
  {
    icon: Smartphone,
    color: 'violet',
    title: 'Works on Mobile Hotspot Too',
    desc: 'No Wi-Fi router around? Turn on your phone hotspot, connect your laptop, and mirror seamlessly anywhere at ~5ms local speed.',
  },
  {
    icon: RotateCw,
    color: 'blue',
    title: 'Instant Landscape & Crisp Pixels',
    desc: 'Flipping between portrait lobby and landscape gaming triggers clean IDR keyframes so there are zero blurry scratch artifacts.',
  },
  {
    icon: Activity,
    color: 'emerald',
    title: 'Non-Stop Anti-Freeze Guard',
    desc: 'Automatic WakeLock + WFK1 keyframe recovery prevents the common 10-minute video freeze that plagues standard wireless casters.',
  },
  {
    icon: Sliders,
    color: 'violet',
    title: 'Always-Accessible Player Controls',
    desc: 'Pin, fullscreen, rotate, mute audio, adjust bitrate/FPS, or take instant snapshots directly from the top player toolbar.',
  },
];

const LATENCY_BARS = [
  {
    name: 'Locco Mirror (5ms Wi-Fi Engine)',
    ms: '4.9 ms',
    sub: 'Custom WFV1/WFA1 • 48kHz Audio • No Cable',
    width: '6%',
    highlight: 'wifi',
  },
  {
    name: 'Locco Mirror (Direct USB AOA)',
    ms: '8.4 ms',
    sub: 'Wired Zero-Setup • Simultaneous Fast Charge',
    width: '10%',
    highlight: 'usb',
  },
  {
    name: 'Standard Scrcpy (ADB)',
    ms: '35.0 ms',
    sub: 'Requires USB Debugging & Terminal Commands',
    width: '32%',
    highlight: 'neutral',
  },
  {
    name: 'Generic Wi-Fi Cast / Miracast',
    ms: '185+ ms',
    sub: 'Noticeable Input Lag • Audio Stutter • Frequent Drops',
    width: '100%',
    highlight: 'slow',
  },
];

export function WifiShowcase({ onDownloadStarted }) {
  const [activeId, setActiveId] = useState('gaming');
  const activeScenario = SCENARIOS.find((s) => s.id === activeId) || SCENARIOS[0];
  const { windowsExe, androidApk } = DOWNLOAD_FILES;

  const handleDownload = (fileObj) => {
    triggerDownloadEffects({
      platform: fileObj.platform,
      fileName: fileObj.fileName,
      location: 'wifi_showcase',
    });
    if (onDownloadStarted) {
      onDownloadStarted(fileObj);
    }
  };

  return (
    <section className="wifi-showcase-section" id="wifi-mirroring">
      <div className="container-max">
        {/* Section Header */}
        <div className="section-header-center">
          <span className="wifi-pill-tag">
            <Wifi size={14} />
            <span>New • 5ms Ultra-Low-Latency Wireless Engine</span>
          </span>
          <h2 className="font-headline-lg section-title">
            5ms Wi-Fi Mirroring That Feels Just Like a Wired Cable
          </h2>
          <p className="font-body-lg section-subtitle">
            Most Wi-Fi mirroring apps stutter at 180ms+ and drop audio after 10 minutes. Locco Mirror’s dedicated{' '}
            <strong>5ms Wi-Fi engine</strong> streams smooth video + <strong>48kHz zero-jitter audio</strong> wirelessly across any home Wi-Fi or mobile hotspot.
          </p>
        </div>

        {/* Interactive Explorer Card */}
        <div className="wifi-explorer-shell">
          {/* Scenario Selector Tabs */}
          <div className="wifi-scenario-tabs" role="tablist" aria-label="Explore Wi-Fi & Hybrid Capabilities">
            {SCENARIOS.map((item) => {
              const isActive = item.id === activeId;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveId(item.id)}
                  className={`wifi-scenario-tab ${isActive ? 'active' : ''}`}
                >
                  <span className="wifi-tab-label">{item.label}</span>
                  <span className="wifi-tab-badge">{item.badge}</span>
                </button>
              );
            })}
          </div>

          <div className="wifi-explorer-grid">
            {/* Left Column: Selected Scenario Deep Dive */}
            <div className="wifi-detail-pane">
              <div className="wifi-live-header">
                <span className="wifi-live-indicator">
                  <Radio size={14} />
                  <span>LIVE ENGINE PROFILE</span>
                </span>
                <span className="wifi-live-subtag">{activeScenario.badge}</span>
              </div>

              <h3 className="wifi-detail-title">{activeScenario.headline}</h3>
              <p className="wifi-detail-desc">{activeScenario.summary}</p>

              {/* 3 Key Live Metrics */}
              <div className="wifi-metric-trio">
                {activeScenario.metrics.map((m) => (
                  <div key={m.label} className={`wifi-metric-box tone-${m.tone}`}>
                    <div className="wifi-metric-val">{m.value}</div>
                    <div className="wifi-metric-lbl">{m.label}</div>
                  </div>
                ))}
              </div>

              {/* Animated Pipeline Visualizer */}
              <div className="wifi-pipeline-box">
                <div className="wifi-pipeline-caption">Real-Time Transmission Pipeline</div>
                <div className="wifi-pipeline-steps">
                  {activeScenario.pipeline.map((node, idx) => (
                    <React.Fragment key={node.step}>
                      <div className="wifi-pipe-node">
                        <div className="wifi-pipe-num">{idx + 1}</div>
                        <div className="wifi-pipe-title">{node.step}</div>
                        <div className="wifi-pipe-sub">{node.detail}</div>
                      </div>
                      {idx < activeScenario.pipeline.length - 1 && (
                        <div className="wifi-pipe-arrow" aria-hidden="true">→</div>
                      )}
                    </React.Fragment>
                  ))}
                </div>
              </div>

              {/* Actionable Bullet List */}
              <ul className="wifi-check-list">
                {activeScenario.checklist.map((line) => (
                  <li key={line}>
                    <Check size={16} className="wifi-check-icon" />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>

              {/* Conversion CTAs right inside Explorer */}
              <div className="wifi-inline-cta-row">
                <a
                  href={windowsExe.url}
                  download={windowsExe.fileName}
                  onClick={() => handleDownload(windowsExe)}
                  className="wifi-cta-primary"
                >
                  <WindowsIcon size={17} color="#ffffff" />
                  <span>Download PC Setup (.EXE)</span>
                  <Download size={15} />
                </a>
                <a
                  href={androidApk.url}
                  download={androidApk.fileName}
                  onClick={() => handleDownload(androidApk)}
                  className="wifi-cta-secondary"
                >
                  <AndroidIcon size={17} color="#ffffff" />
                  <span>Get Android APK (5ms Wi-Fi)</span>
                </a>
              </div>
            </div>

            {/* Right Column: Live Speed Benchmark & Quick Wi-Fi Setup Card */}
            <div className="wifi-benchmark-pane">
              <div className="wifi-bench-card">
                <div className="wifi-bench-header">
                  <div>
                    <div className="wifi-bench-kicker">SPEED &amp; LATENCY BENCHMARK</div>
                    <h4 className="wifi-bench-title">Why Locco Wi-Fi Beats Ordinary Casting</h4>
                  </div>
                  <Zap size={20} className="wifi-bench-zap" />
                </div>

                <div className="wifi-bars-list">
                  {LATENCY_BARS.map((bar) => (
                    <div key={bar.name} className="wifi-bar-row">
                      <div className="wifi-bar-top">
                        <span className={`wifi-bar-name is-${bar.highlight}`}>{bar.name}</span>
                        <span className={`wifi-bar-ms is-${bar.highlight}`}>{bar.ms}</span>
                      </div>
                      <div className="wifi-bar-track">
                        <div
                          className={`wifi-bar-fill is-${bar.highlight}`}
                          style={{ width: bar.width }}
                        />
                      </div>
                      <div className="wifi-bar-sub">{bar.sub}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Quick 3-Step Wi-Fi Connect Preview */}
              <div className="wifi-quickconnect-card">
                <div className="wifi-quickconnect-title">
                  <ShieldCheck size={17} className="text-emerald" />
                  <span>Connect Wirelessly in 15 Seconds</span>
                </div>
                <div className="wifi-quicksteps">
                  <div className="wifi-quickstep-item">
                    <Laptop size={16} />
                    <span>1. Open <strong>Locco Mirror</strong> on Windows PC</span>
                  </div>
                  <div className="wifi-quickstep-item">
                    <Smartphone size={16} />
                    <span>2. Open Android App → switch to <strong>Wi-Fi</strong> tab → tap <strong>Scan PCs</strong></span>
                  </div>
                  <div className="wifi-quickstep-item">
                    <Wifi size={16} />
                    <span>3. Tap <strong>Start Wi-Fi Mirror</strong> — enjoy 5ms video + 48kHz audio!</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 6 Engineering Cards for Wi-Fi Mode */}
        <div className="wifi-cards-grid">
          {WIFI_CARDS.map((card) => {
            const IconComp = card.icon;
            return (
              <div key={card.title} className="wifi-mini-card">
                <div className={`wifi-mini-icon tone-${card.color}`}>
                  <IconComp size={20} />
                </div>
                <h4 className="wifi-mini-title">{card.title}</h4>
                <p className="wifi-mini-desc">{card.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default WifiShowcase;

