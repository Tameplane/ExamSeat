import React from 'react';

function getInitials(name) {
  return name
    .replace(/^(Dr\.|Prof\.|Ms\.|Mr\.)\s*/i, '')
    .split(' ')
    .map((p) => p[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();
}

export default function SessionDetails({ room, allocated, totalCapacity, onPrint, onDownloadCsv }) {
  return (
    <aside className="panel-card workspace-right" aria-label="Session Details and Quick Tools">
      <div className="panel-header">
        <div>
          <span className="step-tag">Quick Tools</span>
          <h2 className="panel-title">Session Details</h2>
          <p className="panel-desc">Assigned staff &amp; print-ready exports.</p>
        </div>
      </div>

      <div>
        <div className="session-box">
          <div className="session-code-row">
            <span className="mono-tag">{room.sessionCode}</span>
            <span className="status-pill green" style={{ padding: '3px 8px', fontSize: 10.5 }}>
              Active
            </span>
          </div>
          <div style={{ fontSize: 13.5, fontWeight: 700, marginBottom: 8 }}>{room.sessionName}</div>
          <div className="session-info-line">
            <span className="info-key">Date</span>
            <span className="info-val">{room.date}</span>
          </div>
          <div className="session-info-line">
            <span className="info-key">Time Slot</span>
            <span className="info-val">{room.time}</span>
          </div>
          <div className="session-info-line">
            <span className="info-key">Room</span>
            <span className="info-val">{room.id}</span>
          </div>
          <div className="session-info-line">
            <span className="info-key">Occupancy</span>
            <span className="info-val">
              {allocated} / {totalCapacity} seats
            </span>
          </div>
        </div>
      </div>

      <div>
        <h3 className="section-mini-label">Assigned Invigilators</h3>
        {room.invigilators.map((inv) => (
          <div key={inv.empId} className="invig-card">
            <div className="avatar-circle">{getInitials(inv.name)}</div>
            <div style={{ minWidth: 0 }}>
              <div className="invig-name">{inv.name}</div>
              <div className="invig-role">
                {inv.role} • {inv.dept}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div>
        <h3 className="section-mini-label">Export Documents</h3>
        <button
          type="button"
          className="quick-export-btn"
          onClick={() => onPrint('Seating Matrix')}
        >
          <span className="export-btn-left">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#00C8E6" strokeWidth="2">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
              <polyline points="14 2 14 8 20 8" />
              <path d="M12 18v-6M9 15l3 3 3-3" />
            </svg>
            Print / Save Room PDF
          </span>
          <span className="format-badge">PDF</span>
        </button>

        <button
          type="button"
          className="quick-export-btn"
          onClick={() => onPrint('Door Notice')}
        >
          <span className="export-btn-left">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#00C8E6" strokeWidth="2">
              <rect x="4" y="3" width="16" height="18" rx="2" />
              <line x1="8" y1="7" x2="16" y2="7" />
              <line x1="8" y1="11" x2="16" y2="11" />
              <line x1="8" y1="15" x2="13" y2="15" />
            </svg>
            Print Door Notice (PDF)
          </span>
          <span className="format-badge">PDF</span>
        </button>

        <button
          type="button"
          className="quick-export-btn"
          onClick={onDownloadCsv}
        >
          <span className="export-btn-left">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#4ADE80" strokeWidth="2">
              <rect x="3" y="3" width="18" height="18" rx="2" />
              <line x1="3" y1="9" x2="21" y2="9" />
              <line x1="9" y1="9" x2="9" y2="21" />
            </svg>
            Download Seat List (CSV)
          </span>
          <span className="format-badge xlsx">CSV</span>
        </button>
      </div>
    </aside>
  );
}
