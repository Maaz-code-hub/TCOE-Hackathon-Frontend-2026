import React, { useState } from 'react';

function Toggle({ enabled, onChange }) {
  return (
    <button 
      type="button"
      onClick={onChange}
      className={`flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full px-1 transition-colors duration-200 ${enabled ? 'bg-slate-950' : 'bg-slate-300'}`}
    >
      <div className={`h-4 w-4 rounded-full bg-white transition-transform duration-200 ${enabled ? 'translate-x-5' : 'translate-x-0'}`} />
    </button>
  );
}

export default function Settings() {
  // General Settings States
  const [timeZone, setTimeZone] = useState('IST (Indian Standard Time)');
  const [language, setLanguage] = useState('English (United States)');
  const [theme, setTheme] = useState('Light');

  // AI Configuration States
  const [confidenceThreshold, setConfidenceThreshold] = useState(85);
  const [humanReviewThreshold, setHumanReviewThreshold] = useState(70);
  const [autoRecsEnabled, setAutoRecsEnabled] = useState(true);
  const [evidenceTraceEnabled, setEvidenceTraceEnabled] = useState(true);

  // Notification States
  const [notifications, setNotifications] = useState({
    email: true,
    critical: true,
    weekly: false,
    push: true,
  });

  // Security & API Key States
  const [isKeyRevealed, setIsKeyRevealed] = useState(false);
  const [hasCopiedKey, setHasCopiedKey] = useState(false);
  const [selectedRole, setSelectedRole] = useState('Admin');

  // Data Sources State
  const [dataSources, setDataSources] = useState([
    { id: 1, name: 'Satellite APIs (Orbital-7)', status: 'Connected', statusTone: 'text-emerald-700', dot: 'bg-emerald-600', time: '2 mins ago (IST)' },
    { id: 2, name: 'Weather APIs (NOAA Hub)', status: 'Active', statusTone: 'text-emerald-700', dot: 'bg-emerald-600', time: '14 mins ago (IST)' },
    { id: 3, name: 'Government Data Gateways', status: 'Connected', statusTone: 'text-emerald-700', dot: 'bg-emerald-600', time: '1 hour ago (IST)' },
    { id: 4, name: 'Ground Sensor Mesh (South)', status: 'Standby', statusTone: 'text-slate-600', dot: 'bg-slate-500', time: '32 mins ago (IST)' },
  ]);
  const [selectedSourceManage, setSelectedSourceManage] = useState(null);
  const [isAddSourceOpen, setIsAddSourceOpen] = useState(false);
  const [newSourceName, setNewSourceName] = useState('');

  // Unsaved Changes Tracking State
  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);
  const [toast, setToast] = useState(null);

  const rawApiKey = 'pk_live_51M8f7G2eZ9o0Xw9921kLqM829a';

  const markChanged = () => setHasUnsavedChanges(true);

  const handleCopyKey = () => {
    navigator.clipboard.writeText(rawApiKey);
    setHasCopiedKey(true);
    setTimeout(() => setHasCopiedKey(false), 2000);
  };

  const handleApplyChanges = () => {
    setHasUnsavedChanges(false);
    setToast({ type: 'success', message: 'Settings successfully updated and applied.' });
    setTimeout(() => setToast(null), 4000);
  };

  const handleDiscardChanges = () => {
    setConfidenceThreshold(85);
    setHumanReviewThreshold(70);
    setTimeZone('IST (Indian Standard Time)');
    setHasUnsavedChanges(false);
    setToast({ type: 'info', message: 'Unsaved modifications discarded.' });
    setTimeout(() => setToast(null), 4000);
  };

  const handleAddSource = (e) => {
    e.preventDefault();
    if (!newSourceName.trim()) return;
    setDataSources((prev) => [
      ...prev,
      {
        id: Date.now(),
        name: newSourceName.trim(),
        status: 'Connected',
        statusTone: 'text-emerald-700',
        dot: 'bg-emerald-600',
        time: 'Just now (IST)',
      },
    ]);
    setNewSourceName('');
    setIsAddSourceOpen(false);
    setToast({ type: 'success', message: `Data Source "${newSourceName.trim()}" successfully integrated.` });
    setTimeout(() => setToast(null), 4000);
  };

  return (
    <>
      {/* Global Dismissible Toast */}
      {toast && (
        <div className="fixed top-6 right-6 z-50 flex items-center gap-3 rounded-xl border border-slate-900 bg-slate-950 px-5 py-3 text-sm text-white shadow-2xl animate-in slide-in-from-top-5">
          <span className="text-emerald-400 font-bold">✓</span>
          <span className="font-medium">{toast.message}</span>
          <button type="button" onClick={() => setToast(null)} className="ml-3 text-slate-400 hover:text-white">✕</button>
        </div>
      )}

      <div className="mx-auto max-w-[1080px] px-8 py-8 space-y-8">
        <div>
          <h1 className="text-[24px] font-semibold tracking-[-0.24px] text-[#0b1c30]">Workspace Settings</h1>
          <p className="mt-1 text-[15px] text-[#45464d]">
            Manage your organization&apos;s environment, AI parameters, and data integrations across the Trusted Intelligence ecosystem.
          </p>
        </div>

        {/* General Settings Section */}
        <section className="overflow-hidden rounded-[16px] border border-[#c6c6cd] bg-white shadow-sm">
          <div className="border-b border-[#c6c6cd] bg-[#eff4ff] px-6 py-4">
            <div className="flex items-center gap-2 text-[16px] font-semibold text-[#0b1c30]">
              <span>⚙️</span>
              <span>General Settings</span>
            </div>
          </div>
          <div className="grid gap-6 p-6 md:grid-cols-2">
            <div>
              <label className="text-[12px] font-semibold uppercase tracking-[0.6px] text-[#45464d]">Organization Name</label>
              <input className="mt-2 w-full rounded-xl border border-[#c6c6cd] bg-slate-50 px-4 py-2.5 text-[15px] text-[#0b1c30] font-medium" value="Trusted Intelligence" readOnly />
            </div>
            <div>
              <label className="text-[12px] font-semibold uppercase tracking-[0.6px] text-[#45464d]">Workspace Name</label>
              <input className="mt-2 w-full rounded-xl border border-[#c6c6cd] bg-slate-50 px-4 py-2.5 text-[15px] text-[#0b1c30] font-medium" value="Global Operations" readOnly />
            </div>
            <div>
              <label className="text-[12px] font-semibold uppercase tracking-[0.6px] text-[#45464d]">Default Time Zone</label>
              <select
                value={timeZone}
                onChange={(e) => {
                  setTimeZone(e.target.value);
                  markChanged();
                }}
                className="mt-2 w-full rounded-xl border border-[#c6c6cd] bg-white px-4 py-2.5 text-[15px] text-[#0b1c30] font-medium shadow-sm focus:border-slate-950 focus:outline-none"
              >
                <option value="IST (Indian Standard Time)">IST (Indian Standard Time)</option>
                <option value="UTC (Coordinated Universal Time)">UTC (Coordinated Universal Time)</option>
                <option value="EST (Eastern Standard Time)">EST (Eastern Standard Time)</option>
                <option value="PST (Pacific Standard Time)">PST (Pacific Standard Time)</option>
              </select>
            </div>
            <div>
              <label className="text-[12px] font-semibold uppercase tracking-[0.6px] text-[#45464d]">Language</label>
              <select
                value={language}
                onChange={(e) => {
                  setLanguage(e.target.value);
                  markChanged();
                }}
                className="mt-2 w-full rounded-xl border border-[#c6c6cd] bg-white px-4 py-2.5 text-[15px] text-[#0b1c30] font-medium shadow-sm focus:border-slate-950 focus:outline-none"
              >
                <option value="English (United States)">English (United States)</option>
                <option value="English (India)">English (India)</option>
                <option value="French (France)">French (France)</option>
                <option value="German (Germany)">German (Germany)</option>
              </select>
            </div>
            <div className="md:col-span-2 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-[#c6c6cd] bg-[#f8f9ff] px-5 py-4">
              <div>
                <div className="text-[15px] font-semibold text-[#0b1c30]">Interface Theme</div>
                <div className="text-[13px] text-[#45464d]">Choose your preferred visual appearance mode.</div>
              </div>
              <div className="flex items-center gap-1 rounded-xl bg-[#e0e3e5] p-1">
                {['Light', 'Dark', 'System'].map((mode) => (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => {
                      setTheme(mode);
                      markChanged();
                    }}
                    className={`rounded-lg px-4 py-1.5 text-[13px] font-semibold transition-all ${
                      theme === mode ? 'bg-slate-950 text-white shadow-sm' : 'text-[#626567] hover:text-[#0b1c30]'
                    }`}
                  >
                    {mode}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* AI Configuration Section */}
        <section className="overflow-hidden rounded-[16px] border border-[#c6c6cd] bg-white shadow-sm">
          <div className="border-b border-[#c6c6cd] bg-[#eff4ff] px-6 py-4">
            <div className="flex items-center gap-2 text-[16px] font-semibold text-[#0b1c30]">
              <span>🤖</span>
              <span>AI Configuration & Fusion Controls</span>
            </div>
          </div>
          <div className="p-6">
            <div className="grid gap-8 lg:grid-cols-2">
              <div>
                <div className="flex items-center justify-between">
                  <div className="text-[15px] font-semibold text-[#0b1c30]">Confidence Threshold</div>
                  <div className="rounded-full bg-slate-950 px-3 py-1 text-[12px] font-bold text-white">{confidenceThreshold}%</div>
                </div>
                <input
                  type="range"
                  min="50"
                  max="99"
                  value={confidenceThreshold}
                  onChange={(e) => {
                    setConfidenceThreshold(Number(e.target.value));
                    markChanged();
                  }}
                  className="mt-4 w-full accent-slate-950 cursor-pointer"
                />
                <p className="mt-2 text-[12px] leading-5 text-[#45464d]">Minimum probability required for the AI to present an automated insight without a warning flag.</p>
              </div>
              <div>
                <div className="flex items-center justify-between">
                  <div className="text-[15px] font-semibold text-[#0b1c30]">Human Review Threshold</div>
                  <div className="rounded-full bg-slate-950 px-3 py-1 text-[12px] font-bold text-white">{humanReviewThreshold}%</div>
                </div>
                <input
                  type="range"
                  min="40"
                  max="90"
                  value={humanReviewThreshold}
                  onChange={(e) => {
                    setHumanReviewThreshold(Number(e.target.value));
                    markChanged();
                  }}
                  className="mt-4 w-full accent-slate-950 cursor-pointer"
                />
                <p className="mt-2 text-[12px] leading-5 text-[#45464d]">Trigger a mandatory manual analyst review for results falling below this confidence level.</p>
              </div>
            </div>
            <div className="mt-8 border-t border-[#c6c6cd] pt-6 space-y-4">
              <div className="flex items-center justify-between rounded-xl border border-[#c6c6cd] bg-[#f8f9ff] px-5 py-4">
                <div>
                  <div className="text-[15px] font-semibold text-[#0b1c30]">Automatic Recommendations</div>
                  <div className="text-[13px] text-[#45464d]">Allow the intelligence engine to suggest proactive shifts in resource allocation based on real-time sensor fusion.</div>
                </div>
                <Toggle 
                  enabled={autoRecsEnabled} 
                  onChange={() => {
                    setAutoRecsEnabled(!autoRecsEnabled);
                    markChanged();
                  }} 
                />
              </div>
              <div className="flex items-center justify-between rounded-xl border border-[#c6c6cd] bg-[#f8f9ff] px-5 py-4">
                <div>
                  <div className="text-[15px] font-semibold text-[#0b1c30]">Evidence Trace Visibility</div>
                  <div className="text-[13px] text-[#45464d]">Expose the underlying data points and logic branches used by the model for every generated prediction.</div>
                </div>
                <Toggle 
                  enabled={evidenceTraceEnabled} 
                  onChange={() => {
                    setEvidenceTraceEnabled(!evidenceTraceEnabled);
                    markChanged();
                  }} 
                />
              </div>
            </div>
          </div>
        </section>

        {/* Connected Data Sources Section */}
        <section className="overflow-hidden rounded-[16px] border border-[#c6c6cd] bg-white shadow-sm">
          <div className="flex items-center justify-between border-b border-[#c6c6cd] bg-[#eff4ff] px-6 py-4">
            <div className="flex items-center gap-2 text-[16px] font-semibold text-[#0b1c30]">
              <span>🔗</span>
              <span>Connected Data Sources</span>
            </div>
            <button
              type="button"
              onClick={() => setIsAddSourceOpen(true)}
              className="rounded-xl bg-slate-950 px-4 py-2 text-[12px] font-bold uppercase tracking-wider text-white hover:bg-slate-800 transition-colors shadow-sm"
            >
              Add Source
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-[#c6c6cd]">
              <thead className="bg-[#f8f9ff]">
                <tr>
                  <th className="px-6 py-3 text-left text-[12px] font-semibold uppercase tracking-[0.6px] text-[#45464d]">Integration Source</th>
                  <th className="px-6 py-3 text-left text-[12px] font-semibold uppercase tracking-[0.6px] text-[#45464d]">Status</th>
                  <th className="px-6 py-3 text-left text-[12px] font-semibold uppercase tracking-[0.6px] text-[#45464d]">Last Sync</th>
                  <th className="px-6 py-3 text-right text-[12px] font-semibold uppercase tracking-[0.6px] text-[#45464d]">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#c6c6cd] bg-white">
                {dataSources.map((source) => (
                  <tr key={source.id} className="hover:bg-slate-50 transition-colors">
                    <td className="px-6 py-4 text-[15px] font-semibold text-[#0b1c30]">{source.name}</td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <span className={`h-2 w-2 rounded-full ${source.dot}`} />
                        <span className={`text-[12px] font-semibold ${source.statusTone}`}>{source.status}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-[13px] text-[#45464d]">{source.time}</td>
                    <td className="px-6 py-4 text-right">
                      <button
                        type="button"
                        onClick={() => setSelectedSourceManage(source)}
                        className="text-[13px] font-semibold text-slate-950 hover:underline"
                      >
                        Manage
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Notifications & Security Grid */}
        <div className="grid gap-6 lg:grid-cols-2">
          {/* Notifications Settings */}
          <section className="overflow-hidden rounded-[16px] border border-[#c6c6cd] bg-white shadow-sm">
            <div className="border-b border-[#c6c6cd] bg-[#eff4ff] px-6 py-4 text-[16px] font-semibold text-[#0b1c30]">Notifications Preferences</div>
            <div className="space-y-3 p-6">
              {[
                { id: 'email', title: 'Email Alerts', desc: 'Receive high priority incident summaries via email' },
                { id: 'critical', title: 'Critical Alerts', desc: 'Instant SMS & push notifications for severe anomaly flags' },
                { id: 'weekly', title: 'Weekly Intelligence Reports', desc: 'Digest of systemic reliability & trust metrics' },
                { id: 'push', title: 'Browser Push Notifications', desc: 'Live browser updates when operational feeds drift' },
              ].map((item) => (
                <div key={item.id} className="flex items-center justify-between rounded-xl border border-[#c6c6cd] bg-[#f8f9ff] px-4 py-3">
                  <div>
                    <div className="text-[14px] font-semibold text-[#0b1c30]">{item.title}</div>
                    <div className="text-[11px] text-[#45464d]">{item.desc}</div>
                  </div>
                  <Toggle
                    enabled={notifications[item.id]}
                    onChange={() => {
                      setNotifications((prev) => ({ ...prev, [item.id]: !prev[item.id] }));
                      markChanged();
                    }}
                  />
                </div>
              ))}
            </div>
          </section>

          {/* Security & Access */}
          <section className="overflow-hidden rounded-[16px] border border-[#c6c6cd] bg-white shadow-sm">
            <div className="border-b border-[#c6c6cd] bg-[#eff4ff] px-6 py-4 text-[16px] font-semibold text-[#0b1c30]">Security & Access</div>
            <div className="space-y-6 p-6">
              <div>
                <div className="flex items-center justify-between">
                  <div className="text-[15px] font-semibold text-[#0b1c30]">Active Role Profile</div>
                  <span className="text-[12px] font-bold text-emerald-600 uppercase tracking-wider">Active</span>
                </div>
                <div className="mt-3 flex flex-wrap gap-2">
                  {['Admin', 'Analyst', 'Viewer'].map((role) => (
                    <button
                      key={role}
                      type="button"
                      onClick={() => {
                        setSelectedRole(role);
                        markChanged();
                      }}
                      className={`rounded-lg px-3.5 py-1.5 text-[12px] font-semibold transition-all ${
                        selectedRole === role ? 'bg-slate-950 text-white shadow-sm' : 'bg-[#e0e3e5] text-[#626567] hover:bg-slate-300'
                      }`}
                    >
                      {role}
                    </button>
                  ))}
                </div>
              </div>

              <div className="rounded-xl border border-[#c6c6cd] bg-[#eff4ff] p-4">
                <div className="text-[14px] font-semibold text-[#0b1c30]">Active Workspace API Key</div>
                <div className="mt-3 flex items-center justify-between rounded-lg border border-[#c6c6cd] bg-white px-4 py-2.5 text-[12px] text-[#45464d] font-mono">
                  <span>{isKeyRevealed ? rawApiKey : `${rawApiKey.slice(0, 12)}...`}</span>
                  <div className="flex gap-3 font-sans">
                    <button
                      type="button"
                      onClick={handleCopyKey}
                      className="text-[13px] font-bold text-slate-950 hover:underline"
                    >
                      {hasCopiedKey ? 'Copied!' : 'Copy'}
                    </button>
                    <button
                      type="button"
                      onClick={() => setIsKeyRevealed(!isKeyRevealed)}
                      className="text-[13px] font-bold text-slate-950 hover:underline"
                    >
                      {isKeyRevealed ? 'Hide' : 'Reveal'}
                    </button>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between rounded-xl border border-[#c6c6cd] px-4 py-3 bg-slate-50">
                <div className="flex items-center gap-2 text-[14px] font-semibold text-[#0b1c30]">
                  <span>🔒</span>
                  <span>System Audit Logs</span>
                </div>
                <span className="text-[13px] font-bold text-slate-950">Active Tracker →</span>
              </div>
            </div>
          </section>
        </div>

        {/* Danger Zone */}
        <section className="overflow-hidden rounded-[16px] border border-[#ba1a1a]/30 bg-white shadow-sm">
          <div className="border-b border-[#ba1a1a]/10 bg-[rgba(255,218,214,0.2)] px-6 py-4 text-[16px] font-semibold text-[#ba1a1a]">Danger Zone</div>
          <div className="space-y-4 p-6">
            <div className="flex items-center justify-between rounded-xl border border-[#c6c6cd] bg-[#f8f9ff] px-5 py-4">
              <div>
                <div className="text-[15px] font-semibold text-[#0b1c30]">Disconnect All Sources</div>
                <div className="mt-1 text-[13px] text-[#45464d]">Temporarily sever all active data connections. Requires master override.</div>
              </div>
              <button
                type="button"
                onClick={() => {
                  setDataSources([]);
                  setToast({ type: 'warning', message: 'All active data sources disconnected.' });
                  setTimeout(() => setToast(null), 4000);
                }}
                className="rounded-xl border border-[#ba1a1a] px-4 py-2 text-[12px] font-bold text-[#ba1a1a] hover:bg-rose-50 transition-colors"
              >
                Disconnect Sources
              </button>
            </div>
            <div className="flex items-center justify-between rounded-xl border border-[#c6c6cd] bg-[#f8f9ff] px-5 py-4">
              <div>
                <div className="text-[15px] font-semibold text-[#0b1c30]">Reset Configuration</div>
                <div className="mt-1 text-[13px] text-[#45464d]">Return all AI thresholds and workspace settings to factory defaults.</div>
              </div>
              <button
                type="button"
                onClick={handleDiscardChanges}
                className="rounded-xl border border-[#ba1a1a] px-4 py-2 text-[12px] font-bold text-[#ba1a1a] hover:bg-rose-50 transition-colors"
              >
                Reset Workspace
              </button>
            </div>
          </div>
        </section>

        {/* Floating Unsaved Changes Footer Bar */}
        {hasUnsavedChanges && (
          <div className="sticky bottom-6 rounded-2xl border border-slate-900 bg-slate-950 px-6 py-4 shadow-2xl text-white animate-in slide-in-from-bottom-5">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-2 text-[14px] font-medium text-slate-200">
                <span className="text-amber-400 font-bold">⚠️</span>
                <span>Unsaved modifications detected in workspace configuration.</span>
              </div>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={handleDiscardChanges}
                  className="rounded-xl px-4 py-2 text-[12px] font-semibold text-slate-300 hover:text-white hover:bg-slate-800 transition-colors"
                >
                  Discard
                </button>
                <button
                  type="button"
                  onClick={handleApplyChanges}
                  className="rounded-xl bg-emerald-600 px-5 py-2 text-[12px] font-bold uppercase tracking-wider text-white hover:bg-emerald-500 transition-colors shadow-md"
                >
                  Apply Changes
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Add Source Modal */}
        {isAddSourceOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/40 backdrop-blur-sm p-4 animate-in fade-in-50">
            <form onSubmit={handleAddSource} className="w-full max-w-md rounded-2xl border border-[#c6c6cd] bg-white p-6 shadow-2xl animate-in zoom-in-95">
              <div className="flex items-center justify-between border-b border-[#c6c6cd] pb-4">
                <h3 className="text-[18px] font-bold text-[#0b1c30]">Integrate New Data Source</h3>
                <button type="button" onClick={() => setIsAddSourceOpen(false)} className="text-slate-400 hover:text-slate-900">✕</button>
              </div>
              <div className="mt-4 space-y-4">
                <div>
                  <label className="text-[12px] font-semibold uppercase tracking-[0.6px] text-[#45464d]">Source Name</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Sentinel-3 Coastal Feeds"
                    value={newSourceName}
                    onChange={(e) => setNewSourceName(e.target.value)}
                    className="mt-2 w-full rounded-xl border border-[#c6c6cd] px-4 py-2.5 text-[14px] text-[#0b1c30] focus:border-slate-950 focus:outline-none"
                  />
                </div>
              </div>
              <div className="mt-6 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsAddSourceOpen(false)}
                  className="rounded-xl px-4 py-2 text-[12px] font-semibold text-slate-600 hover:bg-slate-100"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-xl bg-slate-950 px-5 py-2 text-[12px] font-bold uppercase text-white hover:bg-slate-800"
                >
                  Connect Integration
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Manage Source Modal */}
        {selectedSourceManage && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/40 backdrop-blur-sm p-4 animate-in fade-in-50">
            <div className="w-full max-w-md rounded-2xl border border-[#c6c6cd] bg-white p-6 shadow-2xl animate-in zoom-in-95">
              <div className="flex items-center justify-between border-b border-[#c6c6cd] pb-4">
                <h3 className="text-[18px] font-bold text-[#0b1c30]">{selectedSourceManage.name}</h3>
                <button type="button" onClick={() => setSelectedSourceManage(null)} className="text-slate-400 hover:text-slate-900">✕</button>
              </div>
              <div className="mt-4 space-y-3 text-[13px] text-[#45464d]">
                <p><span className="font-semibold text-[#0b1c30]">Status: </span>{selectedSourceManage.status}</p>
                <p><span className="font-semibold text-[#0b1c30]">Last Sync: </span>{selectedSourceManage.time}</p>
              </div>
              <div className="mt-6 flex justify-between">
                <button
                  type="button"
                  onClick={() => {
                    setDataSources((prev) => prev.filter((s) => s.id !== selectedSourceManage.id));
                    setSelectedSourceManage(null);
                    setToast({ type: 'info', message: 'Data Source disconnected.' });
                    setTimeout(() => setToast(null), 4000);
                  }}
                  className="rounded-xl border border-rose-600 px-4 py-2 text-[12px] font-bold text-rose-600 hover:bg-rose-50"
                >
                  Disconnect Source
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedSourceManage(null)}
                  className="rounded-xl bg-slate-950 px-5 py-2 text-[12px] font-bold text-white hover:bg-slate-800"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
}