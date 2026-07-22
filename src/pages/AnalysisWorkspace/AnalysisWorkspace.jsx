import React from 'react';

function CheckIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-5 w-5">
      <path d="m5 12 4 4 10-10" />
    </svg>
  );
}

function AlertIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-5 w-5">
      <path d="M12 3 4 7v5c0 5 3.2 7.8 8 10 4.8-2.2 8-5 8-10V7l-8-4Z" />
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

function ShieldIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-5 w-5">
      <path d="M12 3 5 6v5c0 5 3.2 7.8 7 10 3.8-2.2 7-5 7-10V6l-7-3Z" />
    </svg>
  );
}

export default function AnalysisWorkspace() {

  const sources = [
    { name: 'Satellite Imagery', reliability: '94.2%', latency: '1.2s', time: '14:32:01 UTC', badge: 'ACTIVE', tone: 'bg-emerald-100 text-emerald-700', bar: 'w-[94%]', barColor: 'bg-slate-950' },
    { name: 'Weather API', reliability: '98.5%', latency: '0.4s', time: '14:31:55 UTC', badge: 'ACTIVE', tone: 'bg-emerald-100 text-emerald-700', bar: 'w-[98%]', barColor: 'bg-slate-950' },
    { name: 'Ground Sensors', reliability: '62.1%', latency: '4.8s', time: '14:32:00 UTC', badge: 'DEGRADED', tone: 'bg-orange-100 text-orange-700', bar: 'w-[62%]', barColor: 'bg-rose-700' },
    { name: 'GIS Database', reliability: '100%', latency: '0.1s', time: '14:00:00 UTC', badge: 'STABLE', tone: 'bg-emerald-100 text-emerald-700', bar: 'w-full', barColor: 'bg-slate-950' },
  ];

  const validatorChecks = [
    'Schema Validation',
    'Coordinate Validation',
    'Duplicate Detection',
    'Temporal Validation',
    'Physical Range Validation',
    'Cross Source Consistency',
  ];

  const evidenceTimeline = [
    ['14:20 UTC', 'EO-1 Satellite detects abnormal heat signature in Sector 7-G.'],
    ['14:25 UTC', 'Weather stations report sudden wind-shift towards population centers.'],
    ['14:31 UTC', 'Sensor Node-47 fails to trigger threshold alert (Flagged As Anomaly).'],
  ];

  const contributionBars = [
    { name: 'Satellite Imagery', value: '52%', width: 'w-[52%]', color: 'bg-slate-950' },
    { name: 'Weather API', value: '28%', width: 'w-[28%]', color: 'bg-[#497cff]' },
    { name: 'Ground Sensors', value: '15%', width: 'w-[15%]', color: 'bg-[#7c839b]' },
    { name: 'GIS Database', value: '5%', width: 'w-[5%]', color: 'bg-[#76777d]' },
  ];

  const uncertaintyPoints = [
    'Cloud cover at 12,000ft obscuring visual spectrum.',
    'Sensor latency spike in regional meshnet.',
  ];

  return (
    <>
            <div className="mx-auto max-w-7xl space-y-8 px-8 py-8">
            <section className="flex items-end justify-between gap-4 rounded-[24px] border border-[#c6c6cd] bg-white p-8 shadow-[0_1px_1px_rgba(0,0,0,0.05)]">
              <div>
                <h1 className="text-[24px] font-semibold tracking-[-0.24px] text-black">Intelligence Analysis Workspace</h1>
                <p className="mt-2 text-[16px] text-[#45464d]">Real-time AI-driven geospatial decision support story.</p>
              </div>
              <div className="flex gap-3">
                <button className="rounded-xl border border-[#c6c6cd] bg-white px-4 py-3 text-[12px] font-semibold uppercase tracking-[0.6px] text-[#0b1c30]">Export Story</button>
                <button className="flex items-center gap-2 rounded-xl bg-slate-950 px-4 py-3 text-[12px] font-semibold uppercase tracking-[0.6px] text-white">
                  <PulseIcon className="h-4 w-4" />
                  Live Monitor
                </button>
              </div>
            </section>

            <section className="space-y-4">
              <div className="flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.6px] text-[#45464d]">
                <span className="h-2 w-2 rounded-full bg-[#497cff]" /> 1. INCOMING DATA SOURCES
              </div>
              <div className="grid gap-4 lg:grid-cols-4">
                {sources.map((source) => (
                  <div key={source.name} className="rounded-[16px] border border-[#c6c6cd] bg-white p-5 shadow-[0_1px_1px_rgba(0,0,0,0.05)]">
                    <div className="flex items-start justify-between">
                      <div className="h-9 w-9 rounded-xl bg-slate-100" />
                      <div className={`rounded-full px-2.5 py-1 text-[10px] font-medium ${source.tone}`}>{source.badge}</div>
                    </div>
                    <div className="mt-4 text-[18px] font-semibold text-[#0b1c30]">{source.name}</div>
                    <div className="mt-4 space-y-3">
                      <div className="flex items-center justify-between text-[11px] text-[#45464d]">
                        <span>RELIABILITY</span>
                        <span className="text-[#0b1c30]">{source.reliability}</span>
                      </div>
                      <div className="h-1.5 rounded-full bg-[#e5eeff]">
                        <div className={`h-full rounded-full ${source.barColor} ${source.bar}`} />
                      </div>
                      <div className="flex items-center justify-between border-t border-[#c6c6cd] pt-2 text-[11px] text-[#45464d]">
                        <span>LATENCY: {source.latency}</span>
                        <span>{source.time}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section className="grid gap-6 xl:grid-cols-[1.1fr_1fr]">
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.6px] text-[#45464d]">
                  <span className="h-2 w-2 rounded-full bg-[#497cff]" /> 2. VALIDATOR AGENT
                </div>
                <div className="rounded-[16px] border border-[#c6c6cd] bg-white p-6 shadow-[0_1px_1px_rgba(0,0,0,0.05)]">
                  <p className="text-[16px] leading-6 text-[#45464d]">Data integrity checks performed on unified stream ingest.</p>
                  <div className="mt-5 space-y-3">
                    {validatorChecks.map((check, index) => (
                      <div key={check} className={`flex items-center justify-between rounded-xl px-4 py-3 ${index === 5 ? 'border-2 border-amber-200 bg-[#fff8e8]' : 'bg-[#eff4ff]'}`}>
                        <div className="flex items-center gap-3">
                          <div className={`flex h-5 w-5 items-center justify-center rounded-full ${index === 5 ? 'bg-amber-100 text-amber-700' : 'bg-white text-emerald-600'}`}><CheckIcon /></div>
                          <span className="text-[16px] text-[#0b1c30]">{check}</span>
                        </div>
                        <span className={`text-[10px] font-semibold uppercase ${index === 4 || index === 5 ? 'text-amber-600' : 'text-emerald-600'}`}>{index === 4 || index === 5 ? 'ANOMALY' : 'PASS'}</span>
                      </div>
                    ))}
                  </div>
                  <div className="mt-5 rounded-xl border border-[#c6c6cd] bg-[#f8fafc] p-4 text-[11px] italic text-[#45464d]">
                    * Validator flagged sensor drift in Node-47 against GIS topography.
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.6px] text-[#45464d]">
                  <span className="h-2 w-2 rounded-full bg-[#497cff]" /> 3. TRUST SCORING ENGINE
                </div>
                <div className="rounded-[16px] border border-[#c6c6cd] bg-white p-6 shadow-[0_1px_1px_rgba(0,0,0,0.05)]">
                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="rounded-2xl border border-[#e5e7eb] bg-[#f8fafc] p-5">
                      <div className="text-center text-[18px] font-semibold text-[#0b1c30]">Trust Score</div>
                      <div className="mx-auto mt-4 flex h-28 w-28 items-center justify-center rounded-full border-[10px] border-slate-950 border-t-transparent" />
                      <div className="mt-4 text-center text-[24px] font-semibold text-[#0b1c30]">88</div>
                      <div className="text-center text-[10px] uppercase text-[#45464d]">Score</div>
                    </div>
                    <div className="rounded-2xl border border-[#e5e7eb] bg-[#f8fafc] p-5">
                      <div className="text-center text-[18px] font-semibold text-[#0b1c30]">Confidence Score</div>
                      <div className="mx-auto mt-4 flex h-28 w-28 items-center justify-center rounded-full border-[10px] border-[#2563eb] border-b-transparent" />
                      <div className="mt-4 text-center text-[24px] font-semibold text-[#2563eb]">75%</div>
                      <div className="text-center text-[10px] uppercase text-[#45464d]">Confidence</div>
                    </div>
                  </div>
                  <div className="mt-6 grid gap-3 md:grid-cols-2">
                    <div className="rounded-2xl border border-[#e5e7eb] bg-[#fef2f2] p-4">
                      <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#ba1a1a]">
                        <AlertIcon /> Risk Level
                      </div>
                      <div className="mt-3 text-[24px] font-semibold text-[#ba1a1a]">MODERATE</div>
                      <div className="mt-2 text-[11px] leading-5 text-[#45464d]">Secondary validation required for Ground Sensors.</div>
                    </div>
                    <div className="rounded-2xl border border-[#fde68a] bg-[#fff7ed] p-4">
                      <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#9a3412]">
                        <ShieldIcon /> Conflict Detection
                      </div>
                      <div className="mt-3 text-[11px] leading-5 text-[#9a3412]">Sensor Node-47 reports “Dry” while Satellite shows “Surface Liquid”.</div>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            <section className="space-y-4">
              <div className="flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.6px] text-[#45464d]">
                <span className="h-2 w-2 rounded-full bg-[#497cff]" /> 4. REASONING AGENT
              </div>
              <div className="rounded-[16px] border border-[#c6c6cd] bg-white p-6 shadow-[0_1px_1px_rgba(0,0,0,0.05)]">
                 <div className="grid lg:grid-cols-[1fr_300px] gap-6">
  {/* LEFT COLUMN: Header, Quote, and Badges */}
  <div className="flex flex-col">
    <div className="flex items-center gap-4">
      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-slate-950 text-white">
        <PulseIcon />
      </div>
      <div>
        <div className="text-[24px] font-semibold text-[#0b1c30]">Strategic Recommendation</div>
        <div className="text-[14px] text-[#45464d]">Action-orientated directive based on multi-modal synthesis.</div>
      </div>
    </div>

    <div className="mt-6 rounded-2xl border-l-4 border-black bg-[#eff4ff] p-6 text-[16px] leading-8 text-[#0b1c30]">
      “Execute drone reconnaissance in Sector 7-G to resolve the conflict between Ground Sensor Node-47 and EO-1 Satellite imagery. Delay physical ground deployment until sensor drift is verified.”
    </div>

    <div className="mt-6 flex flex-wrap gap-4">
      <div className="rounded-lg border border-[#c6c6cd] bg-white p-3">
        <div className="text-[10px] uppercase text-[#45464d]">Confidence Level</div>
        <div className="mt-1 text-[16px] font-semibold text-[#2563eb]">OPTIMAL</div>
      </div>
      <div className="rounded-lg border border-[#c6c6cd] bg-white p-3">
        <div className="text-[10px] uppercase text-[#45464d]">Priority</div>
        <div className="mt-1 text-[16px] font-semibold text-[#ba1a1a]">CRITICAL</div>
      </div>
      <div className="rounded-lg border border-[#c6c6cd] bg-white p-3">
        <div className="text-[10px] uppercase text-[#45464d]">Status</div>
        <div className="mt-1 text-[16px] font-semibold text-[#0b1c30]">PENDING</div>
      </div>
    </div>
  </div>

  {/* RIGHT COLUMN: Orange Alert Box */}
  <div className="flex h-full flex-col items-center justify-center rounded-xl border border-orange-200 bg-orange-50 p-6 text-center">
    <div className="mb-3 text-[#ea580c]">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-8 w-8">
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M22 21l-3-3" />
        <circle cx="16.5" cy="15.5" r="2.5" />
      </svg>
    </div>
    
    <div className="mb-2 text-[13px] font-bold uppercase tracking-wider text-[#9a3412]">
      Needs Human Review
    </div>
    
    <p className="mb-5 text-[12px] text-[#c2410c]">
      AI detected fundamental contradiction in low-latency feeds.
    </p>
    
    <button className="w-full rounded-lg bg-[#ea580c] px-4 py-2.5 text-[13px] font-bold text-white shadow-sm transition-colors hover:bg-[#c2410c]">
      AUTHORIZE ACTION
    </button>
  </div>
</div> 
              </div>
            </section>

            <section className="space-y-4">
              <div className="flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.6px] text-[#45464d]">
                <span className="h-2 w-2 rounded-full bg-[#497cff]" /> 5. EXPLAINABILITY PANEL
              </div>
              <div className="grid gap-6 xl:grid-cols-[1.25fr_1fr_0.8fr]">
                <div className="rounded-[16px] border border-[#c6c6cd] bg-white p-6 shadow-[0_1px_1px_rgba(0,0,0,0.05)]">
                  <div className="border-b border-[#c6c6cd] pb-3 text-[18px] font-semibold text-[#0b1c30]">Evidence Timeline</div>
                  <div className="mt-6 space-y-6">
                    {evidenceTimeline.map((item, idx) => (
                      <div key={item[0]} className="flex gap-4">
                        <div className={`mt-1 h-3 w-3 shrink-0 rounded-full ${idx === 2 ? 'bg-[#d3e4fe]' : 'bg-slate-950'}`} />
                        <div>
                          <div className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#45464d]">{item[0]}</div>
                          <div className="mt-1 text-[16px] leading-6 text-[#0b1c30]">{item[1]}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="rounded-[16px] border border-[#c6c6cd] bg-white p-6 shadow-[0_1px_1px_rgba(0,0,0,0.05)]">
                  <div className="border-b border-[#c6c6cd] pb-3 text-[18px] font-semibold text-[#0b1c30]">Evidence Contribution</div>
                  <div className="mt-6 space-y-4">
                    {contributionBars.map((item) => (
                      <div key={item.name}>
                        <div className="mb-2 flex items-center justify-between text-[11px] text-[#0b1c30]">
                          <span>{item.name}</span>
                          <span>{item.value}</span>
                        </div>
                        <div className="h-3 rounded-full bg-[#e5eeff]">
                          <div className={`h-full rounded-full ${item.color} ${item.width}`} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="rounded-[16px] border border-[#c6c6cd] bg-white p-6 shadow-[0_1px_1px_rgba(0,0,0,0.05)]">
                    <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#45464d]">
                      <AlertIcon /> Uncertainty Factors
                    </div>
                    <div className="mt-4 space-y-3">
                      {uncertaintyPoints.map((point, idx) => (
                        <div key={point} className="flex gap-3">
                          <div className={`mt-2 h-2.5 w-2.5 shrink-0 rounded-full ${idx === 0 ? 'bg-rose-700' : 'bg-amber-500'}`} />
                          <div className="text-[14px] leading-5 text-[#0b1c30]">{point}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="rounded-[16px] bg-slate-950 p-6 text-white shadow-[0_1px_1px_rgba(0,0,0,0.05)]">
                    <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-white/70">
                      <ShieldIcon /> Mitigation Strategy
                    </div>
                    <div className="mt-4 space-y-3">
                      <div className="flex items-center gap-3">
                        <div className="h-4 w-4 rounded-full bg-white/80" />
                        <span className="text-[12px] font-semibold uppercase tracking-[0.2em]">Manual Drone Sweep</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="h-4 w-4 rounded-full bg-white/80" />
                        <span className="text-[12px] font-semibold uppercase tracking-[0.2em]">Recalibrate Node-47</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          </div>

          <footer className="border-t border-[#c6c6cd] bg-[#d3e4fe] px-6 py-3 text-[10px] text-[#45464d]">
            <div className="mx-auto flex max-w-7xl items-center justify-between">
              <div className="flex items-center gap-4">
                <span className="flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-emerald-500" /> SYSTEM STATUS: OPTIMAL</span>
                <span className="flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-slate-950" /> ENGINE: V4.8.2 GENESIS</span>
              </div>
              <div>© 2024 SENTIN-AI CORP. CONFIDENTIAL PROPERTY.</div>
            </div>
          </footer>
    </>
  );
}
