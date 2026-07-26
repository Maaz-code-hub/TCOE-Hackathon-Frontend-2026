import React, { useState, useEffect, useMemo } from 'react';
import { generatePDF as exportPdf } from '../../utils/exportPdf';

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

function SpinnerIcon({ className = 'h-4 w-4 animate-spin text-current' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none">
      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
    </svg>
  );
}

function SatelliteIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-5 w-5 text-slate-800">
      <path d="M13 2 3 12h7v10l10-10h-7V2Z" />
    </svg>
  );
}

function WeatherIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-5 w-5 text-slate-800">
      <path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z" />
    </svg>
  );
}

function SensorIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-5 w-5 text-slate-800">
      <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
    </svg>
  );
}

function GisIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-5 w-5 text-slate-800">
      <path d="M2 17 12 22 22 17 12 12 2 17Z" />
      <path d="m2 12 10 5 10-5" />
      <path d="m2 7 10 5 10-5L12 2 2 7Z" />
    </svg>
  );
}

const getSourceIcon = (name) => {
  if (name.includes('Satellite')) return <SatelliteIcon />;
  if (name.includes('Weather')) return <WeatherIcon />;
  if (name.includes('Sensor')) return <SensorIcon />;
  return <GisIcon />;
};

const INITIAL_SOURCES = [
  { name: 'Satellite Imagery', reliability: '94.2%', latency: '1.2s', time: '20:02:01 IST', badge: 'ACTIVE', tone: 'bg-emerald-100 text-emerald-700', bar: 'w-[94%]', barColor: 'bg-slate-950', details: 'EO-1 Sentinel-2 orbital pass over Sector 7-G. High resolution multispectral imagery.' },
  { name: 'Weather API', reliability: '98.5%', latency: '0.4s', time: '20:01:55 IST', badge: 'ACTIVE', tone: 'bg-emerald-100 text-emerald-700', bar: 'w-[98%]', barColor: 'bg-slate-950', details: 'Global NOAA weather feed. Atmospheric pressure, surface temperature, and wind vectors.' },
  { name: 'Ground Sensors', reliability: '62.1%', latency: '4.8s', time: '20:02:00 IST', badge: 'DEGRADED', tone: 'bg-orange-100 text-orange-700', bar: 'w-[62%]', barColor: 'bg-rose-700', details: 'Meshnet sensor node-47 reporting signal attenuation against GIS topographic baseline.' },
  { name: 'GIS Database', reliability: '100%', latency: '0.1s', time: '19:30:00 IST', badge: 'STABLE', tone: 'bg-emerald-100 text-emerald-700', bar: 'w-full', barColor: 'bg-slate-950', details: 'National Land Cover Cadastral database. Verified topographical baseline.' },
];

function RadialGauge({ value, color = '#0f172a', label = 'Score', size = 112 }) {
  const radius = 40;
  const circumference = 2 * Math.PI * radius;
  const safePercent = Math.max(0, Math.min(100, value));
  const strokeDash = (circumference * safePercent) / 100;

  return (
    <div className="relative flex items-center justify-center" style={{ width: size, height: size }}>
      <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
        <circle cx="50" cy="50" r={radius} stroke="#e5eeff" strokeWidth="9" fill="none" />
        <circle
          cx="50"
          cy="50"
          r={radius}
          stroke={color}
          strokeWidth="9"
          fill="none"
          strokeDasharray={`${strokeDash} ${circumference - strokeDash}`}
          strokeLinecap="round"
          className="transition-all duration-700 ease-out"
        />
      </svg>
      <div className="absolute flex flex-col items-center justify-center text-center">
        <span className="text-[22px] font-bold text-[#0b1c30]">{safePercent}{label === 'Confidence' ? '%' : ''}</span>
        <span className="text-[9px] font-semibold uppercase tracking-wider text-[#45464d]">{label}</span>
      </div>
    </div>
  );
}

