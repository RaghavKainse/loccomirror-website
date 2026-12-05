import React from 'react';

export function CoreFeatures() {
  const features = [
    {
      icon: 'wifi',
      colorType: 'secondary',
      title: '5ms Wi-Fi Wireless',
      desc: 'Stream screen + 48kHz audio wirelessly at ~5ms speed with 1-tap auto PC scan or Phone Hotspot — no tangled cords.',
    },
    {
      icon: 'power',
      colorType: 'primary',
      title: 'Plug & Play Direct USB',
      desc: 'Or plug in your standard charging cable for rock-solid AOA hardware sync. Zero manual IP setup.',
    },
    {
      icon: 'security',
      colorType: 'primary',
      title: 'No USB Debugging Needed',
      desc: 'Zero Developer Options toggle required for Wi-Fi or Direct USB AOA. Safe for everyday and work phones.',
    },
    {
      icon: 'volume_up',
      colorType: 'primary',
      title: '48kHz Zero-Jitter Sound',
      desc: 'Adaptive jitter guard delivers crystal-clear internal game audio straight to your PC headphones with no AUX wire.',
    },
    {
      icon: 'photo_camera',
      colorType: 'secondary',
      title: 'Phone as 4K Webcam',
      desc: 'Turn your front or rear camera into a clean OBS/Zoom/Discord 4K studio webcam with mirror & rotation controls.',
    },
    {
      icon: 'mouse',
      colorType: 'primary',
      title: 'Mouse & Keyboard Control',
      desc: 'Type WhatsApp/chat messages with your PC keyboard, navigate smoothly, and map mobile keys cleanly.',
    },
    {
      icon: 'screen_rotation',
      colorType: 'primary',
      title: 'Instant Landscape Recovery',
      desc: 'Switch from portrait lobby to full-screen landscape gameplay cleanly with zero blurry scratch artifacts or shrink.',
    },
    {
      icon: 'verified',
      colorType: 'primary',
      title: '10+ Hr Anti-Freeze Guard',
      desc: 'WakeLock + WFK1 keyframe recovery keeps long gaming & live streams smooth without 10-minute video freezes.',
    },
  ];

  return (
    <section className="core-features-section" id="features">
      <div className="container-max">
        {/* Header */}
        <div className="section-header-center">
          <span className="section-pill-tag">Built For Peak Efficiency</span>
          <h2 className="font-headline-lg section-title">
            Everything Gamers &amp; Creators Expect — USB + 5ms Wi-Fi Included Free
          </h2>
          <p className="font-body-lg section-subtitle">
            Screen mirroring, wireless zero-jitter audio, player dock controls, peripheral input, and 4K webcam in one tiny desktop + Android app.
          </p>
        </div>

        {/* 8-Card Grid */}
        <div className="features-grid">
          {features.map((feat, index) => (
            <div key={index} className="feature-card">
              <div className={`feature-icon-box ${feat.colorType === 'secondary' ? 'box-secondary' : 'box-primary'}`}>
                <span className="material-symbols-outlined icon-24">{feat.icon}</span>
              </div>
              <h4 className="font-headline-sm feature-card-title">{feat.title}</h4>
              <p className="font-body-sm feature-card-desc">{feat.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
