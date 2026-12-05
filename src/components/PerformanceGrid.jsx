import React from 'react';

export function PerformanceGrid() {
  const cards = [
    {
      icon: 'wifi_tethering',
      color: 'secondary',
      title: 'Custom 5ms Wi-Fi Engine (WFV1+WFA1)',
      badge: '~5ms Wireless',
      desc: 'Low-latency hardware-paced wireless pipeline over 5GHz LAN or Hotspot — eliminates the 180ms lag of Miracast.',
    },
    {
      icon: 'high_density',
      color: 'primary',
      title: 'Native 4K UHD @ 120 FPS',
      badge: 'Ultra HD',
      desc: 'Silky-smooth high-refresh rate mirroring with true color passthrough and clean GlFramePacer timing.',
    },
    {
      icon: 'usb',
      color: 'primary',
      title: 'Direct USB AOA 2.0 + Fast Charge',
      badge: '<10ms USB',
      desc: 'Plug in any Type-C cable to charge your phone while gaming at 120 FPS with <2% PC CPU load.',
    },
    {
      icon: 'verified',
      color: 'primary',
      title: 'Zero Session Caps & Anti-Freeze',
      badge: 'Unrestricted',
      desc: 'Mirror non-stop for hours without time limits or 10-minute video drops thanks to WFK1 keyframe recovery.',
    },
    {
      icon: 'videocam',
      color: 'secondary',
      title: 'Studio-Grade 4K Virtual Camera',
      badge: 'OBS Ready',
      desc: 'Direct OBS Studio, Discord, and Zoom camera driver support without buying expensive capture cards.',
    },
    {
      icon: 'dock_to_bottom',
      color: 'primary',
      title: 'Always-On-Top Player Controller',
      badge: 'Full Control',
      desc: 'Floating toolbar stays accessible on top for quick rotate, screenshot, audio mute, and fullscreen toggle.',
    },
  ];

  return (
    <section className="performance-section" id="pricing">
      <div className="container-max">
        {/* Header */}
        <div className="section-header-center">
          <span className="section-pill-tag">Unmatched Performance</span>
          <h2 className="font-headline-lg section-title">
            All Features Included Free — USB, 5ms Wi-Fi &amp; 4K 120 FPS
          </h2>
          <p className="font-body-lg section-subtitle">
            Every feature unlocked without subscriptions or artificial paywalls. Sign in free with Google inside the app to remove the guest watermark.
          </p>
        </div>

        {/* 6-Card Grid */}
        <div className="performance-grid">
          {cards.map((card, idx) => (
            <div key={idx} className="performance-card">
              <div className={`perf-icon-box ${card.color === 'secondary' ? 'box-secondary' : 'box-primary'}`}>
                <span className="material-symbols-outlined icon-28">{card.icon}</span>
              </div>
              <div className="perf-content">
                <div className="perf-title-row">
                  <h3 className="font-headline-sm perf-title">{card.title}</h3>
                  <span className={`perf-pill ${card.color === 'secondary' ? 'pill-secondary' : 'pill-primary'}`}>
                    {card.badge}
                  </span>
                </div>
                <p className="font-body-sm perf-desc">{card.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
