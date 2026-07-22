import React from 'react';

import mapImage from '../../assets/world-map-heatmap.png';

function Icon({ children, className = 'h-5 w-5' }) {
  return <div className={className}>{children}</div>;
}

function BellIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-5 w-5">
      <path d="M15 17H5a2 2 0 0 1-2-2V14a4 4 0 0 1 4-4V8a4 4 0 1 1 8 0v2a4 4 0 0 1 4 4v1a2 2 0 0 1-2 2h-4Z" />
      <path d="M10 19a2 2 0 0 0 4 0" />
    </svg>
  );
}

function ExportIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-5 w-5">
      <path d="M12 3v10" />
      <path d="m8 7 4-4 4 4" />
      <path d="M5 13v4a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-4" />
    </svg>
  );
}

function ChipIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-5 w-5">
      <path d="M12 3 4 7v10l8 4 8-4V7l-8-4Z" />
      <path d="m4 7 8 4 8-4" />
      <path d="m12 11 8 4" />
    </svg>
  );
}

function ShieldIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-5 w-5">
      <path d="M12 3 5 6v5c0 5 3.2 7.8 7 10 3.8-2.2 7-5 7-10V6l-7-3Z" />
    </svg>
  );
}

function SparkIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-5 w-5">
      <path d="m12 2 1.6 5.7L19 9.3l-5.4 1.6L12 16.5l-1.6-5.6L5 9.3l5.4-1.6L12 2Z" />
    </svg>
  );
}

function PulseIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-5 w-5">
      <path d="M3 12h4l2-5 3 9 2-4h7" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-5 w-5">
      <path d="m5 12 4 4 10-10" />
    </svg>
  );
}

function ArrowIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-4 w-4">
      <path d="m9 6 6 6-6 6" />
    </svg>
  );
}

