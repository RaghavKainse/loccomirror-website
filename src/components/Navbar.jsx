import React, { useState, useEffect } from 'react';

export function Navbar({ onDownloadClick }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const updateProgress = () => {
      const doc = document.documentElement;
      const scrollTop = window.scrollY || doc.scrollTop || 0;
      const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
      setScrollProgress(Math.min(100, Math.max(0, (scrollTop / maxScroll) * 100)));
    };
    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    return () => window.removeEventListener('scroll', updateProgress);
  }, []);

  const navLinks = [
    { label: '5ms Wi-Fi', href: '#wifi-mirroring', isHot: true },
    { label: 'Features', href: '#features' },
    { label: 'Compare', href: '#compare' },
    { label: 'Setup Guide', href: '#user-guide' },
    { label: '4K Camera', href: '#camera-features' },
    { label: 'FAQ', href: '#faq' },
    { label: 'Donate ❤️', href: '#support-work' },
  ];

  const handleLinkClick = (e, href) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="navbar-root">
      {/* Subtle Top Reading Progress Line */}
      <div
        className="navbar-scroll-progress"
        style={{ width: `${scrollProgress}%` }}
        aria-hidden="true"
      />

      <div className="container-max navbar-container">
        {/* Left: Brand Logo & Links */}
        <div className="navbar-left">
          <a
            href="#"
            className="navbar-brand"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          >
            <img src="/logo.png" alt="Locco Mirror Logo" className="navbar-logo-img" />
            <span className="navbar-logo-text">Locco Mirror</span>
          </a>

          {/* Desktop Nav Links */}
          <nav className="navbar-desktop-nav" aria-label="Main Navigation">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className={`navbar-link ${link.isHot ? 'is-nav-wifi' : ''}`}
                onClick={(e) => handleLinkClick(e, link.href)}
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        {/* Right: Actions */}
        <div className="navbar-right">
          <a
            href="#download"
            className="navbar-cta-btn"
            title="Download Locco Mirror Windows (64-bit) & Android"
            onClick={(e) => {
              e.preventDefault();
              if (onDownloadClick) onDownloadClick();
              const target = document.querySelector('#download');
              if (target) target.scrollIntoView({ behavior: 'smooth' });
            }}
          >
            Download Free (USB + Wi-Fi)
          </a>

          {/* Mobile Hamburger Toggle */}
          <button
            type="button"
            className="navbar-mobile-toggle"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle Navigation Menu"
          >
            <span className="material-symbols-outlined">
              {mobileMenuOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="navbar-mobile-drawer">
          <div className="navbar-mobile-links">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="navbar-mobile-link"
                onClick={(e) => handleLinkClick(e, link.href)}
              >
                {link.label}
              </a>
            ))}
            <div className="navbar-mobile-divider" />
            <a
              href="#download"
              className="navbar-mobile-cta"
              onClick={(e) => {
                e.preventDefault();
                setMobileMenuOpen(false);
                if (onDownloadClick) onDownloadClick();
                const target = document.querySelector('#download');
                if (target) target.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              <span className="material-symbols-outlined icon-18">download</span>
              Download Free Client
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
