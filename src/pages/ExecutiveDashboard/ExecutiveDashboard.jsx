import React, { useState, useMemo } from 'react';
import { generatePDF as exportPdf } from '../../utils/exportPdf';
import mapImage from '../../assets/world-map-heatmap.png';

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
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-4 w-4">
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

function SpinnerIcon({ className = 'h-4 w-4 animate-spin text-current' }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none">
      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
    </svg>
  );
}

const INITIAL_ALERTS = [
  {
    id: 1,
    title: 'Signal Disruption detected in Sector 7G',
    body: 'Inconsistent telemetry received from primary maritime data nodes. Sensor Node-47 drift detected.',
    meta: '2 MINS AGO • HIGH PRIORITY',
    priority: 'HIGH',
    status: 'ACTIVE',
  },
  {
    id: 2,
    title: 'Source Re-validation required',
    body: 'Commercial satellite source “Orion-X” terms updated. New trust weighting needed.',
    meta: '45 MINS AGO • NEUTRAL',
    priority: 'NEUTRAL',
    status: 'ACTIVE',
  },
  {
    id: 3,
    title: 'Atmospheric Pressure Anomaly',
    body: 'Sudden pressure drop detected across NOAA coastal weather stations.',
    meta: '2 HOURS AGO • HIGH PRIORITY',
    priority: 'HIGH',
    status: 'ACTIVE',
  },
  {
    id: 4,
    title: 'Meshnet Sensor Latency Spike',
    body: 'Regional sensor meshnet latency exceeds 4,000ms threshold.',
    meta: '3 HOURS AGO • MODERATE',
    priority: 'MODERATE',
    status: 'ACTIVE',
  },
];

const INITIAL_SOURCES = [
  { name: 'ESA Sentinel Hub', score: '0.99', type: 'Satellite', status: 'Optimal', throughput: '450MB/s' },
  { name: 'Maxar Technologies', score: '0.97', type: 'Optical Imagery', status: 'Optimal', throughput: '320MB/s' },
  { name: 'Maritime IoT Net', score: '0.82', type: 'Mesh Sensors', status: 'Degraded', throughput: '120MB/s' },
  { name: 'NOAA Weather Stream', score: '0.95', type: 'Atmospheric', status: 'Optimal', throughput: '280MB/s' },
];

