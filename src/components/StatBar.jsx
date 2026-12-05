import React from 'react';

export function StatBar() {
  const stats = [
    {
      metric: '~5 ms',
      title: 'Wi-Fi & USB Sync Speed',
      description: 'Pro esports responsiveness with zero audio jitter',
    },
    {
      metric: '60~120 FPS',
      title: 'Smooth Refresh Rate',
      description: 'Silky motion fluidity with Direct3D 11 GPU decode',
    },
    {
      metric: '4K UHD',
      title: 'Screen & 4K Webcam',
      description: 'Mirror games or stream OBS camera in true detail',
    },
    {
      metric: '100% Free',
      title: 'USB + Wi-Fi Included',
      description: 'Zero paid VIP paywalls — free Google sign-in removes watermark',
    },
  ];

  return (
    <section className="stat-bar-section">
      <div className="container-max">
        <div className="stat-bar-grid">
          {stats.map((item, index) => (
            <div key={index} className="stat-item">
              <div className="stat-metric font-headline-xl text-primary">
                {item.metric}
              </div>
              <div className="stat-title font-label-lg">
                {item.title}
              </div>
              <div className="stat-desc font-body-sm">
                {item.description}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
