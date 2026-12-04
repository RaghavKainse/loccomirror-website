import React, { useState, useEffect } from 'react';
import './App.css';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { DualProductHighlight } from './components/DualProductHighlight';
import { StatBar } from './components/StatBar';
import { CoreFeatures } from './components/CoreFeatures';
import { CameraCallout } from './components/CameraCallout';
import { PerformanceGrid } from './components/PerformanceGrid';
import { FaqAccordion } from './components/FaqAccordion';
import { DownloadCenter } from './components/DownloadCenter';
import { InstallGuide } from './components/InstallGuide';
import { ContactSection } from './components/ContactSection';
import { SupportSection } from './components/SupportSection';
import { CtaBanner } from './components/CtaBanner';
import { Footer } from './components/Footer';
import { NotifyModal } from './components/NotifyModal';
import { WebsiteAdminPanel } from './components/WebsiteAdminPanel';
import { trackPageView } from './services/analyticsService';

function checkIsAdminRoute() {
  if (typeof window === 'undefined') return false;
  const path = window.location.pathname.toLowerCase();
  const hash = window.location.hash.toLowerCase();
  const search = new URLSearchParams(window.location.search);
  return path === '/admin' || path.startsWith('/admin/') || hash === '#admin' || search.get('admin') === '1';
}

export function App() {
  const [isAdminRoute, setIsAdminRoute] = useState(checkIsAdminRoute);
  const [notifyModal, setNotifyModal] = useState({
    isOpen: false,
    platform: '',
  });

  useEffect(() => {
    const syncRoute = () => setIsAdminRoute(checkIsAdminRoute());
    window.addEventListener('hashchange', syncRoute);
    window.addEventListener('popstate', syncRoute);
    return () => {
      window.removeEventListener('hashchange', syncRoute);
      window.removeEventListener('popstate', syncRoute);
    };
  }, []);

  useEffect(() => {
    if (!isAdminRoute) {
      trackPageView();
    }
  }, [isAdminRoute]);

  const handleOpenAdmin = () => {
    if (typeof window !== 'undefined') {
      window.location.hash = 'admin';
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    setIsAdminRoute(true);
  };

  const handleBackToSite = () => {
    if (typeof window !== 'undefined') {
      if (window.location.pathname.toLowerCase().startsWith('/admin')) {
        window.history.pushState({}, '', '/');
      } else {
        window.location.hash = '';
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    setIsAdminRoute(false);
  };

  const handleOpenNotifyModal = (platformName) => {
    setNotifyModal({
      isOpen: true,
      platform: platformName,
    });
  };

  const handleCloseNotifyModal = () => {
    setNotifyModal((prev) => ({
      ...prev,
      isOpen: false,
    }));
  };

  if (isAdminRoute) {
    return <WebsiteAdminPanel onBackToSite={handleBackToSite} />;
  }

  return (
    <div className="app-root">
      {/* 1. Header / Navigation */}
      <Navbar onDownloadClick={() => {}} />

      {/* Main Content Sections */}
      <main className="app-main">
        {/* 2. Hero Section with 4K Studio Simulator & Quick Specs */}
        <Hero onOpenNotifyModal={handleOpenNotifyModal} />

        {/* 3. Dual Product Highlight: Locco Screen Mirroring + Locco 4K Camera */}
        <DualProductHighlight />

        {/* 4. Stat Bar: 4K UHD, 120 FPS, <10ms, 128 Devices */}
        <StatBar />

        {/* 5. Core Features Grid: 8 Feature Cards */}
        <CoreFeatures />

        {/* 6. Locco Camera Engine Spotlight */}
        <CameraCallout />

        {/* 7. Unmatched Performance: 6 Capability Cards */}
        <PerformanceGrid />

        {/* 8. Frequently Asked Questions */}
        <FaqAccordion />

        {/* 9. Multi-Platform Download Center */}
        <DownloadCenter onOpenNotifyModal={handleOpenNotifyModal} />

        {/* 10. Windows Installation Guide (SmartScreen Bypass) */}
        <InstallGuide />

        {/* 11. Contact Us & Customer Support */}
        <ContactSection />

        {/* 12. Support Our Work / Donation Section */}
        <SupportSection />

        {/* 13. Gradient Call To Action Banner */}
        <CtaBanner />
      </main>

      {/* 11. Footer */}
      <Footer onOpenAdmin={handleOpenAdmin} />

      {/* 12. Notification Modal for Coming Soon Platforms */}
      <NotifyModal
        isOpen={notifyModal.isOpen}
        onClose={handleCloseNotifyModal}
        platform={notifyModal.platform}
      />
    </div>
  );
}

export default App;
