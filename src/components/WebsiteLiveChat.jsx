import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  MessageCircle,
  X,
  Send,
  Phone,
  User,
  RefreshCw,
  Loader2,
  ShieldCheck,
  Clock,
  Sparkles,
  Edit3,
} from 'lucide-react';
import {
  WebsiteChatService,
  buildWebsiteThreadEmail,
  loadSavedChatProfile,
  saveChatProfile,
  clearChatProfile,
} from '../services/chatService';

const QUICK_TOPICS = [
  '5ms Wi-Fi connect kaise kare?',
  'Phone USB se connect nahi ho raha',
  'Watermark free me kaise hatayein?',
  'Windows / APK download help chahiye',
];

function formatTime(dateStr) {
  if (!dateStr) return '';
  try {
    return new Date(dateStr).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  } catch {
    return '';
  }
}

export function WebsiteLiveChat({ isOpen, onOpenChange }) {
  const [profile, setProfile] = useState(() => loadSavedChatProfile());
  const [nameInput, setNameInput] = useState('');
  const [phoneInput, setPhoneInput] = useState('');
  const [formError, setFormError] = useState('');

  const [messages, setMessages] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [loading, setLoading] = useState(false);
  const [sending, setSending] = useState(false);
  const [draft, setDraft] = useState('');
  const [chatError, setChatError] = useState('');

  const endRef = useRef(null);

  const threadEmail = profile?.threadEmail || '';

  const loadMessages = useCallback(
    async (silent = false) => {
      if (!threadEmail) return;
      if (!silent) setLoading(true);
      try {
        const res = await WebsiteChatService.getUserMessages(threadEmail, isOpen);
        setMessages(Array.isArray(res.messages) ? res.messages : []);
        setUnreadCount(isOpen ? 0 : Number(res.unreadCount || 0));
        setChatError('');
      } catch (err) {
        if (!silent) {
          setChatError(err?.message || 'Unable to connect to live support right now.');
        }
      } finally {
        if (!silent) setLoading(false);
      }
    },
    [threadEmail, isOpen]
  );

  // Initial & foreground fetch when profile exists or drawer opens
  useEffect(() => {
    if (!threadEmail) return;
    loadMessages(!isOpen);
  }, [threadEmail, isOpen, loadMessages]);

  // Poll cleanly while drawer is open (4s) or minimized with active user profile (16s)
  useEffect(() => {
    if (!threadEmail) return undefined;
    const intervalMs = isOpen ? 4000 : 16000;
    const timer = setInterval(() => {
      loadMessages(true);
    }, intervalMs);
    return () => clearInterval(timer);
  }, [threadEmail, isOpen, loadMessages]);

  useEffect(() => {
    if (isOpen) {
      endRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages.length, isOpen]);

  const handleStartChat = (e) => {
    e.preventDefault();
    const cleanName = nameInput.trim();
    const cleanPhone = phoneInput.trim();
    const digits = cleanPhone.replace(/\D+/g, '');

    if (cleanName.length < 2) {
      setFormError('Please enter your name (at least 2 characters).');
      return;
    }
    if (digits.length < 8 || digits.length > 15) {
      setFormError('Please enter a valid 8 to 15 digit mobile number.');
      return;
    }

    const nextProfile = {
      name: cleanName,
      phone: cleanPhone,
      threadEmail: buildWebsiteThreadEmail(cleanPhone),
    };
    saveChatProfile(nextProfile);
    setProfile(nextProfile);
    setFormError('');
    setMessages([]);
  };

  const handleEditProfile = () => {
    clearChatProfile();
    setNameInput(profile?.name || '');
    setPhoneInput(profile?.phone || '');
    setProfile(null);
    setMessages([]);
    setUnreadCount(0);
    setChatError('');
  };

  const handleSendMessage = async (overrideText = null) => {
    const text = (overrideText !== null ? overrideText : draft).trim();
    if (!text || sending || !profile) return;

    setSending(true);
    setChatError('');
    try {
      const res = await WebsiteChatService.sendUserMessage({
        threadEmail: profile.threadEmail,
        name: profile.name,
        phone: profile.phone,
        message: text,
      });

      if (res?.message) {
        setMessages((prev) => [...prev, res.message]);
      } else {
        await loadMessages(true);
      }

      if (overrideText === null) {
        setDraft('');
      }
      window.gtag?.('event', 'website_chat_message', { source: 'website_widget' });
    } catch (err) {
      setChatError(err?.message || 'Failed to send message. Please try again.');
    } finally {
      setSending(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <>
      {/* Bottom-Right Floating Live Chat Pill */}
      {!isOpen && (
        <div className="webchat-launcher-wrap">
          <button
            type="button"
            className="webchat-launcher-btn"
            onClick={() => onOpenChange(true)}
            aria-label="Open Live Chat Support"
          >
            <span className="webchat-launcher-dot" />
            <MessageCircle size={19} />
            <span className="webchat-launcher-label">Live Chat</span>
            {unreadCount > 0 && (
              <span className="webchat-launcher-badge">{unreadCount}</span>
            )}
          </button>
        </div>
      )}

      {/* Expandable Live Chat Drawer */}
      {isOpen && (
        <section
          className="webchat-drawer"
          role="dialog"
          aria-modal="false"
          aria-label="Locco Mirror Live Support Chat"
        >
          {/* Header */}
          <header className="webchat-header">
            <div className="webchat-header-left">
              <div className="webchat-avatar-box">
                <img src="/logo.png" alt="Locco Support" />
                <span className="webchat-online-dot" />
              </div>
              <div>
                <h3 className="webchat-title">Locco Mirror Live Chat</h3>
                <p className="webchat-subtitle">
                  Direct Admin Support • Online Now
                </p>
              </div>
            </div>
            <div className="webchat-header-actions">
              {profile && (
                <button
                  type="button"
                  onClick={() => loadMessages(false)}
                  className="webchat-icon-btn"
                  title="Refresh messages"
                  aria-label="Refresh chat"
                >
                  <RefreshCw size={15} className={loading ? 'wadmin-spin' : ''} />
                </button>
              )}
              <button
                type="button"
                onClick={() => onOpenChange(false)}
                className="webchat-icon-btn"
                title="Minimize chat"
                aria-label="Close chat"
              >
                <X size={18} />
              </button>
            </div>
          </header>

          {/* Body: Lead Gate (Name + Phone) OR Active Live Chat */}
          {!profile ? (
            <div className="webchat-gate-body">
              <div className="webchat-gate-banner">
                <Sparkles size={16} className="text-blue" />
                <span>Ask about 5ms Wi-Fi, USB setup, audio, or downloads right here!</span>
              </div>

              <form onSubmit={handleStartChat} className="webchat-gate-form">
                <label className="webchat-field-label" htmlFor="webchat-name">
                  Your Name
                </label>
                <div className="webchat-input-wrap">
                  <User size={16} className="webchat-input-icon" />
                  <input
                    id="webchat-name"
                    type="text"
                    required
                    value={nameInput}
                    onChange={(e) => {
                      setNameInput(e.target.value);
                      setFormError('');
                    }}
                    placeholder="Enter your full name"
                    className="webchat-input"
                  />
                </div>

                <label className="webchat-field-label" htmlFor="webchat-phone">
                  Phone / WhatsApp Number
                </label>
                <div className="webchat-input-wrap">
                  <Phone size={16} className="webchat-input-icon" />
                  <input
                    id="webchat-phone"
                    type="tel"
                    required
                    value={phoneInput}
                    onChange={(e) => {
                      setPhoneInput(e.target.value);
                      setFormError('');
                    }}
                    placeholder="+91 98765 43210"
                    className="webchat-input"
                  />
                </div>

                {formError && <div className="webchat-error-box">{formError}</div>}

                <button type="submit" className="webchat-start-btn">
                  <MessageCircle size={16} />
                  <span>Start Live Chat Now</span>
                </button>
              </form>

              <p className="webchat-privacy-note">
                Your details are used only so our team can assist you faster with Locco Mirror setup.
              </p>
            </div>
          ) : (
            <>
              {/* Active User Identity Strip */}
              <div className="webchat-user-bar">
                <div className="webchat-user-meta">
                  <span className="webchat-user-name">{profile.name}</span>
                  <span className="webchat-user-phone">{profile.phone}</span>
                </div>
                <button
                  type="button"
                  onClick={handleEditProfile}
                  className="webchat-change-btn"
                  title="Change name or phone number"
                >
                  <Edit3 size={12} />
                  <span>Change</span>
                </button>
              </div>

              {/* Chat Thread Messages */}
              <div className="webchat-messages-area">
                {loading && messages.length === 0 ? (
                  <div className="webchat-empty-state">
                    <Loader2 size={22} className="wadmin-spin text-blue" />
                    <span>Connecting to live support...</span>
                  </div>
                ) : messages.length === 0 ? (
                  <div className="webchat-empty-state">
                    <div className="webchat-empty-icon">
                      <MessageCircle size={22} />
                    </div>
                    <h4>Hi {profile.name}! How can we help?</h4>
                    <p>Send a message or tap a quick topic below — our team replies directly here.</p>
                    <div className="webchat-quick-chips">
                      {QUICK_TOPICS.map((topic) => (
                        <button
                          key={topic}
                          type="button"
                          onClick={() => handleSendMessage(topic)}
                          className="webchat-quick-chip"
                        >
                          {topic}
                        </button>
                      ))}
                    </div>
                  </div>
                ) : (
                  messages.map((msg, idx) => {
                    const isAdmin = msg.senderRole === 'admin';
                    return (
                      <div
                        key={msg._id || idx}
                        className={`webchat-msg-row ${isAdmin ? 'is-admin' : 'is-user'}`}
                      >
                        <div className="webchat-msg-meta">
                          {isAdmin ? (
                            <span className="webchat-admin-tag">
                              <ShieldCheck size={11} /> Locco Team
                            </span>
                          ) : (
                            <span>{profile.name}</span>
                          )}
                          <span>•</span>
                          <span className="webchat-msg-time">
                            <Clock size={10} /> {formatTime(msg.createdAt)}
                          </span>
                        </div>
                        <div className={`webchat-msg-bubble ${isAdmin ? 'is-admin' : 'is-user'}`}>
                          {msg.message}
                        </div>
                      </div>
                    );
                  })
                )}
                <div ref={endRef} />
              </div>

              {chatError && <div className="webchat-inline-error">{chatError}</div>}

              {/* Message Composer */}
              <div className="webchat-composer">
                <textarea
                  rows={1}
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="Type your message... (Enter to send)"
                  maxLength={2000}
                  className="webchat-textarea"
                />
                <button
                  type="button"
                  onClick={() => handleSendMessage()}
                  disabled={!draft.trim() || sending}
                  className="webchat-send-btn"
                  aria-label="Send message"
                >
                  {sending ? <Loader2 size={16} className="wadmin-spin" /> : <Send size={16} />}
                </button>
              </div>
            </>
          )}
        </section>
      )}
    </>
  );
}

export default WebsiteLiveChat;
