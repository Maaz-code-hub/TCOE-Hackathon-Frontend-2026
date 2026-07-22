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
  const [autoRecsEnabled, setAutoRecsEnabled] = useState(true);
  const [evidenceTraceEnabled, setEvidenceTraceEnabled] = useState(true);
  const dataSources = [
    { name: 'Satellite APIs (Orbital-7)', status: 'Connected', statusTone: 'text-emerald-700', dot: 'bg-emerald-600', time: '2 mins ago' },
    { name: 'Weather APIs (NOAA Hub)', status: 'Active', statusTone: 'text-emerald-700', dot: 'bg-emerald-600', time: '14 mins ago' },
    { name: 'Government Data Gateways', status: 'Connected', statusTone: 'text-emerald-700', dot: 'bg-emerald-600', time: '1 hour ago' },
    { name: 'Ground Sensor Mesh (South)', status: 'Standby', statusTone: 'text-slate-600', dot: 'bg-slate-500', time: '32 mins ago' },
  ];

  return (
    <div className="mx-auto max-w-[1080px] px-8 py-8">
      <h1 className="mb-8 text-[24px] font-semibold tracking-[-0.24px] text-black">Settings</h1>
      
      <p className="text-[16px] leading-6 text-[#45464d]">
        Manage your organization&apos;s environment, AI parameters, and data integrations across the Trusted Intelligence ecosystem.
      </p>

      <section className="mt-8 overflow-hidden rounded-[12px] border border-[#c6c6cd] bg-white shadow-[0_1px_2px_0_rgba(0,0,0,0.05)]">
        <div className="border-b border-[#c6c6cd] bg-[#eff4ff] px-6 py-4">
          <div className="flex items-center gap-2 text-[18px] font-semibold text-[#0b1c30]">
            <span className="text-[18px]">⚙️</span>
            <span>General Settings</span>
          </div>
        </div>
        <div className="grid gap-6 p-6 md:grid-cols-2">
          <div>
            <label className="text-[12px] font-semibold uppercase tracking-[0.6px] text-[#45464d]">Organization Name</label>
            <input className="mt-2 w-full rounded-lg border border-[#c6c6cd] bg-white px-4 py-3 text-[16px] text-[#0b1c30]" value="Trusted Intelligence" readOnly />
          </div>
          <div>
            <label className="text-[12px] font-semibold uppercase tracking-[0.6px] text-[#45464d]">Workspace Name</label>
            <input className="mt-2 w-full rounded-lg border border-[#c6c6cd] bg-white px-4 py-3 text-[16px] text-[#0b1c30]" value="Global Operations" readOnly />
          </div>
          <div>
            <label className="text-[12px] font-semibold uppercase tracking-[0.6px] text-[#45464d]">Default Time Zone</label>
            <div className="mt-2 flex items-center rounded-lg border border-[#c6c6cd] bg-white px-4 py-3 text-[16px] text-[#0b1c30]">
              <span>UTC (Coordinated Universal Time)</span>
            </div>
          </div>
          <div>
            <label className="text-[12px] font-semibold uppercase tracking-[0.6px] text-[#45464d]">Language</label>
            <div className="mt-2 flex items-center rounded-lg border border-[#c6c6cd] bg-white px-4 py-3 text-[16px] text-[#0b1c30]">
              <span>English (United States)</span>
            </div>
          </div>
          <div className="md:col-span-2 flex items-center justify-between rounded-xl border border-[#c6c6cd] bg-[#f8f9ff] px-5 py-4">
            <div>
              <div className="text-[16px] font-semibold text-[#0b1c30]">Interface Theme</div>
              <div className="text-[14px] text-[#45464d]">Choose your preferred visual appearance.</div>
            </div>
            <div className="flex items-center gap-2 rounded-xl bg-[#e0e3e5] p-1">
              <button className="rounded-lg bg-white px-4 py-2 text-[14px] font-semibold text-[#0b1c30] shadow-sm">Light</button>
              <button className="rounded-lg px-4 py-2 text-[14px] text-[#626567]">Dark</button>
              <button className="rounded-lg px-4 py-2 text-[14px] text-[#626567]">System</button>
            </div>
          </div>
        </div>
      </section>

      <section className="mt-8 overflow-hidden rounded-[12px] border border-[#c6c6cd] bg-white shadow-[0_1px_2px_0_rgba(0,0,0,0.05)]">
        <div className="border-b border-[#c6c6cd] bg-[#eff4ff] px-6 py-4">
          <div className="flex items-center gap-2 text-[18px] font-semibold text-[#0b1c30]">
            <span className="text-[18px]">🤖</span>
            <span>AI Configuration</span>
          </div>
        </div>
        <div className="p-6">
          <div className="grid gap-8 lg:grid-cols-2">
            <div>
              <div className="flex items-center justify-between">
                <div className="text-[16px] font-semibold text-[#0b1c30]">Confidence Threshold</div>
                <div className="rounded-full bg-[#dae2fd] px-3 py-1 text-[12px] font-semibold text-[#131b2e]">85%</div>
              </div>
              <div className="mt-3 h-2 rounded-full bg-[#e0e3e5]">
                <div className="h-2 w-[85%] rounded-full bg-slate-950" />
              </div>
              <p className="mt-3 text-[12px] leading-5 text-[#45464d]">Minimum probability required for the AI to present an automated insight without a warning flag.</p>
            </div>
            <div>
              <div className="flex items-center justify-between">
                <div className="text-[16px] font-semibold text-[#0b1c30]">Human Review Threshold</div>
                <div className="rounded-full bg-[#dae2fd] px-3 py-1 text-[12px] font-semibold text-[#131b2e]">70%</div>
              </div>
              <div className="mt-3 h-2 rounded-full bg-[#e0e3e5]">
                <div className="h-2 w-[70%] rounded-full bg-slate-950" />
              </div>
              <p className="mt-3 text-[12px] leading-5 text-[#45464d]">Trigger a mandatory manual analyst review for results falling below this confidence level.</p>
            </div>
          </div>
          <div className="mt-8 border-t border-[#c6c6cd] pt-6">
            <div className="flex items-center justify-between rounded-xl border border-[#c6c6cd] bg-[#f8f9ff] px-5 py-4">
              <div>
                <div className="text-[16px] font-semibold text-[#0b1c30]">Automatic Recommendations</div>
                <div className="text-[14px] text-[#45464d]">Allow the intelligence engine to suggest proactive shifts in resource allocation based on real-time sensor fusion.</div>
              </div>
              <Toggle 
                enabled={autoRecsEnabled} 
                onChange={() => setAutoRecsEnabled(!autoRecsEnabled)} 
              />
            </div>
            <div className="mt-4 flex items-center justify-between rounded-xl border border-[#c6c6cd] bg-[#f8f9ff] px-5 py-4">
              <div>
                <div className="text-[16px] font-semibold text-[#0b1c30]">Evidence Trace Visibility</div>
                <div className="text-[14px] text-[#45464d]">Expose the underlying data points and logic branches used by the model for every generated prediction.</div>
              </div>
              <Toggle 
                enabled={evidenceTraceEnabled} 
                onChange={() => setEvidenceTraceEnabled(!evidenceTraceEnabled)} 
              />
            </div>
          </div>
        </div>
      </section>

      <section className="mt-8 overflow-hidden rounded-[12px] border border-[#c6c6cd] bg-white shadow-[0_1px_2px_0_rgba(0,0,0,0.05)]">
        <div className="flex items-center justify-between border-b border-[#c6c6cd] bg-[#eff4ff] px-6 py-4">
          <div className="flex items-center gap-2 text-[18px] font-semibold text-[#0b1c30]">
            <span className="text-[18px]">🔗</span>
            <span>Connected Data Sources</span>
          </div>
          <button className="rounded-lg bg-slate-950 px-4 py-2 text-[14px] font-semibold text-white">Add Source</button>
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
                <tr key={source.name}>
                  <td className="px-6 py-4 text-[16px] font-semibold text-[#0b1c30]">{source.name}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <span className={`h-2 w-2 rounded-full ${source.dot}`} />
                      <span className={`text-[12px] font-semibold ${source.statusTone}`}>{source.status}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-[14px] text-[#45464d]">{source.time}</td>
                  <td className="px-6 py-4 text-right text-[14px] font-semibold text-black">Manage</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <section className="overflow-hidden rounded-[12px] border border-[#c6c6cd] bg-white shadow-[0_1px_2px_0_rgba(0,0,0,0.05)]">
          <div className="border-b border-[#c6c6cd] bg-[#eff4ff] px-6 py-4 text-[18px] font-semibold text-[#0b1c30]">Notifications</div>
          <div className="space-y-3 p-6">
            <div className="rounded-lg border border-[#c6c6cd] bg-[#f8f9ff] px-4 py-3 text-[16px] font-semibold text-[#0b1c30]">Email Alerts</div>
            <div className="rounded-lg border border-[#c6c6cd] bg-[#f8f9ff] px-4 py-3 text-[16px] font-semibold text-[#0b1c30]">Critical Alerts</div>
            <div className="rounded-lg border border-[#c6c6cd] bg-[#f8f9ff] px-4 py-3 text-[16px] font-semibold text-[#0b1c30]">Weekly Intelligence Reports</div>
            <div className="rounded-lg border border-[#c6c6cd] bg-[#f8f9ff] px-4 py-3 text-[16px] font-semibold text-[#0b1c30]">Browser Push Notifications</div>
          </div>
        </section>

        <section className="overflow-hidden rounded-[12px] border border-[#c6c6cd] bg-white shadow-[0_1px_2px_0_rgba(0,0,0,0.05)]">
          <div className="border-b border-[#c6c6cd] bg-[#eff4ff] px-6 py-4 text-[18px] font-semibold text-[#0b1c30]">Security & Access</div>
          <div className="space-y-6 p-6">
            <div>
              <div className="flex items-center justify-between">
                <div className="text-[16px] font-semibold text-[#0b1c30]">Role Management</div>
                <button className="text-[14px] font-semibold text-black">View All</button>
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                <span className="rounded bg-slate-950 px-3 py-1 text-[12px] font-semibold text-white">Admin</span>
                <span className="rounded bg-[#e0e3e5] px-3 py-1 text-[12px] font-semibold text-[#626567]">Analyst</span>
                <span className="rounded bg-[#e0e3e5] px-3 py-1 text-[12px] font-semibold text-[#626567]">Viewer</span>
              </div>
            </div>
            <div className="rounded-lg border border-[#c6c6cd] bg-[#eff4ff] p-4">
              <div className="text-[16px] font-semibold text-[#0b1c30]">Active API Keys</div>
              <div className="mt-3 flex items-center justify-between rounded-lg border border-[#c6c6cd] bg-white px-4 py-3 text-[12px] text-[#45464d]">
                <span>pk_live_51M8f7G2eZ9o0Xw...</span>
                <div className="flex gap-2">
                  <button className="text-[14px] font-semibold text-black">Copy</button>
                  <button className="text-[14px] font-semibold text-black">Reveal</button>
                </div>
              </div>
            </div>
            <div className="flex items-center justify-between rounded-lg border border-[#c6c6cd] px-4 py-3">
              <div className="flex items-center gap-2">
                <span className="text-[16px] font-semibold text-[#0b1c30]">Audit Logs</span>
              </div>
              <span className="text-[14px] font-semibold text-black">→</span>
            </div>
          </div>
        </section>
      </div>

      <section className="mt-8 overflow-hidden rounded-[12px] border border-[#ba1a1a]/30 bg-white shadow-[0_1px_2px_0_rgba(0,0,0,0.05)]">
        <div className="border-b border-[#ba1a1a]/10 bg-[rgba(255,218,214,0.2)] px-6 py-4 text-[18px] font-semibold text-[#ba1a1a]">Danger Zone</div>
        <div className="space-y-6 p-6">
          <div className="flex items-center justify-between rounded-lg border border-[#c6c6cd] bg-[#f8f9ff] px-5 py-4">
            <div>
              <div className="text-[16px] font-semibold text-[#0b1c30]">Disconnect All Sources</div>
              <div className="mt-1 text-[14px] text-[#45464d]">Temporarily sever all active data connections. Requires master override.</div>
            </div>
            <button className="rounded-lg border border-[#ba1a1a] px-4 py-2 text-[14px] font-semibold text-[#ba1a1a]">Disconnect Sources</button>
          </div>
          <div className="flex items-center justify-between rounded-lg border border-[#c6c6cd] bg-[#f8f9ff] px-5 py-4">
            <div>
              <div className="text-[16px] font-semibold text-[#0b1c30]">Reset Configuration</div>
              <div className="mt-1 text-[14px] text-[#45464d]">Return all AI thresholds and workspace settings to factory defaults.</div>
            </div>
            <button className="rounded-lg border border-[#ba1a1a] px-4 py-2 text-[14px] font-semibold text-[#ba1a1a]">Reset Workspace</button>
          </div>
        </div>
      </section>

      <div className="mt-8 rounded-[12px] border border-[#c6c6cd] bg-white/80 px-5 py-4 shadow-sm backdrop-blur">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-[14px] font-semibold text-[#45464d]">
            <span>⚠️</span>
            <span>Unsaved changes detected in AI Configuration.</span>
          </div>
          <div className="flex gap-3">
            <button className="rounded-lg px-4 py-2 text-[14px] font-semibold text-[#0b1c30]">Discard</button>
            <button className="rounded-lg bg-slate-950 px-5 py-2 text-[14px] font-semibold text-white">Apply Changes</button>
          </div>
        </div>
      </div>
    </div>
  );
}