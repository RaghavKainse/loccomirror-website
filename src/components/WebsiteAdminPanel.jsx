import React, { useState, useEffect, useCallback } from 'react';
import {
  Lock,
  Unlock,
  RefreshCw,
  Download,
  ArrowLeft,
  Laptop,
  Smartphone,
  Globe,
  TrendingUp,
  Eye,
  BarChart3,
  AlertCircle,
} from 'lucide-react';
import { fetchWebsiteAnalytics } from '../services/analyticsService';
import './WebsiteAdmin.css';

const VALID_PASSCODES = new Set(['87086', 'admin87086', 'admin']);
const STORAGE_KEY = 'locco_website_admin_pin';

function formatRelative(dateStr) {
  if (!dateStr) return 'N/A';
  const ms = new Date(dateStr).getTime();
  if (Number.isNaN(ms)) return 'N/A';
  const secs = Math.max(0, Math.floor((Date.now() - ms) / 1000));
  if (secs < 60) return `${secs}s ago`;
  const mins = Math.floor(secs / 60);
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  return `${Math.floor(hrs / 24)}d ago`;
}

function formatLocationLabel(loc) {
  const map = {
    hero: 'Hero Section',
    download_center: 'Download Center',
    bottom_cta: 'Bottom CTA Banner',
    footer: 'Website Footer',
    downloads_legacy: 'Legacy Downloads',
  };
  return map[loc] || loc || 'Website';
}

function formatPlatformBadge(platform) {
  if (platform === 'android') return { cls: 'apk', label: 'Android APK' };
  if (platform === 'windows_zip') return { cls: 'zip', label: 'Windows ZIP' };
  return { cls: 'win', label: 'Windows EXE' };
}

