import React, { useState, useEffect } from 'react';
import './App.css';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { StatBar } from './components/StatBar';
import { WifiShowcase } from './components/WifiShowcase';
import { DualProductHighlight } from './components/DualProductHighlight';
import { CoreFeatures } from './components/CoreFeatures';
import { CameraCallout } from './components/CameraCallout';
import { Architecture } from './components/Architecture';
import { PerformanceGrid } from './components/PerformanceGrid';
import { UserGuide } from './components/UserGuide';
import { InstallGuide } from './components/InstallGuide';
import { DownloadCenter } from './components/DownloadCenter';
import { FaqAccordion } from './components/FaqAccordion';
import { ContactSection } from './components/ContactSection';
import { SupportSection } from './components/SupportSection';
import { CtaBanner } from './components/CtaBanner';
import { Footer } from './components/Footer';
import { NotifyModal } from './components/NotifyModal';
import { FloatingDownloadBar } from './components/FloatingDownloadBar';
import { PostDownloadModal } from './components/PostDownloadModal';
import { WebsiteLiveChat } from './components/WebsiteLiveChat';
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
  const [downloadedFileInfo, setDownloadedFileInfo] = useState(null);
  const [isChatOpen, setIsChatOpen] = useState(false);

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

  const handleDownloadStarted = (fileObj) => {
    setDownloadedFileInfo(fileObj);
  };

  if (isAdminRoute) {
    return <WebsiteAdminPanel onBackToSite={handleBackToSite} />;
  }

  return (
    <div className="app-root">
      {/* 1. Header / Navigation + Reading Progress */}
      <Navbar onDownloadClick={() => {}} />

      {/* Main Content Sections */}
      <main className="app-main">
        {/* 2. Hero Section with Interactive USB / 5ms Wi-Fi / 4K Cam Studio Simulator */}
        <Hero onDownloadStarted={handleDownloadStarted} />

        {/* 3. Stat Bar: ~5ms Sync, 60~120 FPS, 4K UHD, 100% Free */}
        <StatBar />

        {/* 4. Interactive 5ms Wi-Fi Wireless Engine Showcase & Benchmarks */}
        <WifiShowcase onDownloadStarted={handleDownloadStarted} />

        {/* 5. Dual Product Highlight: Locco Screen Mirroring (USB + Wi-Fi) + Locco 4K Camera */}
        <DualProductHighlight />

        {/* 6. Core Features Grid: 8 Feature Cards */}
        <CoreFeatures />

        {/* 7. Locco Camera Engine Spotlight */}
        <CameraCallout />

        {/* 8. Head-to-Head Comparison Matrix (Locco vs DouWan vs Scrcpy vs Miracast) */}
        <Architecture onDownloadStarted={handleDownloadStarted} />

        {/* 9. Unmatched Performance: 6 Capability Cards */}
        <PerformanceGrid />

        {/* 10. Interactive Setup Guide: 5ms Wi-Fi / Direct USB / ADB + Visual SmartScreen */}
        <UserGuide />

        {/* 11. Video Installation Tutorial */}
        <InstallGuide />

        {/* 12. Multi-Platform Download Center */}
        <DownloadCenter
          onOpenNotifyModal={handleOpenNotifyModal}
          onDownloadStarted={handleDownloadStarted}
        />

        {/* 13. Frequently Asked Questions (Wi-Fi + USB + Audio + 4K Cam) */}
        <FaqAccordion />

        {/* 14. Contact Us & Customer Support */}
        <ContactSection onOpenLiveChat={() => setIsChatOpen(true)} />

        {/* 15. Support Our Work / Donation Section */}
        <SupportSection />

        {/* 16. Bottom Gradient Call To Action Banner */}
        <CtaBanner onDownloadStarted={handleDownloadStarted} />
      </main>

      {/* Footer */}
      <Footer onOpenAdmin={handleOpenAdmin} />

      {/* Sticky Bottom Quick-Download Dock (appears while scrolling) */}
      <FloatingDownloadBar onDownloadStarted={handleDownloadStarted} />

      {/* Live Website Chat Widget (Name + Phone -> Live Support) */}
      <WebsiteLiveChat isOpen={isChatOpen} onOpenChange={setIsChatOpen} />

      {/* Guided Post-Download Assistant Modal */}
      <PostDownloadModal
        fileInfo={downloadedFileInfo}
        onClose={() => setDownloadedFileInfo(null)}
      />

      {/* Notification Modal for Coming Soon Platforms */}
      <NotifyModal
        isOpen={notifyModal.isOpen}
        onClose={handleCloseNotifyModal}
        platform={notifyModal.platform}
      />
    </div>
  );
}

export default App;
