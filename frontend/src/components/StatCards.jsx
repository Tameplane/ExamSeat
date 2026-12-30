import React from 'react';
import { KPI_STATS } from '../data/mockData';

function KpiIcon({ name }) {
  switch (name) {
    case 'users':
      return (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
          <circle cx="9" cy="7" r="4" />
          <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
          <path d="M16 3.13a4 4 0 0 1 0 7.75" />
        </svg>
      );
    case 'building':
      return (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <rect x="4" y="2" width="16" height="20" rx="2" />
          <path d="M9 22v-4h6v4" />
          <path d="M8 6h.01M16 6h.01M12 6h.01M12 10h.01M12 14h.01M16 10h.01M16 14h.01M8 10h.01M8 14h.01" />
        </svg>
      );
    case 'calendar':
      return (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <rect x="3" y="4" width="18" height="18" rx="2" />
          <line x1="16" y1="2" x2="16" y2="6" />
          <line x1="8" y1="2" x2="8" y2="6" />
          <line x1="3" y1="10" x2="21" y2="10" />
        </svg>
      );
    default:
      return (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
          <path d="M9 12l2 2 4-4" />
        </svg>
      );
  }
}

export default function StatCards({
  activeClashCount,
  studentTotal,
  roomTotal,
  invigilatorTotal,
  usingCsvStudents,
  usingCsvRooms,
  usingCsvInvigilators,
}) {
  return (
    <section className="kpi-grid" aria-label="Key metrics">
      {KPI_STATS.map((item) => {
        const isSessions = item.id === 'sessions';
        let displayValue = item.value;
        let sublabel = item.sublabel;
        let deltaText = item.delta;

        if (item.id === 'students' && usingCsvStudents) {
          displayValue = studentTotal.toLocaleString();
          sublabel = 'Loaded from uploaded CSV';
          deltaText = 'CSV active';
        }
        if (item.id === 'rooms' && usingCsvRooms) {
          displayValue = String(roomTotal);
          sublabel = 'Loaded from uploaded CSV';
          deltaText = 'CSV active';
        }
        if (item.id === 'invigilators' && usingCsvInvigilators) {
          displayValue = String(invigilatorTotal);
          sublabel = 'Loaded from uploaded CSV';
          deltaText = 'Auto-assigned';
        }
        if (isSessions && activeClashCount > 0) {
          deltaText = `${activeClashCount} clashes to resolve`;
        }
        const deltaStyle = isSessions && activeClashCount > 0 ? { color: '#fca5a5' } : undefined;

        return (
          <article key={item.id} className="kpi-card">
            <div className="kpi-top">
              <span className="kpi-label">{item.label}</span>
              <span className="kpi-icon-wrap" aria-hidden="true">
                <KpiIcon name={item.icon} />
              </span>
            </div>
            <div className="kpi-value">{displayValue}</div>
            <div className="kpi-foot">
              <span>{sublabel}</span>
              <span className="kpi-delta" style={deltaStyle}>
                {deltaText}
              </span>
            </div>
          </article>
        );
      })}
    </section>
  );
}