export default function ExecutiveDashboard() {

  const kpis = [
    { title: 'CONNECTED DATA SOURCES', value: '1,284', trend: '+12 this week', icon: <ChipIcon />, accent: 'text-slate-900' },
    { title: 'AVERAGE TRUST SCORE', value: '94.2%', trend: '+2.4%', icon: <ShieldIcon />, accent: 'text-emerald-600' },
    { title: 'CONFIDENCE INDEX', value: '0.89', trend: 'Stable baseline', icon: <SparkIcon />, accent: 'text-slate-700' },
    { title: 'ACTIVE ALERTS', value: '42', trend: 'HIGH PRIORITY', icon: <BellIcon />, accent: 'text-white', badge: 'bg-rose-700' },
  ];

  const alerts = [
    {
      title: 'Signal Disruption detected in Sector 7G',
      body: 'Inconsistent telemetry received from primary maritime data nodes…',
      meta: '2 MINS AGO • HIGH PRIORITY',
    },
    {
      title: 'Source Re-validation required',
      body: 'Commercial satellite source “Orion-X” terms updated. New trust weighting needed.',
      meta: '45 MINS AGO • NEUTRAL',
    },
  ];

  const sources = [
    { name: 'ESA Sentinel Hub', score: '0.99' },
    { name: 'Maxar Technologies', score: '0.97' },
    { name: 'Maritime IoT Net', score: '0.82' },
  ];

  const pipelineSteps = [
    { step: 'STEP 01', title: 'Data Ingestion', detail: '1.2GB/s throughput', status: 'Active', tone: 'bg-emerald-500', text: 'text-emerald-600' },
    { step: 'STEP 02', title: 'Validator', detail: 'Integrity checks: OK', status: 'Active', tone: 'bg-emerald-500', text: 'text-emerald-600' },
    { step: 'STEP 03', title: 'Trust Engine', detail: 'Calculating bias vectors...', status: '65%', tone: 'bg-slate-900', text: 'text-slate-900' },
    { step: 'STEP 04', title: 'Reasoning Agent', detail: 'Waiting for engine...', status: 'Queued', tone: 'bg-slate-200', text: 'text-slate-600' },
    { step: 'STEP 05', title: 'Recommendation', detail: 'Final output gen', status: 'Waiting', tone: 'bg-slate-200', text: 'text-slate-600' },
  ];

  return (
          <div id="dashboard-main" className="space-y-6 p-6">
            <section className="grid gap-4 md:grid-cols-4">
              {kpis.map((item, index) => (
                <div key={item.title} className={`rounded-2xl border border-[#c6c6cd] bg-white p-5 shadow-[0_1px_1.5px_rgba(15,23,42,0.08)] ${index === 3 ? 'bg-slate-950 text-white' : ''}`}>
                  <div className="flex items-start justify-between">
                    <div className={`text-[13px] font-medium uppercase tracking-[0.65px] ${index === 3 ? 'text-[#7c839b]' : 'text-[#45464d]'}`}>
                      {item.title}
                    </div>
                    <div className={`shrink-0 ${index === 3 ? 'text-white' : 'text-slate-700'}`}>{item.icon}</div>
                  </div>
                  <div className="mt-6 flex items-end gap-2">
                    <div className={`text-[24px] font-semibold ${index === 3 ? 'text-white' : 'text-[#0b1c30]'}`}>{item.value}</div>
                    <div className={`pb-1 text-[15px] ${index === 3 ? 'text-rose-500' : 'text-emerald-600'}`}>{item.trend}</div>
                  </div>
                  {index === 3 ? <div className="mt-4 inline-flex rounded-md bg-rose-700 px-2.5 py-1 text-[10px] font-bold uppercase text-white">HIGH PRIORITY</div> : null}
                </div>
              ))}
            </section>

            <section className="grid gap-6 lg:grid-cols-[1.7fr_0.8fr]">
              <div className="overflow-hidden rounded-2xl border border-[#c6c6cd] bg-white">
                <div className="flex items-center justify-between border-b border-[#c6c6cd] bg-[#eff4ff] px-6 py-4">
                  <div className="text-[16px] font-semibold text-[#0b1c30]">Global Monitored Assets</div>
                  <div className="flex items-center gap-4 text-[12px] text-[#45464d]">
                    <div className="flex items-center gap-2">
                      <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" /> Validated
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="h-2.5 w-2.5 rounded-full bg-rose-700" /> Anomaly
                    </div>
                  </div>
                </div>
                <div className="relative h-[420px] bg-[#f1f5f9]">
                  <img 
                    src={mapImage} 
                    alt="Global Intelligence Map" 
                    className="absolute inset-0 h-full w-full object-cover"
                    />
                  <div className="absolute bottom-4 left-4 max-w-[220px] rounded-2xl border border-[#c6c6cd] bg-white/90 p-4 shadow-lg backdrop-blur">
                    <div className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#45464d]">ACTIVE SATELLITE FEED</div>
                    <div className="mt-3 flex items-center gap-3">
                      <div className="h-3 w-3 rounded-full bg-emerald-500" />
                      <div>
                        <div className="text-[16px] font-semibold text-[#0b1c30]">EOS-7</div>
                        <div className="text-[15px] text-[#45464d]">Operational</div>
                      </div>
                    </div>
                    <div className="mt-3 h-1.5 w-full rounded-full bg-[#dce9ff]">
                      <div className="h-full w-[72%] rounded-full bg-slate-950" />
                    </div>
                  </div>
                  <div className="absolute right-10 top-20 flex h-5 w-5 items-center justify-center rounded-full bg-amber-400 shadow-lg">
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-600" />
                  </div>
                </div>
              </div>

              <div className="space-y-6">
                <div className="overflow-hidden rounded-2xl border border-[#c6c6cd] bg-white">
                  <div className="flex items-center justify-between border-b border-[#c6c6cd] bg-[#eff4ff] px-5 py-3">
                    <div className="text-[14px] font-semibold text-[#0b1c30]">Latest Intelligence Alerts</div>
                    <button className="text-[12px] font-semibold text-slate-950">View All</button>
                  </div>
                  <div className="space-y-3 p-4">
                    {alerts.map((alert) => (
                      <div key={alert.title} className="rounded-2xl border border-[#e5e7eb] bg-[#f8fafc] p-4">
                        <div className="text-[15px] font-semibold text-[#0b1c30]">{alert.title}</div>
                        <div className="mt-2 text-[12px] leading-5 text-[#45464d]">{alert.body}</div>
                        <div className="mt-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#45464d]">{alert.meta}</div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="overflow-hidden rounded-2xl border border-[#c6c6cd] bg-white">
                  <div className="border-b border-[#c6c6cd] bg-[#eff4ff] px-5 py-3">
                    <div className="text-[14px] font-semibold text-[#0b1c30]">Top Trusted Sources</div>
                  </div>
                  <div className="space-y-3 p-4">
                    {sources.map((item) => (
                      <div key={item.name} className="flex items-center justify-between rounded-xl bg-[#f8fafc] px-3 py-3">
                        <div className="flex items-center gap-3">
                          <div className="flex h-4 w-4 items-center justify-center rounded-full border border-slate-300 bg-white" />
                          <div className="text-[15px] font-medium text-[#0b1c30]">{item.name}</div>
                        </div>
                        <div className={`text-[12px] font-semibold ${item.score === '0.82' ? 'text-amber-500' : 'text-emerald-600'}`}>{item.score}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </section>

            <section className="grid gap-6 lg:grid-cols-[1.7fr_0.8fr]">
              <div className="rounded-2xl border border-[#c6c6cd] bg-white p-6">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="text-[16px] font-semibold text-[#0b1c30]">System Performance Trends</div>
                    <div className="mt-1 text-[15px] text-[#45464d]">Last 30 days of Trust and Confidence indices</div>
                  </div>
                  <div className="flex items-center gap-4 text-[12px] text-[#45464d]">
                    <div className="flex items-center gap-2">
                      <span className="h-2 w-3 rounded-full bg-slate-950" /> Trust Score
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="h-2 w-3 rounded-full bg-[#497cff]" /> Confidence
                    </div>
                  </div>
                </div>
                <div className="mt-6 rounded-xl border border-[#c6c6cd] bg-[#f8fafc] p-4">
                  <div className="relative h-64 rounded-lg border border-dashed border-[#c6c6cd] bg-[linear-gradient(90deg,rgba(198,198,205,0.25)_1px,transparent_1px),linear-gradient(rgba(198,198,205,0.25)_1px,transparent_1px)] bg-[size:110px_110px]">
                    <svg viewBox="0 0 700 260" className="absolute inset-0 h-full w-full">
                      <path d="M20 190C70 170 110 140 160 150C220 162 250 220 305 210C370 198 395 130 445 118C495 106 520 136 580 118C620 108 650 72 680 66" stroke="#0f172a" strokeWidth="3" fill="none" strokeLinecap="round" />
                      <path d="M20 220C70 180 108 176 160 182C220 190 244 164 300 154C360 142 392 182 455 176C515 170 550 144 610 120C644 108 664 92 680 88" stroke="#497cff" strokeWidth="3" fill="none" strokeLinecap="round" />
                      <circle cx="160" cy="150" r="4" fill="#0f172a" />
                      <circle cx="300" cy="154" r="4" fill="#497cff" />
                      <circle cx="445" cy="118" r="4" fill="#0f172a" />
                      <circle cx="610" cy="120" r="4" fill="#497cff" />
                    </svg>
                  </div>
                  <div className="mt-4 flex justify-between text-[10px] font-semibold uppercase tracking-[0.2em] text-[#45464d]">
                    <span>OCT 01</span>
                    <span>OCT 08</span>
                    <span>OCT 15</span>
                    <span>OCT 22</span>
                    <span>OCT 29</span>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-[#c6c6cd] bg-white p-6">
                <div className="pb-6 text-[16px] font-semibold text-[#0b1c30]">Reliability Distribution</div>
                <div className="space-y-6">
                  <div>
                    <div className="mb-2 flex items-center justify-between text-[15px] text-[#0b1c30]">
                      <span>Primary (High-Trust)</span>
                      <span className="font-semibold">64%</span>
                    </div>
                    <div className="h-2.5 rounded-full bg-[#e5eeff]">
                      <div className="h-full w-[64%] rounded-full bg-slate-950" />
                    </div>
                  </div>
                  <div>
                    <div className="mb-2 flex items-center justify-between text-[15px] text-[#0b1c30]">
                      <span>Secondary (Verified)</span>
                      <span className="font-semibold">28%</span>
                    </div>
                    <div className="h-2.5 rounded-full bg-[#e5eeff]">
                      <div className="h-full w-[28%] rounded-full bg-[#497cff]" />
                    </div>
                  </div>
                  <div>
                    <div className="mb-2 flex items-center justify-between text-[15px] text-[#0b1c30]">
                      <span>Experimental (Unverified)</span>
                      <span className="font-semibold">8%</span>
                    </div>
                    <div className="h-2.5 rounded-full bg-[#e5eeff]">
                      <div className="h-full w-[8%] rounded-full bg-rose-700" />
                    </div>
                  </div>
                </div>
              </div>
            </section>

            <section className="rounded-2xl border border-[#c6c6cd] bg-white p-6">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-slate-950 text-white">
                  <PulseIcon />
                </div>
                <div>
                  <div className="text-[16px] font-semibold text-[#0b1c30]">Intelligence Pipeline Architecture</div>
                  <div className="text-[15px] text-[#45464d]">Real-time AI orchestration status</div>
                </div>
              </div>
              <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
                {pipelineSteps.map((step, index) => (
                  <div key={step.title} className={`rounded-2xl border p-4 ${index === 2 ? 'border-black bg-white shadow-sm' : 'border-[#c6c6cd] bg-white'}`}> 
                    <div className="flex items-center justify-between gap-3">
                      <div className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#45464d]">{step.step}</div>
                      <div className={`h-2.5 w-2.5 rounded-full ${index === 2 ? 'bg-slate-950' : 'bg-slate-300'}`} />
                    </div>
                    <div className="mt-4 text-[16px] font-semibold text-[#0b1c30]">{step.title}</div>
                    <div className="mt-2 text-[11px] text-[#45464d]">{step.detail}</div>
                    <div className="mt-4 flex items-center gap-2">
                      <div className={`h-1.5 flex-1 rounded-full ${index === 2 ? 'bg-[#dce9ff]' : 'bg-[#e5eeff]'}`}>
                        <div className={`h-full rounded-full ${step.tone}`} style={{ width: index === 2 ? '65%' : '100%' }} />
                      </div>
                      <div className={`text-[10px] font-semibold uppercase ${index === 2 ? 'text-slate-900' : 'text-slate-600'}`}>{step.status}</div>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>
  );
}