export default function ExecutiveDashboard() {
  const [timeRange, setTimeRange] = useState('30D'); // '7D', '30D', '90D', 'YTD'
  const [alerts, setAlerts] = useState(INITIAL_ALERTS);
  const [alertFilter, setAlertFilter] = useState('ALL'); // 'ALL', 'HIGH', 'NEUTRAL'
  const [isExporting, setIsExporting] = useState(false);
  const [exportError, setExportError] = useState(null);
  const [selectedAsset, setSelectedAsset] = useState(null);
  const [selectedSource, setSelectedSource] = useState(null);
  const [selectedPipelineStep, setSelectedPipelineStep] = useState(null);
  const [mapLayer, setMapLayer] = useState('ALL'); // 'ALL', 'VALIDATED', 'ANOMALY'
  const [toast, setToast] = useState(null);

  // Dynamic KPI Data & Active Alert Breakdown calculation
  const activeAlerts = useMemo(() => alerts.filter((a) => a.status === 'ACTIVE'), [alerts]);

  const alertBreakdown = useMemo(() => {
    const total = activeAlerts.length;
    const high = activeAlerts.filter((a) => a.priority === 'HIGH').length;
    const moderate = activeAlerts.filter((a) => a.priority === 'MODERATE').length;
    const neutral = activeAlerts.filter((a) => a.priority === 'NEUTRAL').length;
    return { total, high, moderate, neutral };
  }, [activeAlerts]);

  const kpis = useMemo(() => {
    if (timeRange === '7D') {
      return [
        { title: 'CONNECTED DATA SOURCES', value: '1,210', trend: '+4 this week', icon: <ChipIcon /> },
        { title: 'AVERAGE TRUST SCORE', value: '95.1%', trend: '+1.2%', icon: <ShieldIcon />, accent: 'text-emerald-600' },
        { title: 'CONFIDENCE INDEX', value: '0.92', trend: 'Optimal baseline', icon: <SparkIcon /> },
        { title: 'ACTIVE ALERTS', value: `${alertBreakdown.total}`, breakdown: alertBreakdown, icon: <BellIcon /> },
      ];
    }
    if (timeRange === '90D') {
      return [
        { title: 'CONNECTED DATA SOURCES', value: '1,450', trend: '+48 this quarter', icon: <ChipIcon /> },
        { title: 'AVERAGE TRUST SCORE', value: '92.8%', trend: '-0.6%', icon: <ShieldIcon />, accent: 'text-emerald-600' },
        { title: 'CONFIDENCE INDEX', value: '0.86', trend: 'Stable baseline', icon: <SparkIcon /> },
        { title: 'ACTIVE ALERTS', value: `${alertBreakdown.total}`, breakdown: alertBreakdown, icon: <BellIcon /> },
      ];
    }
    if (timeRange === 'YTD') {
      return [
        { title: 'CONNECTED DATA SOURCES', value: '1,890', trend: '+210 YTD', icon: <ChipIcon /> },
        { title: 'AVERAGE TRUST SCORE', value: '93.5%', trend: '+3.1% YTD', icon: <ShieldIcon />, accent: 'text-emerald-600' },
        { title: 'CONFIDENCE INDEX', value: '0.88', trend: 'High baseline', icon: <SparkIcon /> },
        { title: 'ACTIVE ALERTS', value: `${alertBreakdown.total}`, breakdown: alertBreakdown, icon: <BellIcon /> },
      ];
    }
    // Default 30D
    return [
      { title: 'CONNECTED DATA SOURCES', value: '1,284', trend: '+12 this week', icon: <ChipIcon /> },
      { title: 'AVERAGE TRUST SCORE', value: '94.2%', trend: '+2.4%', icon: <ShieldIcon />, accent: 'text-emerald-600' },
      { title: 'CONFIDENCE INDEX', value: '0.89', trend: 'Stable baseline', icon: <SparkIcon /> },
      { title: 'ACTIVE ALERTS', value: `${alertBreakdown.total}`, breakdown: alertBreakdown, icon: <BellIcon /> },
    ];
  }, [timeRange, alertBreakdown]);

  // Chart Data per Time Range
  const chartLabels = useMemo(() => {
    if (timeRange === '7D') return ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'];
    if (timeRange === '90D') return ['JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];
    if (timeRange === 'YTD') return ['Q1', 'Q2', 'Q3', 'Q4'];
    return ['OCT 01', 'OCT 08', 'OCT 15', 'OCT 22', 'OCT 29'];
  }, [timeRange]);

  const filteredAlerts = useMemo(() => {
    return alerts.filter((a) => {
      if (a.status !== 'ACTIVE') return false;
      if (alertFilter === 'HIGH') return a.priority === 'HIGH';
      if (alertFilter === 'MODERATE') return a.priority === 'MODERATE';
      if (alertFilter === 'NEUTRAL') return a.priority === 'NEUTRAL';
      return true;
    });
  }, [alerts, alertFilter]);

  const handleDismissAlert = (id) => {
    setAlerts((prev) => prev.map((a) => (a.id === id ? { ...a, status: 'DISMISSED' } : a)));
    setToast({ message: 'Alert acknowledged and archived.' });
  };

  const handleExportPDF = async () => {
    setExportError(null);
    setIsExporting(true);
    try {
      await exportPdf('dashboard-main', 'SentinAI_Executive_Dashboard.pdf');
      setToast({ message: 'Executive Dashboard PDF successfully generated.' });
    } catch (err) {
      setExportError(err?.message || 'Failed to export dashboard PDF.');
    } finally {
      setIsExporting(false);
    }
  };

  const pipelineSteps = [
    { id: 1, step: 'STEP 01', title: 'Data Ingestion', detail: '1.2GB/s throughput', status: 'Active', tone: 'bg-emerald-500', text: 'text-emerald-600', subtext: 'Connected to 1,284 telemetry streams with zero drop rate.' },
    { id: 2, step: 'STEP 02', title: 'Validator', detail: 'Integrity checks: OK', status: 'Active', tone: 'bg-emerald-500', text: 'text-emerald-600', subtext: 'EPSG:4326 coordinate checks passing with 99.8% precision.' },
    { id: 3, step: 'STEP 03', title: 'Trust Engine', detail: 'Calculating bias vectors...', status: '65%', tone: 'bg-slate-900', text: 'text-slate-900', subtext: 'Evaluating multi-modal weightings for Satellite vs Ground Sensors.' },
    { id: 4, step: 'STEP 04', title: 'Reasoning Agent', detail: 'Waiting for engine...', status: 'Queued', tone: 'bg-slate-200', text: 'text-slate-600', subtext: 'Queued to execute tactical synthesis upon Trust Engine completion.' },
    { id: 5, step: 'STEP 05', title: 'Recommendation', detail: 'Final output gen', status: 'Waiting', tone: 'bg-slate-200', text: 'text-slate-600', subtext: 'Generating strategic directive and drone reconnaissance overlay.' },
  ];

  return (
    <>
      {/* Toast Feedback */}
      {toast && (
        <div className="fixed top-6 right-6 z-50 flex items-center gap-3 rounded-xl border border-slate-900 bg-slate-950 px-5 py-3 text-sm text-white shadow-2xl animate-in slide-in-from-top-5">
          <span className="text-emerald-400 font-bold">✓</span>
          <span className="font-medium">{toast.message}</span>
          <button type="button" onClick={() => setToast(null)} className="ml-3 text-slate-400 hover:text-white">✕</button>
        </div>
      )}

      <div id="dashboard-main" className="space-y-6 p-8 max-w-7xl mx-auto">
        {/* Export Failure Feedback Banner */}
        {exportError && (
          <div className="flex items-center justify-between rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800 shadow-sm" role="alert">
            <div className="flex items-center gap-2">
              <span className="font-semibold">Export Error:</span>
              <span>{exportError}</span>
            </div>
            <button type="button" onClick={() => setExportError(null)} className="rounded p-1 text-rose-600 hover:bg-rose-100">✕</button>
          </div>
        )}

        {/* Hero Header & Time-Range Period Switcher */}
        <section className="flex flex-wrap items-center justify-between gap-4 rounded-[24px] border border-[#c6c6cd] bg-white p-6 shadow-[0_1px_1.5px_rgba(15,23,42,0.08)]">
          <div>
            <h1 className="text-[24px] font-semibold tracking-[-0.24px] text-[#0b1c30]">Executive Intelligence Dashboard</h1>
            <p className="mt-1 text-[15px] text-[#45464d]">Real-time AI-driven geospatial decision support overview.</p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Period Switcher Tabs */}
            <div className="flex items-center gap-1 rounded-xl border border-[#c6c6cd] bg-[#f8fafc] p-1 shadow-sm">
              {['7D', '30D', '90D', 'YTD'].map((period) => (
                <button
                  key={period}
                  type="button"
                  onClick={() => setTimeRange(period)}
                  className={`rounded-lg px-3 py-1.5 text-[12px] font-semibold transition-all ${timeRange === period
                      ? 'bg-slate-950 text-white shadow-sm'
                      : 'text-[#45464d] hover:bg-slate-200 hover:text-[#0b1c30]'
                    }`}
                >
                  {period}
                </button>
              ))}
            </div>

            <button
              type="button"
              disabled={isExporting}
              onClick={handleExportPDF}
              className="flex items-center gap-2 rounded-xl border border-[#c6c6cd] bg-white px-4 py-2.5 text-[12px] font-semibold uppercase tracking-[0.6px] text-[#0b1c30] hover:bg-slate-50 disabled:opacity-60 transition-colors shadow-sm"
            >
              {isExporting ? (
                <>
                  <SpinnerIcon className="h-4 w-4 text-slate-800" />
                  <span>Exporting...</span>
                </>
              ) : (
                <>
                  <ExportIcon />
                  <span>Export PDF</span>
                </>
              )}
            </button>
          </div>
        </section>

        {/* KPI Cards Grid */}
        <section className="grid gap-4 md:grid-cols-4">
          {kpis.map((item, index) => (
            <div key={item.title} className={`rounded-2xl border border-[#c6c6cd] bg-white p-5 shadow-[0_1px_1.5px_rgba(15,23,42,0.08)] transition-all hover:shadow-md ${index === 3 ? 'bg-slate-950 text-white' : ''}`}>
              <div className="flex items-start justify-between">
                <div className={`text-[12px] font-semibold uppercase tracking-[0.65px] ${index === 3 ? 'text-[#7c839b]' : 'text-[#45464d]'}`}>
                  {item.title}
                </div>
                <div className={`shrink-0 ${index === 3 ? 'text-white' : 'text-slate-700'}`}>{item.icon}</div>
              </div>

              {index === 3 ? (
                <div className="mt-3">
                  <div className="flex items-baseline justify-between">
                    <span className="text-[36px] font-extrabold tracking-tight text-[#0b1c30] leading-none">{item.value}</span>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-rose-400">Total Active</span>
                  </div>
                  <div className="mt-3 flex flex-wrap items-center gap-1.5 text-[11px] font-medium text-slate-300 border-t border-slate-800/80 pt-3">
                    <span className="inline-flex items-center gap-1 rounded-md bg-rose-950/80 border border-rose-700/60 px-2 py-0.5 text-rose-300 font-semibold">
                      <span className="h-1.5 w-1.5 rounded-full bg-rose-500 animate-pulse" />
                      {item.breakdown.high} High
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-md bg-amber-950/80 border border-amber-700/60 px-2 py-0.5 text-amber-300 font-semibold">
                      <span className="h-1.5 w-1.5 rounded-full bg-amber-400" />
                      {item.breakdown.moderate} Moderate
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-md bg-slate-800/80 border border-slate-700 px-2 py-0.5 text-slate-300 font-semibold">
                      <span className="h-1.5 w-1.5 rounded-full bg-slate-400" />
                      {item.breakdown.neutral} Neutral
                    </span>
                  </div>
                </div>
              ) : (
                <div className="mt-6 flex items-end gap-2">
                  <div className="text-[26px] font-semibold text-[#0b1c30]">{item.value}</div>
                  <div className="pb-1 text-[13px] font-medium text-emerald-600">{item.trend}</div>
                </div>
              )}
            </div>
          ))}
        </section>

        {/* Global Asset Map & Intelligence Alerts */}
        <section className="grid gap-6 lg:grid-cols-[1.7fr_0.8fr]">
          {/* Global Monitored Assets Map Widget */}
          <div className="overflow-hidden rounded-2xl border border-[#c6c6cd] bg-white shadow-sm flex flex-col justify-between">
            <div className="flex flex-wrap items-center justify-between border-b border-[#c6c6cd] bg-[#eff4ff] px-6 py-4">
              <div className="text-[16px] font-semibold text-[#0b1c30]">Global Monitored Assets</div>
              <div className="flex items-center gap-3 text-[12px] text-[#45464d]">
                <button
                  type="button"
                  onClick={() => setMapLayer(mapLayer === 'VALIDATED' ? 'ALL' : 'VALIDATED')}
                  className={`flex items-center gap-2 rounded-lg px-2.5 py-1 font-medium transition-colors ${mapLayer === 'VALIDATED' ? 'bg-emerald-100 text-emerald-800' : 'hover:bg-slate-200'}`}
                >
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" /> Validated
                </button>
                <button
                  type="button"
                  onClick={() => setMapLayer(mapLayer === 'ANOMALY' ? 'ALL' : 'ANOMALY')}
                  className={`flex items-center gap-2 rounded-lg px-2.5 py-1 font-medium transition-colors ${mapLayer === 'ANOMALY' ? 'bg-rose-100 text-rose-800' : 'hover:bg-slate-200'}`}
                >
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-700" /> Anomaly
                </button>
              </div>
            </div>
            <div className="relative h-[420px] bg-[#f1f5f9] overflow-hidden">
              <img
                src={mapImage}
                alt="Global Intelligence Map"
                className="absolute inset-0 h-full w-full object-cover opacity-95 transition-all hover:scale-105 duration-700"
              />

              {/* Asset Badge Overlay */}
              <div
                onClick={() => setSelectedAsset({ name: 'EOS-7', status: 'Operational', pass: 'Sector 7-G', throughput: '72%' })}
                className="absolute bottom-4 left-4 max-w-[240px] cursor-pointer rounded-2xl border border-[#c6c6cd] bg-white/90 p-4 shadow-lg backdrop-blur transition-all hover:border-slate-950"
              >
                <div className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#45464d]">ACTIVE SATELLITE FEED</div>
                <div className="mt-3 flex items-center gap-3">
                  <div className="h-3 w-3 rounded-full bg-emerald-500 animate-ping" />
                  <div>
                    <div className="text-[16px] font-bold text-[#0b1c30]">EOS-7</div>
                    <div className="text-[13px] text-[#45464d]">Operational • Orbital Pass Active</div>
                  </div>
                </div>
                <div className="mt-3 h-1.5 w-full rounded-full bg-[#dce9ff]">
                  <div className="h-full w-[72%] rounded-full bg-slate-950" />
                </div>
              </div>

              {/* Interactive Anomaly Pin */}
              <button
                type="button"
                onClick={() => setSelectedAsset({ name: 'Sensor Node-47', status: 'Signal Attenuation / Drift', pass: 'Sector 7-G Ground Mesh', throughput: '32%' })}
                title="Inspect Anomaly Pin Node-47"
                className="absolute right-12 top-24 flex h-6 w-6 cursor-pointer items-center justify-center rounded-full bg-amber-400 shadow-xl ring-4 ring-amber-200 transition-transform hover:scale-125"
              >
                <span className="h-3 w-3 rounded-full bg-rose-700 animate-pulse" />
              </button>
            </div>
          </div>

          {/* Intelligence Alerts & Top Trusted Sources */}
          <div className="space-y-6 flex flex-col">
            {/* Intelligence Alerts */}
            <div className="overflow-hidden rounded-2xl border border-[#c6c6cd] bg-white shadow-sm flex-1">
              <div className="flex items-center justify-between border-b border-[#c6c6cd] bg-[#eff4ff] px-5 py-3">
                <div className="flex items-center gap-2">
                  <div className="text-[14px] font-semibold text-[#0b1c30]">Latest Intelligence Alerts</div>
                  <span className="rounded-full bg-slate-950 px-2 py-0.5 text-[10px] font-bold text-white">{filteredAlerts.length}</span>
                </div>
                <select
                  id="alert-severity-filter"
                  value={alertFilter}
                  onChange={(e) => setAlertFilter(e.target.value)}
                  className="rounded-lg border border-[#c6c6cd] bg-white px-3 py-1 text-[12px] font-semibold text-[#0b1c30] shadow-sm focus:border-slate-950 focus:outline-none cursor-pointer"
                >
                  <option value="ALL">All Severities</option>
                  <option value="HIGH">High Priority</option>
                  <option value="MODERATE">Moderate</option>
                  <option value="NEUTRAL">Neutral</option>
                </select>
              </div>

              <div className="space-y-3 p-4 max-h-[310px] overflow-y-auto">
                {filteredAlerts.length === 0 ? (
                  <div className="p-6 text-center text-[13px] text-[#45464d]">No active alerts matching filter.</div>
                ) : (
                  filteredAlerts.map((alert) => (
                    <div key={alert.id} className="group relative rounded-2xl border border-[#e5e7eb] bg-[#f8fafc] p-4 transition-all hover:border-slate-400">
                      <div className="flex items-start justify-between gap-2">
                        <div className="text-[14px] font-semibold text-[#0b1c30]">{alert.title}</div>
                        <button
                          type="button"
                          onClick={() => handleDismissAlert(alert.id)}
                          title="Acknowledge & Archive Alert"
                          className="shrink-0 rounded p-1 text-slate-400 hover:bg-slate-200 hover:text-slate-800"
                        >
                          ✕
                        </button>
                      </div>
                      <div className="mt-1 text-[12px] leading-5 text-[#45464d]">{alert.body}</div>
                      <div className="mt-3 flex items-center justify-between text-[10px] font-semibold uppercase tracking-[0.15em] text-[#45464d]">
                        <span>{alert.meta}</span>
                        <button
                          type="button"
                          onClick={() => handleDismissAlert(alert.id)}
                          className="text-slate-900 underline hover:text-slate-700"
                        >
                          Acknowledge
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>

            {/* Top Trusted Sources */}
            <div className="overflow-hidden rounded-2xl border border-[#c6c6cd] bg-white shadow-sm">
              <div className="border-b border-[#c6c6cd] bg-[#eff4ff] px-5 py-3">
                <div className="text-[14px] font-semibold text-[#0b1c30]">Top Trusted Sources</div>
              </div>
              <div className="space-y-2.5 p-4">
                {INITIAL_SOURCES.map((item) => (
                  <div
                    key={item.name}
                    onClick={() => setSelectedSource(item)}
                    className="flex cursor-pointer items-center justify-between rounded-xl bg-[#f8fafc] px-3.5 py-2.5 transition-colors hover:bg-slate-100"
                  >
                    <div className="flex items-center gap-3">
                      <div className={`h-2.5 w-2.5 rounded-full ${item.status === 'Optimal' ? 'bg-emerald-500' : 'bg-amber-500'}`} />
                      <div>
                        <div className="text-[14px] font-medium text-[#0b1c30]">{item.name}</div>
                        <div className="text-[10px] text-[#45464d]">{item.type}</div>
                      </div>
                    </div>
                    <div className={`text-[12px] font-bold ${item.score < '0.90' ? 'text-amber-600' : 'text-emerald-600'}`}>{item.score}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Performance Trends & Reliability Distribution */}
        <section className="grid gap-6 lg:grid-cols-[1.7fr_0.8fr]">
          <div className="rounded-2xl border border-[#c6c6cd] bg-white p-6 shadow-sm">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <div className="text-[16px] font-semibold text-[#0b1c30]">System Performance Trends ({timeRange})</div>
                <div className="mt-1 text-[14px] text-[#45464d]">Historical Trust Score and Confidence Index trends</div>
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
                {chartLabels.map((lbl) => (
                  <span key={lbl}>{lbl}</span>
                ))}
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-[#c6c6cd] bg-white p-6 shadow-sm">
            <div className="pb-6 text-[16px] font-semibold text-[#0b1c30]">Reliability Distribution</div>
            <div className="space-y-6">
              <div>
                <div className="mb-2 flex items-center justify-between text-[14px] text-[#0b1c30]">
                  <span>Primary (High-Trust)</span>
                  <span className="font-bold">64%</span>
                </div>
                <div className="h-2.5 rounded-full bg-[#e5eeff]">
                  <div className="h-full w-[64%] rounded-full bg-slate-950 transition-all duration-500" />
                </div>
              </div>
              <div>
                <div className="mb-2 flex items-center justify-between text-[14px] text-[#0b1c30]">
                  <span>Secondary (Verified)</span>
                  <span className="font-bold">28%</span>
                </div>
                <div className="h-2.5 rounded-full bg-[#e5eeff]">
                  <div className="h-full w-[28%] rounded-full bg-[#497cff] transition-all duration-500" />
                </div>
              </div>
              <div>
                <div className="mb-2 flex items-center justify-between text-[14px] text-[#0b1c30]">
                  <span>Experimental (Unverified)</span>
                  <span className="font-bold">8%</span>
                </div>
                <div className="h-2.5 rounded-full bg-[#e5eeff]">
                  <div className="h-full w-[8%] rounded-full bg-rose-700 transition-all duration-500" />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Intelligence Pipeline Architecture Section */}
        <section className="rounded-2xl border border-[#c6c6cd] bg-white p-6 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-slate-950 text-white">
              <PulseIcon />
            </div>
            <div>
              <div className="text-[16px] font-semibold text-[#0b1c30]">Intelligence Pipeline Architecture</div>
              <div className="text-[14px] text-[#45464d]">Real-time AI orchestration status</div>
            </div>
          </div>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {pipelineSteps.map((step, index) => (
              <div
                key={step.title}
                onClick={() => setSelectedPipelineStep(step)}
                className={`cursor-pointer rounded-2xl border p-4 transition-all hover:border-slate-950 hover:shadow-md ${index === 2 ? 'border-black bg-white shadow-sm' : 'border-[#c6c6cd] bg-white'
                  }`}
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#45464d]">{step.step}</div>
                  <div className={`h-2.5 w-2.5 rounded-full ${index === 2 ? 'bg-slate-950 animate-pulse' : 'bg-slate-300'}`} />
                </div>
                <div className="mt-4 text-[15px] font-semibold text-[#0b1c30]">{step.title}</div>
                <div className="mt-1 text-[11px] text-[#45464d]">{step.detail}</div>
                <div className="mt-4 flex items-center gap-2">
                  <div className={`h-1.5 flex-1 rounded-full ${index === 2 ? 'bg-[#dce9ff]' : 'bg-[#e5eeff]'}`}>
                    <div className={`h-full rounded-full ${step.tone}`} style={{ width: index === 2 ? '65%' : '100%' }} />
                  </div>
                  <div className={`text-[10px] font-bold uppercase ${index === 2 ? 'text-slate-900' : 'text-slate-600'}`}>{step.status}</div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Modal Inspection for Assets, Sources, or Pipeline Steps */}
        {(selectedAsset || selectedSource || selectedPipelineStep) && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/40 backdrop-blur-sm p-4 animate-in fade-in-50">
            <div className="w-full max-w-lg rounded-2xl border border-[#c6c6cd] bg-white p-6 shadow-2xl animate-in zoom-in-95">
              <div className="flex items-start justify-between border-b border-[#c6c6cd] pb-4">
                <h3 className="text-[18px] font-bold text-[#0b1c30]">
                  {selectedAsset?.name || selectedSource?.name || selectedPipelineStep?.title}
                </h3>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedAsset(null);
                    setSelectedSource(null);
                    setSelectedPipelineStep(null);
                  }}
                  className="rounded-lg p-1 text-slate-500 hover:bg-slate-100 hover:text-slate-900"
                >
                  ✕
                </button>
              </div>

              <div className="mt-4 space-y-3 text-[13px] text-[#45464d]">
                {selectedAsset && (
                  <>
                    <p><span className="font-semibold text-[#0b1c30]">Status: </span>{selectedAsset.status}</p>
                    <p><span className="font-semibold text-[#0b1c30]">Pass: </span>{selectedAsset.pass}</p>
                    <p><span className="font-semibold text-[#0b1c30]">Throughput Level: </span>{selectedAsset.throughput}</p>
                  </>
                )}
                {selectedSource && (
                  <>
                    <p><span className="font-semibold text-[#0b1c30]">Source Type: </span>{selectedSource.type}</p>
                    <p><span className="font-semibold text-[#0b1c30]">Trust Score: </span>{selectedSource.score}</p>
                    <p><span className="font-semibold text-[#0b1c30]">Throughput Rate: </span>{selectedSource.throughput}</p>
                  </>
                )}
                {selectedPipelineStep && (
                  <>
                    <p><span className="font-semibold text-[#0b1c30]">Pipeline Step: </span>{selectedPipelineStep.step}</p>
                    <p><span className="font-semibold text-[#0b1c30]">Detail: </span>{selectedPipelineStep.detail}</p>
                    <p><span className="font-semibold text-[#0b1c30]">Orchestration Summary: </span>{selectedPipelineStep.subtext}</p>
                  </>
                )}
              </div>

              <div className="mt-6 flex justify-end">
                <button
                  type="button"
                  onClick={() => {
                    setSelectedAsset(null);
                    setSelectedSource(null);
                    setSelectedPipelineStep(null);
                  }}
                  className="rounded-xl bg-slate-950 px-5 py-2 text-[12px] font-semibold text-white hover:bg-slate-800"
                >
                  Close Inspection
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
