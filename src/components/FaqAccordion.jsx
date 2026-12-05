import React, { useState } from 'react';

export function FaqAccordion() {
  const [openIndex, setOpenIndex] = useState(0);

  const faqs = [
    {
      q: 'How fast is Locco Mirror’s new Wi-Fi Mirroring mode, and does game sound work over Wi-Fi?',
      a: 'Locco Mirror’s Wi-Fi mode uses a dedicated custom low-latency pipeline (WFV1 video + WFA1 48kHz audio with GlFramePacer & adaptive jitter buffer) instead of slow Miracast. On a 5GHz Wi-Fi network or direct Hotspot, screen delivery hits ~5ms latency with crystal-clear, synchronized 48kHz internal audio and zero stuttering.',
    },
    {
      q: 'Can I use Wi-Fi mirroring without a router, just using my Phone Hotspot?',
      a: 'Yes! Turn on your Phone’s Personal Hotspot (5GHz recommended) or Windows Mobile Hotspot, connect your phone and laptop together, open the Wi-Fi tab in the Android app, tap "Scan PCs", and start mirroring in seconds — zero internet data needed since streaming stays 100% local.',
    },
    {
      q: 'Does Wi-Fi screen mirroring freeze after 10 minutes or glitch when rotating into landscape?',
      a: 'No. Locco Mirror explicitly prevents long-session freezes using Wi-Fi/Screen WakeLocks, automatic WFK1 keyframe recovery on any Wi-Fi hiccup, and clean encoder buffer resets during Portrait ↔ Landscape rotation — eliminating blurry scratch frames and shrunken screens.',
    },
    {
      q: 'Is Locco Mirror really 100% free? Why is there a watermark in guest mode?',
      a: 'Yes! Locco Mirror is 100% free forever with unlimited 4K mirroring, 60–120 FPS streaming, USB AOA, 5ms Wi-Fi Mode, 48kHz audio, keyboard/mouse control, and OBS 4K Virtual Camera. Guest mode displays a small watermark — simply sign in once with your free Google account inside the Windows app and the watermark disappears permanently.',
    },
    {
      q: 'Does Locco require root or USB Debugging on Android?',
      a: 'No root and no Developer Options / USB Debugging required. Connect wirelessly in 1 tap over the Wi-Fi tab, OR plug in your regular USB cable via Direct USB AOA 2.0 mode in seconds.',
    },
    {
      q: 'Should I download the Windows app, the Android APK, or both?',
      a: 'To mirror wirelessly over 5ms Wi-Fi or via Direct USB AOA, install Locco Mirror Setup (.exe) on your Windows PC AND LoccoMirror.apk on your Android phone. Note: if you install Windows first and plug via USB, the Windows client can even auto-install the companion APK for you!',
    },
    {
      q: 'Can I use my phone as a 4K webcam in OBS Studio, Discord, or Zoom?',
      a: 'Yes! Open the Camera tab inside Locco Mirror, enable the Virtual Camera driver, switch between Front/Rear lenses or Toggle Mirroring anytime, and select "Locco Media Camera" directly inside OBS Studio, Discord, Zoom, or Google Meet.',
    },
  ];

  const toggleFaq = (index) => {
    setOpenIndex(openIndex === index ? -1 : index);
  };

  return (
    <section className="faq-section" id="faq">
      <div className="container-max faq-container">
        <div className="section-header-center">
          <span className="section-pill-tag">Common Questions</span>
          <h2 className="font-headline-lg section-title">
            Frequently Asked Questions
          </h2>
          <p className="font-body-lg section-subtitle">
            Everything you need to know about 5ms Wi-Fi mirroring, Direct USB, zero-jitter game sound, and 4K webcam streaming.
          </p>
        </div>

        <div className="faq-accordion-list">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div key={index} className={`faq-card ${isOpen ? 'active' : ''}`}>
                <button
                  type="button"
                  onClick={() => toggleFaq(index)}
                  className="faq-question-btn"
                  aria-expanded={isOpen}
                >
                  <span className="font-headline-sm faq-question-text">{faq.q}</span>
                  <span className={`material-symbols-outlined faq-chevron ${isOpen ? 'rotate-180' : ''}`}>
                    expand_more
                  </span>
                </button>
                {isOpen && (
                  <div className="font-body-md faq-answer-panel">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
