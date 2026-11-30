import React, { useState } from 'react';
import { HeartHandshake, Heart, Copy, Check, QrCode, Smartphone, Sparkles } from 'lucide-react';

const UPI_ID = 'raghavkainse-1@okicici';
const PAYEE_NAME = 'Raghav';
const PRESET_AMOUNTS = [
  { label: 'Any', value: '' },
  { label: '₹49', value: '49' },
  { label: '₹99', value: '99' },
  { label: '₹199', value: '199' },
  { label: '₹499', value: '499' },
];

export function SupportSection() {
  const [selectedAmount, setSelectedAmount] = useState('99');
  const [copied, setCopied] = useState(false);
  const [qrPulse, setQrPulse] = useState(false);
  const [statusMessage, setStatusMessage] = useState('');

  const buildUpiUri = (amount) => {
    const params = [
      `pa=${encodeURIComponent(UPI_ID)}`,
      `pn=${encodeURIComponent(PAYEE_NAME)}`,
      ...(amount ? [`am=${encodeURIComponent(amount)}`] : []),
      'cu=INR',
      `tn=${encodeURIComponent('Support Locco Mirror')}`,
    ];
    return `upi://pay?${params.join('&')}`;
  };

  const copyUpiId = () => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(UPI_ID);
      } else {
        const textArea = document.createElement('textarea');
        textArea.value = UPI_ID;
        document.body.appendChild(textArea);
        textArea.select();
        document.execCommand('copy');
        document.body.removeChild(textArea);
      }
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch (e) {}
  };

  const handleDonateNow = () => {
    window.gtag?.('event', 'donate_click', {
      amount: selectedAmount || 'any',
      method: 'upi',
    });

    copyUpiId();
    setQrPulse(true);
    setTimeout(() => setQrPulse(false), 1800);

    const isMobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent || '');
    if (isMobile) {
      setStatusMessage(
        selectedAmount
          ? `Opening your UPI app for ₹${selectedAmount}...`
          : 'Opening your UPI app...'
      );
      window.location.href = buildUpiUri(selectedAmount);
    } else {
      setStatusMessage(
        selectedAmount
          ? `UPI ID copied! Scan the QR above with GPay, PhonePe, or Paytm to pay ₹${selectedAmount}.`
          : 'UPI ID copied! Scan the QR above using any UPI app.'
      );
    }
  };

  return (
    <section className="support-work-section" id="support-work">
      <div className="container-max">
        <div className="support-work-card">
          {/* Top Icon + Heading */}
          <div className="support-work-badge">
            <HeartHandshake size={26} className="support-work-badge-icon" />
          </div>

          <h2 className="font-headline-lg support-work-title">
            Support Our Work
          </h2>
          <p className="font-body-md support-work-subtitle">
            Your contribution helps us continue our work. Every contribution matters.
          </p>

          {/* Optional Quick Amount Chips */}
          <div className="support-amount-row" role="group" aria-label="Suggested contribution amounts">
            {PRESET_AMOUNTS.map((item) => {
              const active = selectedAmount === item.value;
              return (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => setSelectedAmount(item.value)}
                  className={`support-amount-chip ${active ? 'active' : ''}`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          {/* Centered QR Card */}
          <div className={`support-qr-box ${qrPulse ? 'pulse' : ''}`}>
            <div className="support-qr-frame">
              <img
                src="/support-qr.jpg"
                alt="Raghav UPI QR Code - raghavkainse-1@okicici"
                className="support-qr-img"
                loading="lazy"
              />
            </div>

            <div className="support-qr-title">
              <QrCode size={16} />
              <span>Scan &amp; Donate</span>
            </div>
            <p className="support-qr-hint">Scan using any UPI app</p>

            <div className="support-upi-apps">
              <span>Google Pay</span>
              <span>•</span>
              <span>PhonePe</span>
              <span>•</span>
              <span>Paytm</span>
              <span>•</span>
              <span>BHIM UPI</span>
            </div>
          </div>

          {/* UPI ID Row */}
          <div className="support-upi-row">
            <div className="support-upi-label-wrap">
              <span className="support-upi-prefix">UPI ID:</span>
              <code className="support-upi-code">{UPI_ID}</code>
            </div>
            <button
              type="button"
              onClick={copyUpiId}
              className={`support-upi-copy-btn ${copied ? 'copied' : ''}`}
              title="Copy UPI ID"
            >
              {copied ? <Check size={14} /> : <Copy size={14} />}
              <span>{copied ? 'Copied!' : 'Copy'}</span>
            </button>
          </div>

          {/* Full-width Donate Now Button */}
          <button
            type="button"
            onClick={handleDonateNow}
            className="support-donate-cta"
          >
            <span>
              Donate Now{selectedAmount ? ` ₹${selectedAmount}` : ''}
            </span>
            <Heart size={18} className="support-donate-heart" />
          </button>

          {statusMessage && (
            <div className="support-status-banner" role="status">
              <Smartphone size={14} />
              <span>{statusMessage}</span>
            </div>
          )}

          {/* Footer Appreciation */}
          <p className="support-thankyou-text">
            <Sparkles size={13} />
            <span>Thank you for supporting us! 100% keeps Locco Mirror fast, free &amp; ad-free.</span>
          </p>
        </div>
      </div>
    </section>
  );
}
