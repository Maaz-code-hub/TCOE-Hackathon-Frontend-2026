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

function ExportIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-4 w-4">
      <path d="M12 3v10" />
      <path d="m7 8 5-5 5 5" />
      <path d="M4 14v4a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-4" />
    </svg>
  );
}

function ChevronIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-4 w-4">
      <path d="m8 10 4 4 4-4" />
    </svg>
  );
}

function GaugeIcon({ percent }) {
  const radius = 18;
  const circumference = 2 * Math.PI * radius;
  const safePercent = Math.max(0, Math.min(100, Number(percent) || 0));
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

function sanitizeFilename(value) {
  return String(value)
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

export default function ReportsDashboard() {
  // State for status filtering dropdown
  const [selectedStatus, setSelectedStatus] = useState('All');
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [activeStatusIndex, setActiveStatusIndex] = useState(0);
  const dropdownRef = useRef(null);

  const rows = [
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

  // Dynamic filter logic based on selectedStatus state
  const filteredRows = useMemo(() => {
    return rows.filter((row) => {
      if (selectedStatus === 'All') return true;
      return row.status === selectedStatus;
    });
  }, [selectedStatus]);

  useEffect(() => {
    setCurrentPage(1);
  }, [selectedStatus]);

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

  const handleExportPDF = () => {
    exportPdf('reports-dashboard-main', 'SentinAI_Reports_Dashboard.pdf');
  };

  const handleDownloadJson = () => {
    const payload = {
      exportedAt: new Date().toISOString(),
      filter: selectedStatus,
      reports: visibleRows,
    };

    downloadJsonFile('sentinai-reports.json', payload);
  };

  const handleDownloadRow = (row) => {
    downloadJsonFile(`${sanitizeFilename(row.id)}.json`, row);
  };

  const handleExportRowPdf = (row) => {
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
  };

  return (
    <div id="reports-dashboard-main" className="mx-auto flex max-w-7xl flex-col px-8 py-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-[24px] font-semibold tracking-[-0.24px] text-[#0b1c30]">Reports</h1>
          <p className="mt-2 text-[16px] text-[#45464d]">Manage and audit geospatial intelligence findings.</p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2 rounded-lg border border-[#c6c6cd] bg-white px-4 py-2.5 text-[14px] text-[#0b1c30] shadow-sm">
            <span>📅</span>
            <span>July 18 - July 20, 2024</span>
          </div>
          
          {/* Interactive Status Dropdown Filter */}
          <div className="relative" ref={dropdownRef}>
            <button
              type="button"
              aria-label="Filter reports by status"
              aria-expanded={isDropdownOpen}
              aria-haspopup="menu"
              aria-controls="status-filter-menu"
              onClick={() => setIsDropdownOpen((open) => !open)}
              onKeyDown={(event) => {
                if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
                  event.preventDefault();
                  setIsDropdownOpen(true);
                }
              }}
              className="flex items-center gap-2 rounded-lg border border-[#c6c6cd] bg-white px-4 py-2.5 text-[14px] text-[#0b1c30] shadow-sm transition-colors hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-950 focus-visible:ring-offset-2"
            >
              <span>☰</span>
              <span>{selectedStatus === 'All' ? 'All Statuses' : selectedStatus}</span>
              <ChevronIcon />
            </button>

            {isDropdownOpen && (
              <div id="status-filter-menu" role="menu" aria-label="Status filter options" className="absolute right-0 z-20 mt-2 w-52 rounded-lg border border-[#c6c6cd] bg-white py-1 shadow-lg">
                {statusOptions.map((statusOption, index) => (
                  <button
                    key={statusOption}
                    type="button"
                    role="menuitemradio"
                    aria-checked={selectedStatus === statusOption}
                    onClick={() => {
                      setSelectedStatus(statusOption);
                      setIsDropdownOpen(false);
                    }}
                    className={`w-full px-4 py-2 text-left text-[14px] transition-colors hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-950 focus-visible:ring-offset-2 ${
                      selectedStatus === statusOption ? 'bg-slate-50 font-semibold text-slate-900' : 'text-[#45464d]'
                    } ${activeStatusIndex === index ? 'bg-slate-100' : ''}`}
                  >
                    {statusOption === 'All' ? 'All Statuses' : statusOption}
                  </button>
                ))}
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={handleExportPDF}
            className="flex items-center gap-2 rounded-lg bg-slate-950 px-4 py-2.5 text-[12px] font-semibold uppercase tracking-[0.6px] text-white transition-colors hover:bg-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-950 focus-visible:ring-offset-2"
          >
            <DownloadIcon />
            Export PDF
          </button>
        </div>
      </div>

      <div className="mt-8 grid gap-4 lg:grid-cols-4">
        <div className="rounded-[12px] border border-[#c6c6cd] bg-white p-6 shadow-[0_1px_1px_rgba(0,0,0,0.05)]">
          <div className="text-[12px] font-semibold uppercase tracking-[0.6px] text-[#45464d]">Total Reports</div>
          <div className="mt-4 flex items-end gap-3">
            <div className="text-[48px] font-bold tracking-[-0.96px] text-[#0b1c30]">1,284</div>
            <div className="pb-1 text-[14px] font-bold text-emerald-600">+12%</div>
          </div>
        </div>
        <div className="rounded-[12px] border border-[#c6c6cd] bg-white p-6 shadow-[0_1px_1px_rgba(0,0,0,0.05)]">
          <div className="text-[12px] font-semibold uppercase tracking-[0.6px] text-[#45464d]">Avg Trust Score</div>
          <div className="mt-4 flex items-end gap-3">
            <div className="text-[48px] font-bold tracking-[-0.96px] text-[#0b1c30]">91.4%</div>
            <div className="pb-1 text-[14px] font-semibold text-slate-900">High Trust</div>
          </div>
        </div>
        <div className="rounded-[12px] border border-[#c6c6cd] bg-white p-6 shadow-[0_1px_1px_rgba(0,0,0,0.05)]">
          <div className="text-[12px] font-semibold uppercase tracking-[0.6px] text-[#45464d]">Avg Confidence</div>
          <div className="mt-4 text-[48px] font-bold tracking-[-0.96px] text-[#0b1c30]">86.2%</div>
        </div>
        <div className="rounded-[12px] border-l-4 border-[#c6c6cd] bg-white p-6 shadow-[0_1px_1px_rgba(0,0,0,0.05)]">
          <div className="text-[12px] font-semibold uppercase tracking-[0.6px] text-[#45464d]">Human Review Required</div>
          <div className="mt-4 flex items-end justify-between">
            <div className="text-[48px] font-bold tracking-[-0.96px] text-[#0b1c30]">42</div>
            <div className="pb-1 text-[14px] font-semibold text-[#ba1a1a]">Attention Needed</div>
          </div>
        </div>
      </div>

      <div className="mt-8 overflow-hidden rounded-[12px] border border-[#c6c6cd] bg-white shadow-[0_1px_2px_0_rgba(0,0,0,0.05)]">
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
              {visibleRows.length > 0 ? (
                visibleRows.map((row) => (
                  <tr key={row.id} className="align-middle hover:bg-slate-50/50">
                    <td className="px-6 py-5 text-[16px] font-semibold text-slate-900">{row.id}</td>
                    <td className="px-6 py-5">
                      <div className="flex items-center gap-3">
                        <div className="flex h-7 w-7 items-center justify-center rounded-full bg-slate-100 text-[12px] text-slate-700">{row.icon}</div>
                        <span className="text-[14px] text-[#0b1c30]">{row.type}</span>
                      </div>
                    </td>
                    <td className="px-6 py-5 text-[14px] text-[#0b1c30]">{row.location}</td>
                    <td className="px-6 py-5 text-[14px] text-[#0b1c30]">{row.date}</td>
                    <td className="px-6 py-5">
                      <div className="flex items-center gap-2">
                        <GaugeIcon percent={row.trust} />
                        <span className="text-[14px] font-medium text-[#0b1c30]">{row.trust}</span>
                      </div>
                    </td>
                    <td className="px-6 py-5 text-[14px] text-[#0b1c30]">{row.confidence}</td>
                    <td className="px-6 py-5">
                      <span className={`inline-flex rounded-full border px-3 py-1 text-[12px] font-semibold ${row.statusTone}`}>{row.status}</span>
                    </td>
                    <td className="px-6 py-5">
                      <div className="flex items-center gap-2">
                        <button type="button" aria-label={`Download JSON for ${row.id}`} onClick={() => handleDownloadRow(row)} className="rounded-lg border border-[#c6c6cd] p-2 text-slate-700 transition-colors hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-950 focus-visible:ring-offset-2">
                          <DownloadIcon />
                        </button>
                        <button type="button" aria-label={`Export PDF for ${row.id}`} onClick={() => handleExportRowPdf(row)} className="rounded-lg border border-[#c6c6cd] p-2 text-slate-700 transition-colors hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-950 focus-visible:ring-offset-2">
                          <ExportIcon />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="8" className="px-6 py-12 text-center text-sm text-slate-500">
                    No reports found matching the selected status filter.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        <div className="flex items-center justify-between border-t border-[#c6c6cd] bg-[#eff4ff] px-6 py-4 text-[14px] text-[#45464d]">
          <span>Showing {showingStart}-{showingEnd} of {filteredRows.length} loaded reports</span>
          <div className="flex items-center gap-2">
            <button type="button" aria-label="Go to previous page" onClick={() => setCurrentPage((page) => Math.max(1, page - 1))} disabled={safeCurrentPage === 1} className="rounded border border-[#c6c6cd] bg-white px-3 py-1.5 text-[12px] font-semibold text-[#0b1c30] transition-colors disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-950 focus-visible:ring-offset-2">
              Previous
            </button>
            {Array.from({ length: pageCount }, (_, index) => index + 1).map((pageNumber) => (
              <button
                key={pageNumber}
                type="button"
                onClick={() => setCurrentPage(pageNumber)}
                aria-label={`Go to page ${pageNumber}`}
                className={`rounded border px-3 py-1.5 text-[12px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-950 focus-visible:ring-offset-2 ${safeCurrentPage === pageNumber ? 'border-slate-900 bg-slate-950 text-white' : 'border-[#c6c6cd] bg-white text-[#0b1c30]'}`}
              >
                {pageNumber}
              </button>
            ))}
            <button type="button" aria-label="Go to next page" onClick={() => setCurrentPage((page) => Math.min(page + 1, pageCount))} disabled={safeCurrentPage === pageCount} className="rounded border border-[#c6c6cd] bg-white px-3 py-1.5 text-[12px] font-semibold text-[#0b1c30] transition-colors disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-950 focus-visible:ring-offset-2">
              Next
            </button>
          </div>
        </div>
      </div>

      <div className="mt-6 flex justify-end gap-3">
        <button type="button" aria-label="Download filtered reports as JSON" onClick={handleDownloadJson} className="rounded-lg border border-[#c6c6cd] bg-white px-5 py-2.5 text-[12px] font-semibold uppercase tracking-[0.6px] text-[#0b1c30] transition-colors hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-950 focus-visible:ring-offset-2">
          Download JSON
        </button>
        <button
          type="button"
          aria-label="Export dashboard as PDF"
          onClick={handleExportPDF}
          className="rounded-lg bg-slate-950 px-5 py-2.5 text-[12px] font-semibold uppercase tracking-[0.6px] text-white transition-colors hover:bg-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-950 focus-visible:ring-offset-2"
        >
          Export PDF
        </button>
      </div>
    </div>
  );
}