export function WebsiteAdminPanel({ onBackToSite }) {
  const [storedPin, setStoredPin] = useState(() => {
    try {
      const saved = sessionStorage.getItem(STORAGE_KEY) || '';
      return VALID_PASSCODES.has(saved) ? saved : '';
    } catch {
      return '';
    }
  });
  const [pinInput, setPinInput] = useState('');
  const [pinError, setPinError] = useState('');

  const [range, setRange] = useState('30d');
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const loadAnalytics = useCallback(
    async (silent = false) => {
      if (!storedPin) return;
      if (!silent) setLoading(true);
      try {
        const res = await fetchWebsiteAnalytics({ passcode: storedPin, range });
        setData(res);
        setError('');
      } catch (err) {
        setError(err.message || 'Unable to load website analytics');
      } finally {
        setLoading(false);
      }
    },
    [storedPin, range]
  );

  useEffect(() => {
    if (storedPin) {
      loadAnalytics(false);
    }
  }, [storedPin, loadAnalytics]);

  useEffect(() => {
    if (!storedPin) return;
    const id = setInterval(() => loadAnalytics(true), 20000);
    return () => clearInterval(id);
  }, [storedPin, loadAnalytics]);

  const handleUnlock = (e) => {
    e.preventDefault();
    const clean = pinInput.trim();
    if (!VALID_PASSCODES.has(clean)) {
      setPinError('Invalid passcode. Enter master admin passcode.');
      return;
    }
    try {
      sessionStorage.setItem(STORAGE_KEY, clean);
    } catch {}
    setStoredPin(clean);
    setPinError('');
    setPinInput('');
  };

  const handleLock = () => {
    try {
      sessionStorage.removeItem(STORAGE_KEY);
    } catch {}
    setStoredPin('');
    setData(null);
  };

  const handleExportCsv = () => {
    const rows = data?.recentDownloads || [];
    if (rows.length === 0) return;
    const header = ['Timestamp', 'Platform', 'File Name', 'Version', 'Location', 'OS', 'Browser', 'Country', 'Referrer'];
    const csvRows = rows.map((r) => [
      `"${r.createdAt || ''}"`,
      `"${r.platform || ''}"`,
      `"${r.fileName || ''}"`,
      `"${r.version || ''}"`,
      `"${r.location || ''}"`,
      `"${r.os || ''}"`,
      `"${r.browser || ''}"`,
      `"${r.country || ''}"`,
      `"${r.referrer || ''}"`,
    ]);
    const csv = 'data:text/csv;charset=utf-8,' + [header.join(','), ...csvRows.map((x) => x.join(','))].join('\n');
    const a = document.createElement('a');
    a.href = encodeURI(csv);
    a.download = `loccomirror_website_downloads_${new Date().toISOString().slice(0, 10)}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  if (!storedPin) {
    return (
      <div className="wadmin-shell">
        <div className="wadmin-lock-wrap">
          <div className="wadmin-lock-card">
            <div className="wadmin-lock-icon">
              <Lock size={24} />
            </div>
            <h1 className="wadmin-lock-title">Locco Mirror Website Admin</h1>
            <p className="wadmin-lock-sub">
              Real-time website downloads counter, platform split, visitor traffic &amp; conversion analytics.
            </p>
            <form onSubmit={handleUnlock} className="wadmin-lock-form">
              <input
                type="password"
                value={pinInput}
                onChange={(e) => {
                  setPinInput(e.target.value);
                  setPinError('');
                }}
                placeholder="Enter Passcode"
                className="wadmin-pin-input"
                autoFocus
              />
              {pinError && <div className="wadmin-error-txt">{pinError}</div>}
              <button type="submit" className="wadmin-btn wadmin-btn-primary">
                <Unlock size={15} />
                <span>Unlock Analytics Dashboard</span>
              </button>
              <button type="button" onClick={onBackToSite} className="wadmin-btn">
                <ArrowLeft size={15} />
                <span>Back to Website</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    );
  }

  const totals = data?.totals || {};
  const series = data?.dailySeries || [];
  const breakdowns = data?.breakdowns || {};
  const recentDownloads = data?.recentDownloads || [];

  const maxDayMetric = Math.max(
    1,
    ...series.map((d) => Math.max(d.downloads || 0, d.pageviews || 0))
  );

  const totalRangeDl = totals.rangeDownloads || 0;
  const winShare = totalRangeDl > 0 ? Math.round(((totals.rangeWindowsTotal || 0) / totalRangeDl) * 100) : 0;
  const apkShare = totalRangeDl > 0 ? Math.round(((totals.rangeAndroidApk || 0) / totalRangeDl) * 100) : 0;

  return (
    <div className="wadmin-shell">
      <div className="wadmin-container">
        {/* Top Bar */}
        <header className="wadmin-topbar">
          <div className="wadmin-brand-row">
            <img src="/logo.png" alt="Locco Mirror" className="wadmin-logo" />
            <div>
              <div className="wadmin-title-row">
                <h1 className="wadmin-title">Website Downloads &amp; Analytics</h1>
                <span className="wadmin-live-pill">
                  <span className="wadmin-live-dot" />
                  MONGODB LIVE
                </span>
              </div>
              <p className="wadmin-subtitle">
                Tracking Windows (.exe/.zip), Android (.apk), placements, visitors, countries &amp; referrers across www.loccomirror.in
              </p>
            </div>
          </div>

          <div className="wadmin-actions">
            <div className="wadmin-range-tabs">
              {[
                { id: '7d', label: '7D' },
                { id: '30d', label: '30D' },
                { id: '90d', label: '90D' },
                { id: 'all', label: 'All' },
              ].map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setRange(item.id)}
                  className={`wadmin-range-btn ${range === item.id ? 'active' : ''}`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => loadAnalytics(false)}
              className="wadmin-btn wadmin-btn-icon"
              title="Refresh analytics"
            >
              <RefreshCw size={15} className={loading ? 'wadmin-spin' : ''} />
            </button>

            <button type="button" onClick={handleExportCsv} className="wadmin-btn wadmin-btn-primary">
              <Download size={14} />
              <span>Export CSV</span>
            </button>

            <button type="button" onClick={onBackToSite} className="wadmin-btn">
              <ArrowLeft size={14} />
              <span>Website</span>
            </button>

            <button
              type="button"
              onClick={handleLock}
              className="wadmin-btn wadmin-btn-icon wadmin-btn-danger"
              title="Lock dashboard"
            >
              <Lock size={14} />
            </button>
          </div>
        </header>

        {error && (
          <div className="wadmin-error-banner">
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
              <AlertCircle size={16} />
              {error}
            </span>
            <button type="button" onClick={() => loadAnalytics(false)} className="wadmin-btn">
              Retry
            </button>
          </div>
        )}

        {/* KPI Cards */}
        <section className="wadmin-kpi-grid">
          <div className="wadmin-card">
            <div className="wadmin-kpi-top">
              <span className="wadmin-kpi-label">Total Downloads</span>
              <span className="wadmin-kpi-icon yellow">
                <Download size={16} />
              </span>
            </div>
            <div className="wadmin-kpi-val">{totals.rangeDownloads ?? 0}</div>
            <div className="wadmin-kpi-meta">
              <span className="wadmin-pill-mini">All-Time: {totals.allTimeDownloads ?? 0}</span>
              <span>Today: {totals.todayDownloads ?? 0}</span>
            </div>
          </div>

          <div className="wadmin-card">
            <div className="wadmin-kpi-top">
              <span className="wadmin-kpi-label">Windows Downloads</span>
              <span className="wadmin-kpi-icon blue">
                <Laptop size={16} />
              </span>
            </div>
            <div className="wadmin-kpi-val">{totals.rangeWindowsTotal ?? 0}</div>
            <div className="wadmin-kpi-meta">
              <span className="wadmin-pill-mini">{winShare}% share</span>
              <span>EXE: {totals.rangeWindowsExe ?? 0}</span>
              <span>ZIP: {totals.rangeWindowsZip ?? 0}</span>
            </div>
          </div>

          <div className="wadmin-card">
            <div className="wadmin-kpi-top">
              <span className="wadmin-kpi-label">Android APK Downloads</span>
              <span className="wadmin-kpi-icon teal">
                <Smartphone size={16} />
              </span>
            </div>
            <div className="wadmin-kpi-val">{totals.rangeAndroidApk ?? 0}</div>
            <div className="wadmin-kpi-meta">
              <span className="wadmin-pill-mini">{apkShare}% share</span>
              <span>All-Time: {totals.allTimeAndroidApk ?? 0}</span>
            </div>
          </div>

          <div className="wadmin-card">
            <div className="wadmin-kpi-top">
              <span className="wadmin-kpi-label">Visitors &amp; Conversion</span>
              <span className="wadmin-kpi-icon lilac">
                <TrendingUp size={16} />
              </span>
            </div>
            <div className="wadmin-kpi-val">{totals.conversionRate ?? 0}%</div>
            <div className="wadmin-kpi-meta">
              <span className="wadmin-pill-mini">
                <Eye size={11} style={{ marginRight: 4, verticalAlign: -1 }} />
                {totals.rangePageViews ?? 0} views
              </span>
              <span>{totals.uniqueVisitors ?? 0} unique</span>
            </div>
          </div>
        </section>

        {/* Daily Trend Chart */}
        <section className="wadmin-card">
          <div className="wadmin-card-head">
            <div>
              <h2 className="wadmin-card-title">Daily Downloads vs Website Views</h2>
              <p className="wadmin-card-sub">
                Hover bars for daily breakdown across installers, Android APKs, and page visits.
              </p>
            </div>
            <div className="wadmin-legend">
              <span className="wadmin-legend-item">
                <span className="wadmin-dot" style={{ background: '#0052d1' }} />
                Downloads
              </span>
              <span className="wadmin-legend-item">
                <span className="wadmin-dot" style={{ background: '#f5d93b' }} />
                Page Views
              </span>
            </div>
          </div>

          <div className="wadmin-chart-bars">
            {series.map((day) => {
              const dlPct = day.downloads > 0 ? Math.max(6, Math.round((day.downloads / maxDayMetric) * 100)) : 2;
              const pvPct = day.pageviews > 0 ? Math.max(6, Math.round((day.pageviews / maxDayMetric) * 100)) : 2;
              return (
                <div
                  key={day.date}
                  className="wadmin-bar-col"
                  title={`${day.label}: ${day.downloads} downloads (Win: ${day.windows}, APK: ${day.android}) • ${day.pageviews} views`}
                >
                  <span className="wadmin-bar-num">{day.downloads}</span>
                  <div className="wadmin-bar-track">
                    <div className="wadmin-bar-dl" style={{ height: `${dlPct}%` }} />
                    <div className="wadmin-bar-pv" style={{ height: `${pvPct}%` }} />
                  </div>
                  <span className="wadmin-bar-label">{day.label}</span>
                </div>
              );
            })}
          </div>
        </section>

        {/* Breakdown Cards Grid */}
        <section className="wadmin-two-col">
          {/* Placement Breakdown */}
          <div className="wadmin-card">
            <div className="wadmin-card-head">
              <div>
                <h3 className="wadmin-card-title">Downloads by Website Button</h3>
                <p className="wadmin-card-sub">Which CTA section converts best</p>
              </div>
              <BarChart3 size={18} color="#6d28d9" />
            </div>
            <div className="wadmin-list">
              {(breakdowns.byLocation || []).length === 0 ? (
                <p className="wadmin-card-sub">No download events recorded in this period yet.</p>
              ) : (
                breakdowns.byLocation.map((item) => {
                  const pct = totalRangeDl > 0 ? Math.round((item.count / totalRangeDl) * 100) : 0;
                  return (
                    <div key={item.key} className="wadmin-list-row">
                      <div className="wadmin-list-head">
                        <span>{formatLocationLabel(item.key)}</span>
                        <span style={{ fontFamily: 'var(--font-mono)' }}>
                          {item.count} ({pct}%)
                        </span>
                      </div>
                      <div className="wadmin-progress-bg">
                        <div className="wadmin-progress-fill" style={{ width: `${Math.max(4, pct)}%` }} />
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>

          {/* Country & OS & Referrers */}
          <div className="wadmin-card">
            <div className="wadmin-card-head">
              <div>
                <h3 className="wadmin-card-title">Countries, OS &amp; Referrers</h3>
                <p className="wadmin-card-sub">Where users download from</p>
              </div>
              <Globe size={18} color="#0052d1" />
            </div>

            <div className="wadmin-two-col" style={{ gap: 14 }}>
              <div className="wadmin-list">
                <span className="wadmin-kpi-label">Top Countries</span>
                {(breakdowns.byCountry || []).length === 0 ? (
                  <span className="wadmin-card-sub">No data yet</span>
                ) : (
                  breakdowns.byCountry.slice(0, 5).map((c) => (
                    <div key={c.key} className="wadmin-list-head">
                      <span>{c.key}</span>
                      <span className="wadmin-pill-mini">{c.count}</span>
                    </div>
                  ))
                )}
              </div>

              <div className="wadmin-list">
                <span className="wadmin-kpi-label">Visitor OS &amp; Referrers</span>
                {(breakdowns.byOs || []).slice(0, 3).map((o) => (
                  <div key={o.key} className="wadmin-list-head">
                    <span>OS: {o.key}</span>
                    <span className="wadmin-pill-mini">{o.count}</span>
                  </div>
                ))}
                {(breakdowns.byReferrer || []).slice(0, 3).map((r) => (
                  <div key={r.key} className="wadmin-list-head">
                    <span>Ref: {r.key}</span>
                    <span className="wadmin-pill-mini">{r.downloads} dl / {r.visits} v</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Recent Downloads Feed */}
        <section className="wadmin-card">
          <div className="wadmin-card-head">
            <div>
              <h3 className="wadmin-card-title">Recent Real-Time Downloads ({recentDownloads.length})</h3>
              <p className="wadmin-card-sub">Latest recorded Windows &amp; Android installer clicks</p>
            </div>
          </div>

          <div className="wadmin-table-wrap">
            <table className="wadmin-table">
              <thead>
                <tr>
                  <th>Time</th>
                  <th>Platform</th>
                  <th>File</th>
                  <th>Section</th>
                  <th>OS / Browser</th>
                  <th>Country</th>
                  <th>Referrer</th>
                </tr>
              </thead>
              <tbody>
                {recentDownloads.length === 0 ? (
                  <tr>
                    <td colSpan={7} style={{ textAlign: 'center', color: '#565866', padding: 28 }}>
                      No download events recorded yet. Once users click Download on www.loccomirror.in, they appear here in real time.
                    </td>
                  </tr>
                ) : (
                  recentDownloads.map((row) => {
                    const badge = formatPlatformBadge(row.platform);
                    return (
                      <tr key={row._id}>
                        <td style={{ fontFamily: 'var(--font-mono)', fontSize: 11.5 }}>
                          {formatRelative(row.createdAt)}
                        </td>
                        <td>
                          <span className={`wadmin-badge ${badge.cls}`}>{badge.label}</span>
                        </td>
                        <td style={{ fontFamily: 'var(--font-mono)', fontSize: 11.5 }}>
                          {row.fileName || `v${row.version || '1.1.0'}`}
                        </td>
                        <td>{formatLocationLabel(row.location)}</td>
                        <td>
                          {row.os} • {row.browser}
                        </td>
                        <td>{row.country || 'Unknown'}</td>
                        <td>{row.referrer || 'Direct'}</td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </div>
  );
}

