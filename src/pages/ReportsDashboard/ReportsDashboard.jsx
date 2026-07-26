import React, { useEffect, useMemo, useRef, useState } from 'react';
import jsPDF from 'jspdf';
import { generatePDF as exportPdf } from '../../utils/exportPdf';

function DownloadIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-4 w-4">
      <path d="M12 3v12" />
      <path d="m7 10 5 5 5-5" />
      <path d="M5 20h14" />
    </svg>
  );
}

function DocumentIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-4 w-4">
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <polyline points="14 2 14 8 20 8" />
      <line x1="16" y1="13" x2="8" y2="13" />
      <line x1="16" y1="17" x2="8" y2="17" />
      <polyline points="10 9 9 9 8 9" />
    </svg>
  );
}

function CheckIcon({ className = 'h-4 w-4' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className={className}>
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}

function ChevronIcon({ className = 'h-4 w-4' }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className}>
      <path d="m8 10 4 4 4-4" />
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

function GaugeIcon({ percent }) {
  const radius = 18;
  const circumference = 2 * Math.PI * radius;

  let numericValue = 0;
  if (typeof percent === 'number') {
    numericValue = percent;
  } else if (typeof percent === 'string') {
    const cleaned = percent.replace('%', '').trim();
    numericValue = parseFloat(cleaned);
  }

  const safePercent = (!isFinite(numericValue) || isNaN(numericValue))
    ? 0
    : Math.max(0, Math.min(100, Math.round(numericValue)));

  const dash = (circumference * safePercent) / 100;

  return (
    <div className="relative flex h-10 w-10 items-center justify-center">
      <svg viewBox="0 0 48 48" className="h-10 w-10 -rotate-90">
        <circle cx="24" cy="24" r={radius} stroke="#e5eeff" strokeWidth="6" fill="none" />
        <circle cx="24" cy="24" r={radius} stroke="#0f172a" strokeWidth="6" fill="none" strokeDasharray={`${dash} ${circumference - dash}`} strokeLinecap="round" />
      </svg>
      <span className="absolute text-[10px] font-semibold text-slate-900">{safePercent}</span>
    </div>
  );
}

const PAGE_SIZE = 3;
const statusOptions = ['All', 'Completed', 'Needs Human Review'];

const DEFAULT_ROWS = [
  {
    id: '#ID-842',
    type: 'Flood Detection',
    location: 'Kerala',
    date: 'July 20, 2024',
    trust: 94,
    confidence: '91%',
    status: 'Completed',
    statusTone: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    icon: '⬢',
  },
  {
    id: '#ID-839',
    type: 'Wildfire Risk',
    location: 'California',
    date: 'July 19, 2024',
    trust: 88,
    confidence: '84%',
    status: 'Completed',
    statusTone: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    icon: '▲',
  },
  {
    id: '#ID-835',
    type: 'Cyclone Monitoring',
    location: 'Odisha',
    date: 'July 18, 2024',
    trust: 97,
    confidence: '95%',
    status: 'Completed',
    statusTone: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    icon: '⬡',
  },
  {
    id: '#ID-831',
    type: 'Earthquake Assessment',
    location: 'Japan',
    date: 'July 18, 2024',
    trust: 46,
    confidence: '38%',
    status: 'Needs Human Review',
    statusTone: 'bg-rose-50 text-rose-700 border-rose-200',
    icon: '⬤',
  },
];

function downloadJsonFile(filename, data) {
  if (typeof window === 'undefined' || typeof document === 'undefined') return;

  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
  const url = window.URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.URL.revokeObjectURL(url);
}

function isDateInInclusiveRange(rowDate, startStr, endStr) {
  if (!startStr && !endStr) return true;

  const parsedRowDate = new Date(rowDate);
  if (isNaN(parsedRowDate.getTime())) {
    if (typeof console !== 'undefined' && console.warn) {
      console.warn(`[ReportsDashboard] Invalid or unparseable date encountered in row data: "${rowDate}". Including in default view.`);
    }
    return true;
  }

  if (startStr) {
    const start = new Date(`${startStr}T00:00:00`);
    if (!isNaN(start.getTime()) && parsedRowDate < start) {
      return false;
    }
  }

  if (endStr) {
    const end = new Date(`${endStr}T23:59:59`);
    if (!isNaN(end.getTime()) && parsedRowDate > end) {
      return false;
    }
  }

  return true;
}

function formatDateDisplay(startStr, endStr) {
  if (!startStr && !endStr) return 'All Dates';

  const formatDate = (isoStr) => {
    if (!isoStr) return '';
    const [y, m, d] = isoStr.split('-');
    if (!y || !m || !d) return isoStr;
    const dateObj = new Date(Number(y), Number(m) - 1, Number(d));
    if (isNaN(dateObj.getTime())) return isoStr;
    return dateObj.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  if (startStr && endStr) {
    if (startStr === endStr) return formatDate(startStr);
    return `${formatDate(startStr)} – ${formatDate(endStr)}`;
  }
  if (startStr) return `From ${formatDate(startStr)}`;
  if (endStr) return `Until ${formatDate(endStr)}`;
  return 'All Dates';
}

function sanitizeFilename(value) {
  return String(value)
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

export default function ReportsDashboard({
  rows: propRows,
  isLoading = false,
  error = null,
}) {
  // Use prop rows if provided, otherwise fall back to static DEFAULT_ROWS
  const rows = useMemo(() => (Array.isArray(propRows) ? propRows : DEFAULT_ROWS), [propRows]);

  // State for status filtering dropdown
  const [selectedStatus, setSelectedStatus] = useState('All');
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [activeStatusIndex, setActiveStatusIndex] = useState(0);
  const dropdownRef = useRef(null);

  // State for custom date range picker popover
  const [startDate, setStartDate] = useState('2024-07-18');
  const [endDate, setEndDate] = useState('2024-07-20');
  const [tempStartDate, setTempStartDate] = useState('2024-07-18');
  const [tempEndDate, setTempEndDate] = useState('2024-07-20');
  const [isDatePopoverOpen, setIsDatePopoverOpen] = useState(false);
  const [dateValidationError, setDateValidationError] = useState(null);
  const dateDropdownRef = useRef(null);

  // Export loading and error states
  const [exportingId, setExportingId] = useState(null);
  const [exportError, setExportError] = useState(null);

  // Dynamic filter logic based on selectedStatus AND inclusive date range (startDate to endDate)
  const filteredRows = useMemo(() => {
    return rows.filter((row) => {
      if (selectedStatus !== 'All' && row.status !== selectedStatus) {
        return false;
      }
      if (!isDateInInclusiveRange(row.date, startDate, endDate)) {
        return false;
      }
      return true;
    });
  }, [rows, selectedStatus, startDate, endDate]);

  // Derive summary metrics dynamically from the filtered dataset rows
  const summaryMetrics = useMemo(() => {
    const total = filteredRows.length;
    if (total === 0) {
      return {
        totalReports: 0,
        completedPercentage: '+0%',
        avgTrustScore: '0.0%',
        trustLabel: 'N/A',
        avgConfidence: '0.0%',
        needsReviewCount: 0,
      };
    }

    const completedCount = filteredRows.filter((r) => r.status === 'Completed').length;
    const completedPct = Math.round((completedCount / total) * 100);

    const trustValues = filteredRows.map((r) => {
      const val = typeof r.trust === 'number' ? r.trust : parseFloat(String(r.trust || '').replace('%', '').trim());
      return (!isFinite(val) || isNaN(val)) ? 0 : Math.max(0, Math.min(100, val));
    });
    const avgTrust = trustValues.reduce((sum, val) => sum + val, 0) / total;

    let trustLabel = 'Low Trust';
    if (avgTrust >= 80) {
      trustLabel = 'High Trust';
    } else if (avgTrust >= 60) {
      trustLabel = 'Moderate Trust';
    }

    const confidenceValues = filteredRows.map((r) => {
      const val = typeof r.confidence === 'number' ? r.confidence : parseFloat(String(r.confidence || '').replace('%', '').trim());
      return (!isFinite(val) || isNaN(val)) ? 0 : Math.max(0, Math.min(100, val));
    });
    const avgConf = confidenceValues.reduce((sum, val) => sum + val, 0) / total;

    const needsReviewCount = filteredRows.filter((r) => r.status === 'Needs Human Review').length;

    return {
      totalReports: total,
      completedPercentage: `+${completedPct}%`,
      avgTrustScore: `${avgTrust.toFixed(1)}%`,
      trustLabel,
      avgConfidence: `${avgConf.toFixed(1)}%`,
      needsReviewCount,
    };
  }, [filteredRows]);

  useEffect(() => {
    setCurrentPage(1);
  }, [rows, selectedStatus, startDate, endDate]);

  // Clickaway listener and escape key handler for Date Range popover
  useEffect(() => {
    if (!isDatePopoverOpen) return;

    const handlePointerDown = (event) => {
      if (dateDropdownRef.current && !dateDropdownRef.current.contains(event.target)) {
        setIsDatePopoverOpen(false);
      }
    };

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        setIsDatePopoverOpen(false);
      }
    };

    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isDatePopoverOpen]);

  // Clickaway listener and keyboard navigation for Status Dropdown
  useEffect(() => {
    if (!isDropdownOpen) return;

    const handlePointerDown = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsDropdownOpen(false);
      }
    };

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        setIsDropdownOpen(false);
        return;
      }

      if (event.key === 'ArrowDown') {
        event.preventDefault();
        setActiveStatusIndex((index) => (index + 1) % statusOptions.length);
      }

      if (event.key === 'ArrowUp') {
        event.preventDefault();
        setActiveStatusIndex((index) => (index - 1 + statusOptions.length) % statusOptions.length);
      }

      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        const selectedOption = statusOptions[activeStatusIndex];
        if (selectedOption) {
          setSelectedStatus(selectedOption);
          setIsDropdownOpen(false);
        }
      }
    };

    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeStatusIndex, isDropdownOpen]);

  useEffect(() => {
    if (isDropdownOpen) {
      setActiveStatusIndex(statusOptions.indexOf(selectedStatus));
    }
  }, [isDropdownOpen, selectedStatus]);

  const pageCount = Math.max(1, Math.ceil(filteredRows.length / PAGE_SIZE));
  const safeCurrentPage = Math.min(currentPage, pageCount);
  const startIndex = (safeCurrentPage - 1) * PAGE_SIZE;
  const visibleRows = filteredRows.slice(startIndex, startIndex + PAGE_SIZE);
  const showingStart = filteredRows.length === 0 ? 0 : startIndex + 1;
  const showingEnd = filteredRows.length === 0 ? 0 : Math.min(startIndex + visibleRows.length, filteredRows.length);

  const handleExportPDF = async () => {
    setIsDropdownOpen(false);
    setIsDatePopoverOpen(false);
    setExportError(null);
    setExportingId('dashboard-pdf');
    try {
      await new Promise((resolve) => setTimeout(resolve, 100));
      await exportPdf('reports-dashboard-main', 'SentinAI_Reports_Dashboard.pdf');
    } catch (err) {
      setExportError(err?.message || 'Failed to export dashboard PDF. Please try again.');
    } finally {
      setExportingId(null);
    }
  };

  const handleDownloadJson = async () => {
    setIsDropdownOpen(false);
    setIsDatePopoverOpen(false);
    setExportError(null);
    setExportingId('dashboard-json');
    try {
      await new Promise((resolve) => setTimeout(resolve, 300));
      const payload = {
        exportedAt: new Date().toISOString(),
        filter: selectedStatus,
        startDate,
        endDate,
        reports: visibleRows,
      };
      downloadJsonFile('sentinai-reports.json', payload);
    } catch (err) {
      setExportError(err?.message || 'Failed to download JSON report.');
    } finally {
      setExportingId(null);
    }
  };

  const handleDownloadRow = async (row) => {
    setExportError(null);
    setExportingId(`row-json-${row.id}`);
    try {
      await new Promise((resolve) => setTimeout(resolve, 200));
      downloadJsonFile(`${sanitizeFilename(row.id)}.json`, row);
    } catch (err) {
      setExportError(err?.message || `Failed to download JSON for report ${row.id}.`);
    } finally {
      setExportingId(null);
    }
  };

  const handleExportRowPdf = async (row) => {
    setExportError(null);
    setExportingId(`row-pdf-${row.id}`);
    try {
      await new Promise((resolve) => setTimeout(resolve, 200));
      const doc = new jsPDF({ orientation: 'portrait', unit: 'pt', format: 'a4' });
      doc.setFontSize(18);
      doc.text('SentinAI Report Summary', 40, 44);
      doc.setFontSize(12);
      doc.text(`Analysis ID: ${row.id}`, 40, 74);
      doc.text(`Incident Type: ${row.type}`, 40, 96);
      doc.text(`Location: ${row.location}`, 40, 118);
      doc.text(`Date: ${row.date}`, 40, 140);
      doc.text(`Trust Score: ${row.trust}`, 40, 162);
      doc.text(`Confidence: ${row.confidence}`, 40, 184);
      doc.text(`Status: ${row.status}`, 40, 206);
      doc.save(`${sanitizeFilename(row.id)}.pdf`);
    } catch (err) {
      setExportError(err?.message || `Failed to export PDF for report ${row.id}.`);
    } finally {
      setExportingId(null);
    }
  };

  return (
    <div id="reports-dashboard-main" className="mx-auto flex max-w-7xl flex-col px-8 py-8">
      {/* Prop Error Banner */}
      {error && (
        <div className="mb-6 flex items-center gap-3 rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900 shadow-sm" role="alert">
          <span className="text-base">⚠️</span>
          <div>
            <span className="font-semibold">Data Loading Error: </span>
            <span>{typeof error === 'string' ? error : error?.message || 'Failed to load report data.'}</span>
          </div>
        </div>
      )}

      {/* Export Failure Feedback Banner */}
      {exportError && (
        <div className="mb-6 flex items-center justify-between rounded-lg border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-800 shadow-sm" role="alert">
          <div className="flex items-center gap-2">
            <span className="font-semibold">Export Error:</span>
            <span>{exportError}</span>
          </div>
          <button
            type="button"
            onClick={() => setExportError(null)}
            aria-label="Dismiss error notification"
            className="rounded p-1 text-rose-600 hover:bg-rose-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-500"
          >
            ✕
          </button>
        </div>
      )}

      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-[24px] font-semibold tracking-[-0.24px] text-[#0b1c30]">Reports</h1>
          <p className="mt-2 text-[16px] text-[#45464d]">Manage and audit geospatial intelligence findings.</p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          {/* Interactive Custom Start Date & End Date Picker Popover */}
          <div className="relative" ref={dateDropdownRef}>
            <button
              type="button"
              aria-label="Filter reports by date range"
              aria-expanded={isDatePopoverOpen}
              aria-haspopup="dialog"
              disabled={isLoading}
              onClick={() => {
                if (!isDatePopoverOpen) {
                  setTempStartDate(startDate);
                  setTempEndDate(endDate);
                  setDateValidationError(null);
                }
                setIsDatePopoverOpen((open) => !open);
              }}
              className="flex items-center gap-2.5 rounded-lg border border-[#c6c6cd] bg-white px-4 py-2.5 text-[14px] font-medium text-[#0b1c30] shadow-sm transition-all duration-150 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-950 focus-visible:ring-offset-2"
            >
              <span className="text-slate-500">📅</span>
              <span>{formatDateDisplay(startDate, endDate)}</span>
              <ChevronIcon className={`h-4 w-4 text-slate-500 transition-transform duration-200 ${isDatePopoverOpen ? 'rotate-180' : ''}`} />
            </button>

            {isDatePopoverOpen && (
              <div
                role="dialog"
                aria-modal="true"
                aria-labelledby="date-popover-heading"
                tabIndex={-1}
                className="absolute right-0 z-30 mt-2 w-72 origin-top-right rounded-xl border border-[#c6c6cd]/80 bg-white p-4 shadow-xl ring-1 ring-black/5 backdrop-blur-sm transition-all animate-in fade-in-50 zoom-in-95 focus:outline-none"
              >
                <div id="date-popover-heading" className="text-[14px] font-semibold text-[#0b1c30]">Filter by Date Range</div>
                
                {dateValidationError && (
                  <div className="mt-2.5 flex items-center gap-2 rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-[12px] font-medium text-rose-800" role="alert">
                    <span>⚠️</span>
                    <span>{dateValidationError}</span>
                  </div>
                )}

                <div className="mt-3 space-y-3">
                  <div>
                    <label className="block text-[12px] font-medium text-[#45464d]" htmlFor="start-date-input">
                      Start Date
                    </label>
                    <input
                      id="start-date-input"
                      type="date"
                      value={tempStartDate}
                      onChange={(e) => {
                        setTempStartDate(e.target.value);
                        setDateValidationError(null);
                      }}
                      className="mt-1 w-full rounded-lg border border-[#c6c6cd] bg-white px-3 py-2 text-[13px] text-[#0b1c30] shadow-sm outline-none transition-colors focus:border-slate-950 focus:ring-1 focus:ring-slate-950"
                    />
                  </div>
                  <div>
                    <label className="block text-[12px] font-medium text-[#45464d]" htmlFor="end-date-input">
                      End Date
                    </label>
                    <input
                      id="end-date-input"
                      type="date"
                      value={tempEndDate}
                      onChange={(e) => {
                        setTempEndDate(e.target.value);
                        setDateValidationError(null);
                      }}
                      className="mt-1 w-full rounded-lg border border-[#c6c6cd] bg-white px-3 py-2 text-[13px] text-[#0b1c30] shadow-sm outline-none transition-colors focus:border-slate-950 focus:ring-1 focus:ring-slate-950"
                    />
                  </div>
                </div>
                <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3">
                  <button
                    type="button"
                    onClick={() => {
                      setTempStartDate('');
                      setTempEndDate('');
                      setStartDate('');
                      setEndDate('');
                      setDateValidationError(null);
                      setIsDatePopoverOpen(false);
                    }}
                    className="rounded-lg px-3 py-1.5 text-[12px] font-semibold text-slate-600 transition-colors hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-950"
                  >
                    Clear
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      if (tempStartDate && tempEndDate && new Date(`${tempStartDate}T00:00:00`) > new Date(`${tempEndDate}T23:59:59`)) {
                        setDateValidationError('Start date cannot be after end date.');
                        return;
                      }
                      setDateValidationError(null);
                      setStartDate(tempStartDate);
                      setEndDate(tempEndDate);
                      setIsDatePopoverOpen(false);
                    }}
                    className="rounded-lg bg-slate-950 px-4 py-1.5 text-[12px] font-semibold text-white transition-colors hover:bg-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-950"
                  >
                    Apply
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Interactive Status Dropdown Filter */}
          <div className="relative" ref={dropdownRef}>
            <button
              type="button"
              aria-label="Filter reports by status"
              aria-expanded={isDropdownOpen}
              aria-haspopup="menu"
              aria-controls="status-filter-menu"
              disabled={isLoading}
              onClick={() => setIsDropdownOpen((open) => !open)}
              onKeyDown={(event) => {
                if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
                  event.preventDefault();
                  setIsDropdownOpen(true);
                }
              }}
              className="flex items-center gap-2.5 rounded-lg border border-[#c6c6cd] bg-white px-4 py-2.5 text-[14px] font-medium text-[#0b1c30] shadow-sm transition-all duration-150 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-950 focus-visible:ring-offset-2"
            >
              <span className="text-slate-500">☰</span>
              <span>{selectedStatus === 'All' ? 'All Statuses' : selectedStatus}</span>
              <ChevronIcon className={`h-4 w-4 text-slate-500 transition-transform duration-200 ${isDropdownOpen ? 'rotate-180' : ''}`} />
            </button>

            {isDropdownOpen && (
              <div
                id="status-filter-menu"
                role="menu"
                aria-label="Status filter options"
                className="absolute right-0 z-30 mt-2 w-56 origin-top-right rounded-xl border border-[#c6c6cd]/80 bg-white p-1.5 shadow-xl ring-1 ring-black/5 backdrop-blur-sm transition-all animate-in fade-in-50 zoom-in-95"
              >
                <div className="space-y-1">
                  {statusOptions.map((statusOption, index) => {
                    const isSelected = selectedStatus === statusOption;
                    const isActive = activeStatusIndex === index;
                    return (
                      <button
                        key={statusOption}
                        type="button"
                        role="menuitemradio"
                        aria-checked={isSelected}
                        onClick={() => {
                          setSelectedStatus(statusOption);
                          setIsDropdownOpen(false);
                        }}
                        className={`flex w-full items-center justify-between rounded-lg px-3.5 py-2.5 text-left text-[14px] font-medium transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-950 ${isSelected
                            ? 'bg-slate-100/90 font-semibold text-[#0b1c30]'
                            : isActive
                              ? 'bg-slate-100/60 text-[#0b1c30]'
                              : 'text-[#45464d] hover:bg-slate-50 hover:text-[#0b1c30]'
                          }`}
                      >
                        <span>{statusOption === 'All' ? 'All Statuses' : statusOption}</span>
                        {isSelected && <CheckIcon className="ml-2 h-4 w-4 shrink-0 text-slate-900" />}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          <button
            type="button"
            disabled={exportingId !== null || isLoading}
            onClick={handleExportPDF}
            className="flex items-center gap-2 rounded-lg bg-slate-950 px-4 py-2.5 text-[12px] font-semibold uppercase tracking-[0.6px] text-white transition-colors hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-950 focus-visible:ring-offset-2"
          >
            {exportingId === 'dashboard-pdf' ? (
              <>
                <SpinnerIcon />
                <span>Exporting...</span>
              </>
            ) : (
              <>
                <DocumentIcon />
                <span>Export PDF</span>
              </>
            )}
          </button>
        </div>
      </div>

      <div className="mt-8 grid gap-4 lg:grid-cols-4">
        <div className="rounded-xl border border-[#c6c6cd] bg-white p-6 shadow-[0_1px_1px_rgba(0,0,0,0.05)]">
          <div className="text-[12px] font-semibold uppercase tracking-[0.6px] text-[#45464d]">Total Reports</div>
          <div className="mt-4 flex items-end gap-3">
            <div className="text-[48px] font-bold tracking-[-0.96px] text-[#0b1c30]">
              {isLoading ? <div className="h-12 w-20 animate-pulse rounded-lg bg-slate-200" /> : summaryMetrics.totalReports.toLocaleString()}
            </div>
            {!isLoading && <div className="pb-1 text-[14px] font-bold text-emerald-600">{summaryMetrics.completedPercentage}</div>}
          </div>
        </div>
        <div className="rounded-xl border border-[#c6c6cd] bg-white p-6 shadow-[0_1px_1px_rgba(0,0,0,0.05)]">
          <div className="text-[12px] font-semibold uppercase tracking-[0.6px] text-[#45464d]">Avg Trust Score</div>
          <div className="mt-4 flex items-end gap-3">
            <div className="text-[48px] font-bold tracking-[-0.96px] text-[#0b1c30]">
              {isLoading ? <div className="h-12 w-24 animate-pulse rounded-lg bg-slate-200" /> : summaryMetrics.avgTrustScore}
            </div>
            {!isLoading && <div className="pb-1 text-[14px] font-semibold text-[#0b1c30]">{summaryMetrics.trustLabel}</div>}
          </div>
        </div>
        <div className="rounded-xl border border-[#c6c6cd] bg-white p-6 shadow-[0_1px_1px_rgba(0,0,0,0.05)]">
          <div className="text-[12px] font-semibold uppercase tracking-[0.6px] text-[#45464d]">Avg Confidence</div>
          <div className="mt-4 text-[48px] font-bold tracking-[-0.96px] text-[#0b1c30]">
            {isLoading ? <div className="h-12 w-24 animate-pulse rounded-lg bg-slate-200" /> : summaryMetrics.avgConfidence}
          </div>
        </div>
        <div className="rounded-xl border border-[#c6c6cd] bg-white p-6 shadow-[0_1px_1px_rgba(0,0,0,0.05)]">
          <div className="text-[12px] font-semibold uppercase tracking-[0.6px] text-[#45464d]">Human Review Required</div>
          <div className="mt-4 flex items-end justify-between">
            <div className="text-[48px] font-bold tracking-[-0.96px] text-[#0b1c30]">
              {isLoading ? <div className="h-12 w-16 animate-pulse rounded-lg bg-slate-200" /> : summaryMetrics.needsReviewCount}
            </div>
            {!isLoading && <div className="pb-1 text-[14px] font-semibold text-rose-700">Attention Needed</div>}
          </div>
        </div>
      </div>

      <div className="mt-8 overflow-hidden rounded-xl border border-[#c6c6cd] bg-white shadow-[0_1px_2px_0_rgba(0,0,0,0.05)]">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-[#c6c6cd]">
            <caption className="sr-only">Reports dashboard table with report status, trust score, and export actions</caption>
            <thead className="bg-[#f8f9ff]">
              <tr>
                {['Analysis ID', 'Incident Type', 'Location', 'Date', 'Trust Score', 'Confidence', 'Status', 'Actions'].map((heading) => (
                  <th key={heading} className="px-6 py-4 text-left text-[12px] font-semibold uppercase tracking-[0.6px] text-[#45464d]">
                    {heading}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-[#c6c6cd] bg-white">
              {isLoading ? (
                Array.from({ length: 3 }).map((_, idx) => (
                  <tr key={`skeleton-row-${idx}`} className="animate-pulse align-middle">
                    <td className="px-6 py-5"><div className="h-4 w-20 rounded-lg bg-slate-200" /></td>
                    <td className="px-6 py-5"><div className="h-4 w-32 rounded-lg bg-slate-200" /></td>
                    <td className="px-6 py-5"><div className="h-4 w-24 rounded-lg bg-slate-200" /></td>
                    <td className="px-6 py-5"><div className="h-4 w-24 rounded-lg bg-slate-200" /></td>
                    <td className="px-6 py-5"><div className="h-8 w-16 rounded-full bg-slate-200" /></td>
                    <td className="px-6 py-5"><div className="h-4 w-12 rounded-lg bg-slate-200" /></td>
                    <td className="px-6 py-5"><div className="h-6 w-24 rounded-full bg-slate-200" /></td>
                    <td className="px-6 py-5"><div className="h-8 w-16 rounded-lg bg-slate-200" /></td>
                  </tr>
                ))
              ) : visibleRows.length > 0 ? (
                visibleRows.map((row) => (
                  <tr key={row.id} className="align-middle hover:bg-slate-50/50">
                    <td className="px-6 py-5 text-[16px] font-semibold text-[#0b1c30]">{row.id}</td>
                    <td className="px-6 py-5">
                      <div className="flex items-center gap-3">
                        <div className="flex h-7 w-7 items-center justify-center rounded-full bg-slate-100 text-[12px] text-slate-700">{row.icon || '⬢'}</div>
                        <span className="text-[14px] text-[#0b1c30]">{row.type}</span>
                      </div>
                    </td>
                    <td className="px-6 py-5 text-[14px] text-[#0b1c30]">{row.location}</td>
                    <td className="px-6 py-5 text-[14px] text-[#0b1c30]">{row.date}</td>
                    <td className="px-6 py-5">
                      <div className="flex items-center gap-2">
                        <GaugeIcon percent={row.trust} />
                        <span className="text-[14px] font-medium text-[#0b1c30]">{row.trust ?? 0}</span>
                      </div>
                    </td>
                    <td className="px-6 py-5 text-[14px] text-[#0b1c30]">{row.confidence}</td>
                    <td className="px-6 py-5">
                      <span className={`inline-flex rounded-full border px-3 py-1 text-[12px] font-semibold ${row.statusTone || 'bg-slate-50 text-slate-700 border-slate-200'}`}>{row.status}</span>
                    </td>
                    <td className="px-6 py-5">
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          title="Download JSON"
                          disabled={exportingId !== null}
                          aria-label={`Download JSON for ${row.id}`}
                          onClick={() => handleDownloadRow(row)}
                          className="rounded-lg border border-[#c6c6cd] p-2 text-slate-700 transition-colors hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-950 focus-visible:ring-offset-2"
                        >
                          {exportingId === `row-json-${row.id}` ? <SpinnerIcon className="h-4 w-4 animate-spin text-slate-700" /> : <DownloadIcon />}
                        </button>
                        <button
                          type="button"
                          title="Export PDF"
                          disabled={exportingId !== null}
                          aria-label={`Export PDF for ${row.id}`}
                          onClick={() => handleExportRowPdf(row)}
                          className="rounded-lg border border-[#c6c6cd] p-2 text-slate-700 transition-colors hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-950 focus-visible:ring-offset-2"
                        >
                          {exportingId === `row-pdf-${row.id}` ? <SpinnerIcon className="h-4 w-4 animate-spin text-slate-700" /> : <DocumentIcon />}
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="8" className="px-6 py-12 text-center text-sm text-[#45464d]">
                    No reports found matching the selected filters.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        <div className="flex items-center justify-between border-t border-[#c6c6cd] bg-[#eff4ff] px-6 py-4 text-[14px] text-[#45464d]">
          <span>Showing {showingStart}-{showingEnd} of {filteredRows.length} loaded reports</span>
          <div className="flex items-center gap-2">
            <button type="button" aria-label="Go to previous page" onClick={() => setCurrentPage((page) => Math.max(1, page - 1))} disabled={safeCurrentPage === 1 || isLoading} className="rounded-lg border border-[#c6c6cd] bg-white px-3 py-1.5 text-[12px] font-semibold text-[#0b1c30] transition-colors disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-950 focus-visible:ring-offset-2">
              Previous
            </button>
            {Array.from({ length: pageCount }, (_, index) => index + 1).map((pageNumber) => (
              <button
                key={pageNumber}
                type="button"
                onClick={() => setCurrentPage(pageNumber)}
                disabled={isLoading}
                aria-label={`Go to page ${pageNumber}`}
                className={`rounded-lg border px-3 py-1.5 text-[12px] font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-950 focus-visible:ring-offset-2 ${safeCurrentPage === pageNumber ? 'border-slate-900 bg-slate-950 text-white' : 'border-[#c6c6cd] bg-white text-[#0b1c30]'}`}
              >
                {pageNumber}
              </button>
            ))}
            <button type="button" aria-label="Go to next page" onClick={() => setCurrentPage((page) => Math.min(page + 1, pageCount))} disabled={safeCurrentPage === pageCount || isLoading} className="rounded-lg border border-[#c6c6cd] bg-white px-3 py-1.5 text-[12px] font-semibold text-[#0b1c30] transition-colors disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-950 focus-visible:ring-offset-2">
              Next
            </button>
          </div>
        </div>
      </div>

      <div className="mt-6 flex justify-end gap-3">
        <button
          type="button"
          aria-label="Download filtered reports as JSON"
          disabled={exportingId !== null || isLoading}
          onClick={handleDownloadJson}
          className="flex items-center gap-2 rounded-lg border border-[#c6c6cd] bg-white px-5 py-2.5 text-[12px] font-semibold uppercase tracking-[0.6px] text-[#0b1c30] transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-950 focus-visible:ring-offset-2"
        >
          {exportingId === 'dashboard-json' ? (
            <>
              <SpinnerIcon className="h-4 w-4 animate-spin text-slate-700" />
              <span>Downloading...</span>
            </>
          ) : (
            <>
              <DownloadIcon />
              <span>Download JSON</span>
            </>
          )}
        </button>
        <button
          type="button"
          aria-label="Export dashboard as PDF"
          disabled={exportingId !== null || isLoading}
          onClick={handleExportPDF}
          className="flex items-center gap-2 rounded-lg bg-slate-950 px-5 py-2.5 text-[12px] font-semibold uppercase tracking-[0.6px] text-white transition-colors hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-950 focus-visible:ring-offset-2"
        >
          {exportingId === 'dashboard-pdf' ? (
            <>
              <SpinnerIcon />
              <span>Exporting...</span>
            </>
          ) : (
            <>
              <DocumentIcon />
              <span>Export PDF</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}