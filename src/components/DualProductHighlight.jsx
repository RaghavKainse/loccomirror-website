import React from 'react';

export function DualProductHighlight() {
  const scrollTo = (id) => {
    document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="dual-product-section" id="about">
      <div className="container-max">
        {/* Section Header */}
        <div className="section-header-center">
          <h2 className="font-headline-lg section-title">
            USB + 5ms Wi-Fi Mirroring &amp; 4K Studio Webcam — All in One App
          </h2>
          <p className="font-body-lg section-subtitle">
            Play over a regular charging cable OR go 100% wireless at ~5ms latency. Engineered for mobile gamers, creators, and live streamers.
          </p>
        </div>

        {/* 2 Big Product Cards */}
        <div className="dual-product-grid">
          {/* Card 1: Locco Screen Mirroring (USB + 5ms Wi-Fi) */}
          <div className="product-card">
            <div className="product-card-body">
              <div className="product-icon-wrap icon-primary">
                <span className="material-symbols-outlined icon-28">cast</span>
              </div>

              <div className="product-card-header">
                <h3 className="font-headline-md product-title">Locco Screen Mirroring (USB &amp; Wi-Fi)</h3>
                <span className="product-pill pill-primary">5ms Speed</span>
              </div>

              <p className="font-body-md product-desc">
                Connect your Android phone to a Windows PC either wirelessly via our <strong>5ms Wi-Fi Engine</strong> (works on Wi-Fi router or Phone Hotspot) or with any standard USB cable — zero root and zero USB debugging needed.
              </p>

              <ul className="product-checklist">
                <li>
                  <span className="material-symbols-outlined icon-20 check-primary">check_circle</span>
                  <span><strong>5ms Wi-Fi Wireless Mode</strong> with 1-tap auto PC LAN discovery</span>
                </li>
                <li>
                  <span className="material-symbols-outlined icon-20 check-primary">check_circle</span>
                  <span>48kHz Zero-Jitter Stereo Game Sound synced cleanly over Wi-Fi &amp; USB</span>
                </li>
                <li>
                  <span className="material-symbols-outlined icon-20 check-primary">check_circle</span>
                  <span>2K/4K Ultra HD up to 120 FPS + instant portrait/landscape rotation</span>
                </li>
                <li>
                  <span className="material-symbols-outlined icon-20 check-primary">check_circle</span>
                  <span>Anti-Freeze WakeLock + WFK1 keyframe recovery for 10+ hr sessions</span>
                </li>
              </ul>
            </div>

            <div className="product-card-footer">
              <span className="product-footer-note">100% Free Forever • No Watermark with Free Account</span>
              <a
                href="#wifi-mirroring"
                className="product-footer-link link-primary"
                onClick={(e) => { e.preventDefault(); scrollTo('#wifi-mirroring'); }}
              >
                Explore 5ms Wi-Fi →
              </a>
            </div>
          </div>

          {/* Card 2: Locco 4K Camera */}
          <div className="product-card">
            <div className="product-card-body">
              <div className="product-icon-wrap icon-secondary">
                <span className="material-symbols-outlined icon-28">photo_camera</span>
              </div>

              <div className="product-card-header">
                <h3 className="font-headline-md product-title">Locco 4K Camera</h3>
                <span className="product-pill pill-secondary">Studio Grade</span>
              </div>

              <p className="font-body-md product-desc">
                Transform your smartphone’s high-end multi-lens sensor array into a pristine 4K PC webcam. Delivers razor-sharp optical depth, front/rear lens switching, and hardware-accelerated encoding.
              </p>

              <ul className="product-checklist">
                <li>
                  <span className="material-symbols-outlined icon-20 check-secondary">check_circle</span>
                  <span>4K/60fps with H.264/H.265 low-latency local streaming</span>
                </li>
                <li>
                  <span className="material-symbols-outlined icon-20 check-secondary">check_circle</span>
                  <span>Instant plug-and-play virtual camera driver across all apps</span>
                </li>
                <li>
                  <span className="material-symbols-outlined icon-20 check-secondary">check_circle</span>
                  <span>Works natively in OBS Studio, Zoom, Discord, Google Meet</span>
                </li>
                <li>
                  <span className="material-symbols-outlined icon-20 check-secondary">check_circle</span>
                  <span>100% private local transmission — video never hits any cloud server</span>
                </li>
              </ul>
            </div>

            <div className="product-card-footer">
              <span className="product-footer-note">Bundled 100% Free with Locco Mirror</span>
              <a
                href="#camera-features"
                className="product-footer-link link-secondary"
                onClick={(e) => { e.preventDefault(); scrollTo('#camera-features'); }}
              >
                Explore Camera →
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