const INITIAL_VALIDATOR_CHECKS = [
  { id: 1, name: 'Schema Validation', status: 'PASS', details: 'All stream schemas conform to JSON Schema Draft-07 specs.' },
  { id: 2, name: 'Coordinate Validation', status: 'PASS', details: 'Geospatial coordinates verified against EPSG:4326 projection.' },
  { id: 3, name: 'Duplicate Detection', status: 'PASS', details: 'Zero duplicate telemetry frames in 60-second window.' },
  { id: 4, name: 'Temporal Validation', status: 'PASS', details: 'Timestamps in sync within 50ms tolerance threshold.' },
  { id: 5, name: 'Physical Range Validation', status: 'ANOMALY', details: 'Node-47 humidity & thermal readings exceed expected 2-sigma variance.' },
  { id: 6, name: 'Cross Source Consistency', status: 'ANOMALY', details: 'Sensor Node-47 reports "Dry" while EO-1 Satellite shows "Surface Liquid" in Sector 7-G.' },
];

export default function AnalysisWorkspace() {
  const [sources, setSources] = useState(INITIAL_SOURCES);
  const [isExporting, setIsExporting] = useState(false);
  const [exportError, setExportError] = useState(null);
  const [isLive, setIsLive] = useState(true);
  const [sourceFilter, setSourceFilter] = useState('All');
  const [selectedSource, setSelectedSource] = useState(null);

  // Section 3: Validator Agent States
  const [validatorChecks, setValidatorChecks] = useState(INITIAL_VALIDATOR_CHECKS);
  const [isValidating, setIsValidating] = useState(false);
  const [selectedCheck, setSelectedCheck] = useState(null);

  // Live Monitor Polling Effect
  useEffect(() => {
    if (!isLive) return;

    const interval = setInterval(() => {
      setSources((prevSources) =>
        prevSources.map((source) => {
          const now = new Date();
          const timeStr = `${now.toLocaleTimeString('en-IN', { timeZone: 'Asia/Kolkata', hour12: false })} IST`;
          let latency = source.latency;
          if (source.badge === 'DEGRADED') {
            latency = `${(Math.random() * 1.5 + 4.0).toFixed(1)}s`;
          } else {
            latency = `${(Math.random() * 0.4 + 0.2).toFixed(1)}s`;
          }
          return { ...source, time: timeStr, latency };
        })
      );
    }, 3000);

    return () => clearInterval(interval);
  }, [isLive]);

  const filteredSources = useMemo(() => {
    if (sourceFilter === 'All') return sources;
    return sources.filter((s) => s.badge.toUpperCase() === sourceFilter.toUpperCase());
  }, [sources, sourceFilter]);

  const handleExportStory = async () => {
    setExportError(null);
    setIsExporting(true);
    try {
      await exportPdf('analysis-workspace-main', 'SentinAI_Analysis_Story.pdf');
    } catch (err) {
      setExportError(err?.message || 'Failed to export Analysis Story PDF.');
    } finally {
      setIsExporting(false);
    }
  };

  const handleRevalidate = () => {
    setIsValidating(true);
    setTimeout(() => {
      setValidatorChecks((prev) =>
        prev.map((c) => (c.id === 5 ? { ...c, details: 'Physical range validated. Recalibration active.' } : c))
      );
      setIsValidating(false);
    }, 1500);
  };

  // Section 5 & 6 States
  const [authStatus, setAuthStatus] = useState('PENDING'); // 'PENDING', 'AUTHORIZING', 'AUTHORIZED'
  const [timeline, setTimeline] = useState([
    ['19:50 IST', 'EO-1 Satellite detects abnormal heat signature in Sector 7-G.'],
    ['19:55 IST', 'Weather stations report sudden wind-shift towards population centers.'],
    ['20:01 IST', 'Sensor Node-47 fails to trigger threshold alert (Flagged As Anomaly).'],
  ]);
  const [droneState, setDroneState] = useState('IDLE');
  const [recalibrateState, setRecalibrateState] = useState('IDLE');
  const [toast, setToast] = useState(null);

  // Toast Auto-Dismiss
  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 4000);
    return () => clearTimeout(timer);
  }, [toast]);

  const handleAuthorizeAction = () => {
    if (authStatus !== 'PENDING') return;
    setAuthStatus('AUTHORIZING');
    setTimeout(() => {
      setAuthStatus('AUTHORIZED');
      const now = new Date();
      const timeStr = `${now.toLocaleTimeString('en-IN', { timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit', hour12: false })} IST`;
      setTimeline((prev) => [
        [timeStr, 'Action Authorized: Reconnaissance drone dispatched to Sector 7-G. Ground deployment delayed.'],
        ...prev,
      ]);
      setToast({
        type: 'success',
        message: 'Action Authorized! Reconnaissance drone dispatched to Sector 7-G.',
      });
    }, 1200);
  };

  const handleDroneSweep = () => {
    if (droneState !== 'IDLE') return;
    setDroneState('RUNNING');
    setTimeout(() => {
      setDroneState('COMPLETED');
      const now = new Date();
      const timeStr = `${now.toLocaleTimeString('en-IN', { timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit', hour12: false })} IST`;
      setTimeline((prev) => [
        [timeStr, 'Manual Drone Sweep executed in Sector 7-G. High-resolution optical pass completed.'],
        ...prev,
      ]);
      setToast({
        type: 'info',
        message: 'Manual drone sweep completed. High-resolution imagery synced.',
      });
    }, 1500);
  };

  const handleRecalibrateNode = () => {
    if (recalibrateState !== 'IDLE') return;
    setRecalibrateState('RUNNING');
    setTimeout(() => {
      setRecalibrateState('COMPLETED');
      const now = new Date();
      const timeStr = `${now.toLocaleTimeString('en-IN', { timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit', hour12: false })} IST`;
      setTimeline((prev) => [
        [timeStr, 'Node-47 recalibrated against GIS topography baseline. Anomaly status cleared.'],
        ...prev,
      ]);
      setToast({
        type: 'info',
        message: 'Ground Sensor Node-47 successfully recalibrated.',
      });
    }, 1500);
  };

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
      {/* Global Dismissible Toast Alert */}
      {toast && (
        <div className="fixed top-6 right-6 z-50 flex items-center gap-3 rounded-xl border border-slate-900 bg-slate-950 px-5 py-3 text-sm text-white shadow-2xl animate-in slide-in-from-top-5">
          <span className="text-emerald-400 font-bold">✓</span>
          <span className="font-medium">{toast.message}</span>
          <button
            type="button"
            onClick={() => setToast(null)}
            className="ml-3 rounded p-1 text-slate-400 hover:text-white"
          >
            ✕
          </button>
        </div>
      )}

      <div id="analysis-workspace-main" className="mx-auto max-w-7xl space-y-8 px-8 py-8">
        {/* Export Failure Feedback Banner */}
        {exportError && (
          <div className="flex items-center justify-between rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800 shadow-sm" role="alert">
            <div className="flex items-center gap-2">
              <span className="font-semibold">Export Error:</span>
              <span>{exportError}</span>
            </div>
            <button
              type="button"
              onClick={() => setExportError(null)}
              className="rounded p-1 text-rose-600 hover:bg-rose-100 focus-visible:outline-none"
            >
              ✕
            </button>
          </div>
        )}

        <section className="flex flex-wrap items-end justify-between gap-4 rounded-[24px] border border-[#c6c6cd] bg-white p-8 shadow-[0_1px_1px_rgba(0,0,0,0.05)]">
          <div>
            <h1 className="text-[24px] font-semibold tracking-[-0.24px] text-black">Intelligence Analysis Workspace</h1>
            <p className="mt-2 text-[16px] text-[#45464d]">Real-time AI-driven geospatial decision support story.</p>
          </div>
          <div className="flex items-center gap-3">
            <button
              type="button"
              disabled={isExporting}
              onClick={handleExportStory}
              className="flex items-center gap-2 rounded-xl border border-[#c6c6cd] bg-white px-4 py-3 text-[12px] font-semibold uppercase tracking-[0.6px] text-[#0b1c30] transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-950"
            >
              {isExporting ? (
                <>
                  <SpinnerIcon className="h-4 w-4 animate-spin text-slate-800" />
                  <span>Exporting...</span>
                </>
              ) : (
                <span>Export Story</span>
              )}
            </button>
            <button
              type="button"
              onClick={() => setIsLive((prev) => !prev)}
              className={`flex items-center gap-2 rounded-xl px-4 py-3 text-[12px] font-semibold uppercase tracking-[0.6px] text-white transition-all shadow-sm ${isLive ? 'bg-slate-950 hover:bg-slate-800' : 'bg-slate-600 hover:bg-slate-700'
                }`}
            >
              <span className={`h-2.5 w-2.5 rounded-full ${isLive ? 'animate-pulse bg-emerald-400' : 'bg-slate-400'}`} />
              <PulseIcon className="h-4 w-4" />
              <span>{isLive ? 'Live Monitor Active' : 'Live Monitor Paused'}</span>
            </button>
          </div>
        </section>

        <section className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.6px] text-[#45464d]">
              <span className="h-2 w-2 rounded-full bg-[#497cff]" /> 1. INCOMING DATA SOURCES
            </div>
            {/* Status Filter Tabs */}
            <div className="flex items-center gap-1.5 rounded-xl border border-[#c6c6cd] bg-white p-1 shadow-sm">
              {['All', 'Active', 'Degraded', 'Stable'].map((filterOption) => (
                <button
                  key={filterOption}
                  type="button"
                  onClick={() => setSourceFilter(filterOption)}
                  className={`rounded-lg px-3 py-1 text-[12px] font-semibold transition-colors ${sourceFilter === filterOption
                      ? 'bg-slate-950 text-white'
                      : 'text-[#45464d] hover:bg-slate-100 hover:text-[#0b1c30]'
                    }`}
                >
                  {filterOption}
                </button>
              ))}
            </div>
          </div>

          <div className="grid gap-4 lg:grid-cols-4">
            {filteredSources.map((source) => {
              const isSelected = selectedSource?.name === source.name;
              return (
                <div
                  key={source.name}
                  onClick={() => setSelectedSource(source)}
                  className={`group cursor-pointer rounded-[16px] border bg-white p-5 shadow-[0_1px_1px_rgba(0,0,0,0.05)] transition-all hover:border-slate-950 hover:shadow-md ${isSelected ? 'border-slate-950 ring-2 ring-slate-950' : 'border-[#c6c6cd]'
                    }`}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-100 group-hover:bg-slate-200 transition-colors">
                      {getSourceIcon(source.name)}
                    </div>
                    <div className={`rounded-full px-2.5 py-1 text-[10px] font-semibold ${source.tone}`}>{source.badge}</div>
                  </div>
                  <div className="mt-4 text-[18px] font-semibold text-[#0b1c30]">{source.name}</div>
                  <div className="mt-4 space-y-3">
                    <div className="flex items-center justify-between text-[11px] text-[#45464d]">
                      <span>RELIABILITY</span>
                      <span className="font-semibold text-[#0b1c30]">{source.reliability}</span>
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
              );
            })}
          </div>
        </section>

        {/* Telemetry Details Modal Drawer */}
        {selectedSource && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/40 backdrop-blur-sm p-4 animate-in fade-in-50">
            <div className="w-full max-w-lg rounded-2xl border border-[#c6c6cd] bg-white p-6 shadow-2xl animate-in zoom-in-95">
              <div className="flex items-start justify-between border-b border-[#c6c6cd] pb-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100">
                    {getSourceIcon(selectedSource.name)}
                  </div>
                  <div>
                    <h3 className="text-[18px] font-bold text-[#0b1c30]">{selectedSource.name}</h3>
                    <p className="text-[12px] text-[#45464d]">Data Stream Telemetry</p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedSource(null)}
                  className="rounded-lg p-1 text-slate-500 hover:bg-slate-100 hover:text-slate-900"
                >
                  ✕
                </button>
              </div>

              <div className="mt-4 space-y-4 text-[13px]">
                <div className="rounded-xl bg-slate-50 p-4 border border-slate-200">
                  <span className="font-semibold text-[#0b1c30]">Description: </span>
                  <span className="text-[#45464d]">{selectedSource.details}</span>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-xl border border-slate-200 p-3">
                    <div className="text-[10px] uppercase text-[#45464d]">Status Badge</div>
                    <div className="mt-1 font-semibold text-[#0b1c30]">{selectedSource.badge}</div>
                  </div>
                  <div className="rounded-xl border border-slate-200 p-3">
                    <div className="text-[10px] uppercase text-[#45464d]">Reliability Index</div>
                    <div className="mt-1 font-semibold text-[#0b1c30]">{selectedSource.reliability}</div>
                  </div>
                  <div className="rounded-xl border border-slate-200 p-3">
                    <div className="text-[10px] uppercase text-[#45464d]">Stream Latency</div>
                    <div className="mt-1 font-semibold text-[#0b1c30]">{selectedSource.latency}</div>
                  </div>
                  <div className="rounded-xl border border-slate-200 p-3">
                    <div className="text-[10px] uppercase text-[#45464d]">Last Sync</div>
                    <div className="mt-1 font-semibold text-[#0b1c30]">{selectedSource.time}</div>
                  </div>
                </div>
              </div>

              <div className="mt-6 flex justify-end">
                <button
                  type="button"
                  onClick={() => setSelectedSource(null)}
                  className="rounded-xl bg-slate-950 px-5 py-2 text-[12px] font-semibold text-white hover:bg-slate-800"
                >
                  Close Inspection
                </button>
              </div>
            </div>
          </div>
        )}

        <section className="grid gap-6 xl:grid-cols-[1.1fr_1fr]">
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.6px] text-[#45464d]">
                <span className="h-2 w-2 rounded-full bg-[#497cff]" /> 2. VALIDATOR AGENT
              </div>
              <button
                type="button"
                disabled={isValidating}
                onClick={handleRevalidate}
                className="flex items-center gap-2 rounded-xl border border-[#c6c6cd] bg-white px-3.5 py-1.5 text-[12px] font-semibold text-[#0b1c30] shadow-sm hover:bg-slate-50 disabled:opacity-60 transition-colors"
              >
                {isValidating ? (
                  <>
                    <SpinnerIcon className="h-4 w-4 animate-spin text-slate-800" />
                    <span>Validating Stream...</span>
                  </>
                ) : (
                  <>
                    <PulseIcon className="h-4 w-4 text-emerald-600" />
                    <span>Re-run Data Validation</span>
                  </>
                )}
              </button>
            </div>

            <div className="rounded-[16px] border border-[#c6c6cd] bg-white p-6 shadow-[0_1px_1px_rgba(0,0,0,0.05)]">
              <p className="text-[16px] leading-6 text-[#45464d]">Data integrity checks performed on unified stream ingest.</p>
              <div className="mt-5 space-y-3">
                {validatorChecks.map((check) => {
                  const isAnomaly = check.status === 'ANOMALY';
                  const isExpanded = selectedCheck?.id === check.id;
                  return (
                    <div key={check.id} className="space-y-2">
                      <div
                        onClick={() => setSelectedCheck(isExpanded ? null : check)}
                        className={`flex cursor-pointer items-center justify-between rounded-xl px-4 py-3 transition-all ${isAnomaly
                            ? 'border-2 border-amber-200 bg-[#fff8e8] hover:border-amber-300'
                            : 'bg-[#eff4ff] hover:bg-[#e4eeff]'
                          }`}
                      >
                        <div className="flex items-center gap-3">
                          <div className={`flex h-5 w-5 items-center justify-center rounded-full ${isAnomaly ? 'bg-amber-100 text-amber-700' : 'bg-white text-emerald-600'}`}>
                            {isAnomaly ? '⚠️' : <CheckIcon />}
                          </div>
                          <span className="text-[16px] font-medium text-[#0b1c30]">{check.name}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className={`text-[10px] font-bold uppercase tracking-wider ${isAnomaly ? 'text-amber-700' : 'text-emerald-700'}`}>
                            {check.status}
                          </span>
                          <span className="text-[12px] text-slate-400">{isExpanded ? '▲' : '▼'}</span>
                        </div>
                      </div>
                      {isExpanded && (
                        <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-[13px] text-[#45464d] animate-in fade-in-50">
                          <p><span className="font-semibold text-[#0b1c30]">Diagnostic Note: </span>{check.details}</p>
                        </div>
                      )}
                    </div>
                  );
                })}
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
                <div className="flex flex-col items-center justify-center rounded-2xl border border-[#e5e7eb] bg-[#f8fafc] p-5">
                  <div className="text-center text-[18px] font-semibold text-[#0b1c30] mb-2">Trust Score</div>
                  <RadialGauge value={88} color="#0f172a" label="Trust" size={116} />
                </div>
                <div className="flex flex-col items-center justify-center rounded-2xl border border-[#e5e7eb] bg-[#f8fafc] p-5">
                  <div className="text-center text-[18px] font-semibold text-[#0b1c30] mb-2">Confidence Score</div>
                  <RadialGauge value={75} color="#2563eb" label="Confidence" size={116} />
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
                <div className="flex flex-col justify-between rounded-2xl border border-[#fde68a] bg-[#fff7ed] p-4">
                  <div>
                    <div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#9a3412]">
                      <ShieldIcon /> Conflict Detection
                    </div>
                    <div className="mt-2 text-[11px] leading-5 text-[#9a3412]">Sensor Node-47 reports “Dry” while Satellite shows “Surface Liquid”.</div>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      const timelineEl = document.getElementById('evidence-timeline-section');
                      if (timelineEl) {
                        timelineEl.scrollIntoView({ behavior: 'smooth' });
                      }
                    }}
                    className="mt-3 inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#fde68a] bg-white px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-[#9a3412] shadow-sm hover:bg-[#fff7ed] transition-colors"
                  >
                    <span>Inspect Conflict</span>
                    <span>→</span>
                  </button>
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
                    <div className="mt-1 text-[16px] font-semibold">
                      {authStatus === 'AUTHORIZED' ? (
                        <span className="inline-flex items-center gap-1 rounded-md bg-emerald-100 px-2 py-0.5 text-xs font-bold text-emerald-800">
                          ✓ AUTHORIZED
                        </span>
                      ) : authStatus === 'AUTHORIZING' ? (
                        <span className="inline-flex items-center gap-1 rounded-md bg-amber-100 px-2 py-0.5 text-xs font-bold text-amber-800">
                          <SpinnerIcon className="h-3 w-3 animate-spin text-amber-800" /> AUTHORIZING...
                        </span>
                      ) : (
                        <span className="text-[#0b1c30]">PENDING</span>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* RIGHT COLUMN: Action Authorization Card */}
              {authStatus === 'AUTHORIZED' ? (
                <div className="flex h-full flex-col items-center justify-center rounded-xl border border-emerald-200 bg-emerald-50 p-6 text-center animate-in zoom-in-95">
                  <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100 text-emerald-600 font-bold text-xl">
                    ✓
                  </div>
                  <div className="mb-2 text-[14px] font-bold uppercase tracking-wider text-emerald-900">
                    Action Authorized
                  </div>
                  <p className="text-[12px] text-emerald-700">
                    Reconnaissance drone dispatched to Sector 7-G. High-resolution imagery pending.
                  </p>
                </div>
              ) : (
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

                  <button
                    type="button"
                    disabled={authStatus === 'AUTHORIZING'}
                    onClick={handleAuthorizeAction}
                    className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#ea580c] px-4 py-2.5 text-[13px] font-bold text-white shadow-sm transition-colors hover:bg-[#c2410c] disabled:opacity-60"
                  >
                    {authStatus === 'AUTHORIZING' ? (
                      <>
                        <SpinnerIcon className="h-4 w-4 animate-spin text-white" />
                        <span>AUTHORIZING...</span>
                      </>
                    ) : (
                      <span>AUTHORIZE ACTION</span>
                    )}
                  </button>
                </div>
              )}
            </div>
          </div>
        </section>

        <section id="evidence-timeline-section" className="space-y-4 scroll-mt-6">
          <div className="flex items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.6px] text-[#45464d]">
            <span className="h-2 w-2 rounded-full bg-[#497cff]" /> 5. EXPLAINABILITY PANEL
          </div>
          <div className="grid gap-6 xl:grid-cols-[1.25fr_1fr_0.8fr]">
            <div className="rounded-[16px] border border-[#c6c6cd] bg-white p-6 shadow-[0_1px_1px_rgba(0,0,0,0.05)]">
              <div className="border-b border-[#c6c6cd] pb-3 text-[18px] font-semibold text-[#0b1c30]">Evidence Timeline</div>
              <div className="mt-6 space-y-6">
                {timeline.map((item, idx) => (
                  <div key={`${item[0]}-${idx}`} className="flex gap-4 animate-in fade-in-50">
                    <div className={`mt-1 h-3 w-3 shrink-0 rounded-full ${idx === 0 ? 'bg-emerald-500 ring-4 ring-emerald-100' : idx === 3 ? 'bg-[#d3e4fe]' : 'bg-slate-950'}`} />
                    <div>
                      <div className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#45464d]">{item[0]}</div>
                      <div className="mt-1 text-[15px] leading-6 text-[#0b1c30]">{item[1]}</div>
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
                  <button
                    type="button"
                    disabled={droneState !== 'IDLE'}
                    onClick={handleDroneSweep}
                    className={`flex w-full items-center justify-between gap-3 rounded-xl border border-white/20 p-3 text-left transition-colors ${droneState === 'COMPLETED' ? 'bg-emerald-950/80 border-emerald-500' : 'bg-white/10 hover:bg-white/20'
                      }`}
                  >
                    <div className="flex items-center gap-3">
                      {droneState === 'RUNNING' ? (
                        <SpinnerIcon className="h-4 w-4 animate-spin text-amber-400" />
                      ) : droneState === 'COMPLETED' ? (
                        <span className="text-emerald-400">✓</span>
                      ) : (
                        <div className="h-2 w-2 rounded-full bg-white/80" />
                      )}
                      <span className="text-[12px] font-semibold uppercase tracking-[0.15em]">
                        {droneState === 'RUNNING' ? 'Executing Sweep...' : droneState === 'COMPLETED' ? 'Drone Sweep Complete' : 'Manual Drone Sweep'}
                      </span>
                    </div>
                    {droneState === 'IDLE' && <span className="text-xs opacity-75">Run →</span>}
                  </button>

                  <button
                    type="button"
                    disabled={recalibrateState !== 'IDLE'}
                    onClick={handleRecalibrateNode}
                    className={`flex w-full items-center justify-between gap-3 rounded-xl border border-white/20 p-3 text-left transition-colors ${recalibrateState === 'COMPLETED' ? 'bg-emerald-950/80 border-emerald-500' : 'bg-white/10 hover:bg-white/20'
                      }`}
                  >
                    <div className="flex items-center gap-3">
                      {recalibrateState === 'RUNNING' ? (
                        <SpinnerIcon className="h-4 w-4 animate-spin text-amber-400" />
                      ) : recalibrateState === 'COMPLETED' ? (
                        <span className="text-emerald-400 font-bold">✓</span>
                      ) : (
                        <div className="h-2 w-2 rounded-full bg-white/80" />
                      )}
                      <span className="text-[12px] font-semibold uppercase tracking-[0.15em]">
                        {recalibrateState === 'RUNNING' ? 'Recalibrating...' : recalibrateState === 'COMPLETED' ? 'Node-47 Recalibrated' : 'Recalibrate Node-47'}
                      </span>
                    </div>
                    {recalibrateState === 'IDLE' && <span className="text-xs opacity-75">Run →</span>}
                  </button>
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
