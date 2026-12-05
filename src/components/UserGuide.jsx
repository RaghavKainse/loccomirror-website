import React, { useState } from 'react';
import {
  Cable,
  Zap,
  Terminal,
  Smartphone,
  Monitor,
  Sparkles,
  Info,
  Wifi,
  Search,
  ShieldCheck,
  Volume2,
} from 'lucide-react';

export function UserGuide() {
  const [activeGuide, setActiveGuide] = useState('wifi_5ms'); // 'wifi_5ms' | 'direct_usb' | 'usb_debugging'

  return (
    <section className="user-guide-section" id="user-guide">
      <div className="container-max user-guide-container">
        {/* Header */}
        <div className="section-header-center">
          <span className="section-pill-tag">
            <Sparkles size={14} style={{ display: 'inline', verticalAlign: 'middle', marginRight: 6 }} />
            Quick 30-Second Setup
          </span>
          <h2 className="font-headline-lg section-title">
            How to Connect via 5ms Wi-Fi or Direct USB
          </h2>
          <p className="font-body-lg section-subtitle">
            Go 100% cable-free at ~5ms latency over Wi-Fi/Hotspot, or plug in a standard USB cable in under 30 seconds.
          </p>
        </div>

        {/* 3-Tab Switcher */}
        <div className="guide-tabs-wrap">
          <div className="guide-tabs-pill" role="tablist" aria-label="Connection methods">
            <button
              type="button"
              role="tab"
              aria-selected={activeGuide === 'wifi_5ms'}
              onClick={() => setActiveGuide('wifi_5ms')}
              className={`guide-tab-btn ${activeGuide === 'wifi_5ms' ? 'active is-wifi' : ''}`}
            >
              <Wifi size={16} />
              <span>5ms Wi-Fi Wireless (No Cable)</span>
              <span className="guide-tab-chip chip-wifi">5ms Speed</span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={activeGuide === 'direct_usb'}
              onClick={() => setActiveGuide('direct_usb')}
              className={`guide-tab-btn ${activeGuide === 'direct_usb' ? 'active' : ''}`}
            >
              <Zap size={16} />
              <span>Direct USB (No Setup)</span>
              <span className="guide-tab-chip chip-easy">Easiest</span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={activeGuide === 'usb_debugging'}
              onClick={() => setActiveGuide('usb_debugging')}
              className={`guide-tab-btn ${activeGuide === 'usb_debugging' ? 'active' : ''}`}
            >
              <Terminal size={16} />
              <span>USB Debugging (ADB)</span>
            </button>
          </div>
        </div>

        {/* METHOD 1: 5ms WI-FI WIRELESS */}
        {activeGuide === 'wifi_5ms' && (
          <div>
            <div className="guide-steps-grid">
              <div className="guide-step-card">
                <div className="guide-step-top">
                  <span className="guide-step-num is-wifi">1</span>
                  <Wifi size={24} className="text-emerald" />
                </div>
                <h3 className="guide-step-title">Join Same Wi-Fi or Hotspot</h3>
                <p className="guide-step-desc">
                  Connect your Android phone and Windows PC to the same <strong>5GHz Wi-Fi</strong> router — OR turn on your <strong>Phone Hotspot</strong> and connect your laptop to it.
                </p>
              </div>

              <div className="guide-step-card">
                <div className="guide-step-top">
                  <span className="guide-step-num is-wifi">2</span>
                  <Search size={24} className="text-blue" />
                </div>
                <h3 className="guide-step-title">Tap &quot;Scan PCs&quot; in App</h3>
                <p className="guide-step-desc">
                  Open <strong>Locco Mirror</strong> on PC and Android. Switch to the <strong>Wi-Fi</strong> tab on your phone, tap <strong>Scan PCs</strong>, and select your computer automatically.
                </p>
              </div>

              <div className="guide-step-card">
                <div className="guide-step-top">
                  <span className="guide-step-num is-emerald">3</span>
                  <Volume2 size={24} className="text-emerald" />
                </div>
                <h3 className="guide-step-title">Start 5ms Mirror + Audio</h3>
                <p className="guide-step-desc">
                  Tap <strong>Start Wi-Fi Mirror</strong>. Screen + <strong>48kHz zero-jitter game sound</strong> appear on PC in ~5ms, with auto landscape switch &amp; anti-freeze guard!
                </p>
              </div>
            </div>

            <div className="guide-tip-banner is-wifi">
              <Info size={18} className="text-emerald" style={{ flexShrink: 0 }} />
              <div>
                <strong>Pro Wi-Fi Speed Tip:</strong> Use a <strong>5GHz Wi-Fi band</strong> or Windows Mobile Hotspot / Phone 5GHz Hotspot for rock-solid ~4.9–5.6ms latency with zero packet drops. Toggle <strong>Audio ON/OFF</strong> right inside the Android Wi-Fi tab anytime.
              </div>
            </div>
          </div>
        )}

        {/* METHOD 2: DIRECT USB */}
        {activeGuide === 'direct_usb' && (
          <div>
            <div className="guide-steps-grid">
              <div className="guide-step-card">
                <div className="guide-step-top">
                  <span className="guide-step-num">1</span>
                  <Cable size={24} className="text-blue" />
                </div>
                <h3 className="guide-step-title">Plug in USB Cable</h3>
                <p className="guide-step-desc">
                  Connect your Android phone to your PC using any good USB Type-C / data cable. No Developer Options or root required.
                </p>
              </div>

              <div className="guide-step-card">
                <div className="guide-step-top">
                  <span className="guide-step-num">2</span>
                  <Smartphone size={24} className="text-blue" />
                </div>
                <h3 className="guide-step-title">Tap &quot;OK&quot; on Phone</h3>
                <p className="guide-step-desc">
                  Accept the prompt <em>&quot;Open Locco Mirror with this accessory?&quot;</em>, check <strong>Always Allow</strong>, and tap <strong>OK</strong>.
                </p>
              </div>

              <div className="guide-step-card">
                <div className="guide-step-top">
                  <span className="guide-step-num is-emerald">3</span>
                  <Monitor size={24} className="text-emerald" />
                </div>
                <h3 className="guide-step-title">Play &amp; Fast-Charge</h3>
                <p className="guide-step-desc">
                  Open Locco Mirror on PC. Enjoy up to <strong>4K 120 FPS</strong> video + stereo audio at &lt;10ms while your phone keeps charging!
                </p>
              </div>
            </div>

            <div className="guide-tip-banner">
              <Info size={18} className="text-blue" style={{ flexShrink: 0 }} />
              <div>
                <strong>Quick Phone Tip:</strong> On OnePlus, Oppo, Vivo, or Realme phones, enable <strong>&quot;OTG Connection&quot;</strong> in Android Settings so USB AOA connects immediately.
              </div>
            </div>
          </div>
        )}

        {/* METHOD 3: USB DEBUGGING */}
        {activeGuide === 'usb_debugging' && (
          <div>
            <div className="guide-steps-grid">
              <div className="guide-step-card">
                <div className="guide-step-top">
                  <span className="guide-step-num">1</span>
                  <Smartphone size={24} className="text-blue" />
                </div>
                <h3 className="guide-step-title">Enable Developer Mode</h3>
                <p className="guide-step-desc">
                  Open phone <strong>Settings &gt; About Phone</strong> and tap <strong>Build Number 7 times</strong> until <em>&quot;You are now a developer&quot;</em> appears.
                </p>
              </div>

              <div className="guide-step-card">
                <div className="guide-step-top">
                  <span className="guide-step-num">2</span>
                  <Terminal size={24} className="text-blue" />
                </div>
                <h3 className="guide-step-title">Turn ON USB Debugging</h3>
                <p className="guide-step-desc">
                  Go to <strong>Settings &gt; Developer Options</strong>, scroll down and toggle <strong>USB Debugging</strong> ON.
                </p>
              </div>

              <div className="guide-step-card">
                <div className="guide-step-top">
                  <span className="guide-step-num is-emerald">3</span>
                  <Monitor size={24} className="text-emerald" />
                </div>
                <h3 className="guide-step-title">Connect &amp; Start Mirror</h3>
                <p className="guide-step-desc">
                  Plug USB into PC, tap <strong>Always Allow</strong> on your phone RSA prompt, then open Locco Mirror and click <strong>Start Mirror</strong>.
                </p>
              </div>
            </div>

            <div className="guide-tip-banner">
              <Info size={18} className="text-blue" style={{ flexShrink: 0 }} />
              <div>
                <strong>Quick Phone Tip:</strong> If your phone switches to &quot;Charging Only&quot;, select <strong>&quot;File Transfer / MTP&quot;</strong> in the USB notification shade.
              </div>
            </div>
          </div>
        )}

        {/* Visual 2-Click SmartScreen Helper Strip */}
        <div className="smartscreen-visual-strip">
          <div className="smartscreen-strip-left">
            <div className="smartscreen-badge">
              <ShieldCheck size={15} />
              <span>100% Clean &amp; Verified Installer</span>
            </div>
            <h3 className="smartscreen-title">First-Time Windows Launch? Takes 2 Clicks.</h3>
            <p className="smartscreen-desc">
              Because indie direct-download apps aren’t bought via Microsoft Store, Windows may ask once before first launch. Simply click <strong>More info</strong> → <strong>Run anyway</strong> to install safely in seconds.
            </p>
          </div>
          <div className="smartscreen-shots">
            <div className="smartscreen-shot-card">
              <span className="shot-step-tag">Step 1: Click &quot;More info&quot;</span>
              <img src="/images/install_step1_more_info.png" alt="Click More info on Windows SmartScreen dialog" />
            </div>
            <div className="smartscreen-shot-card">
              <span className="shot-step-tag">Step 2: Click &quot;Run anyway&quot;</span>
              <img src="/images/install_step2_run_anyway.png" alt="Click Run anyway to launch Locco Mirror installer" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default UserGuide;
