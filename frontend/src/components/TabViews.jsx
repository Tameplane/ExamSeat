import React, { useState } from 'react';
import { EXPORT_REPORTS, INVIGILATOR_ROSTER, SAMPLE_STUDENT_PREVIEW } from '../data/mockData';
import UploadControls from './UploadControls';

export function UploadDataTab({ previewStudents, totalStudentCount, usingCsvStudents, ...props }) {
  const rowsToShow =
    previewStudents && previewStudents.length > 0 ? previewStudents.slice(0, 10) : SAMPLE_STUDENT_PREVIEW;

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Upload Student &amp; Room Data</h1>
          <p className="page-subtitle">
            Upload CSV files to load students and room capacities directly into the seating planner.
          </p>
        </div>
        <span className="status-pill green">
          <span className="pulse-dot" />
          {usingCsvStudents ? 'Using Uploaded CSV' : 'Using Sample Data'}
        </span>
      </div>

      <div className="two-col-grid">
        <UploadControls {...props} />

        <section className="panel-card">
          <div className="panel-header">
            <div>
              <span className="step-tag">Preview</span>
              <h2 className="panel-title">Student List Preview</h2>
              <p className="panel-desc">
                Showing first {rowsToShow.length} rows {usingCsvStudents ? 'from your uploaded CSV.' : 'from default sample data.'}
              </p>
            </div>
            <span className="mono-tag">{totalStudentCount} students</span>
          </div>

          <div className="table-wrap">
            <table className="data-table" style={{ minWidth: 460 }}>
              <thead>
                <tr>
                  <th>Roll No</th>
                  <th>Student Name</th>
                  <th>Branch</th>
                  <th>Course</th>
                  <th>Check</th>
                </tr>
              </thead>
              <tbody>
                {rowsToShow.map((row) => (
                  <tr key={row.rollNo}>
                    <td style={{ fontFamily: 'var(--font-mono)', fontWeight: 600 }}>{row.rollNo}</td>
                    <td>{row.name}</td>
                    <td>
                      <span className={`branch-pill ${row.branch}`}>{row.branch}</span>
                    </td>
                    <td style={{ fontFamily: 'var(--font-mono)', color: 'var(--text-muted)' }}>
                      {row.shortCourse || row.course}
                    </td>
                    <td>
                      <span className="status-pill green" style={{ padding: '2px 8px', fontSize: 11 }}>
                        {row.status || 'Loaded'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </div>
  );
}

export function InvigilationTab({ dutyRoster, usingCsvInvigilators, onDownloadDutyCsv }) {
  const [shiftFilter, setShiftFilter] = useState('ALL');
  const sourceRoster = dutyRoster && dutyRoster.length > 0 ? dutyRoster : INVIGILATOR_ROSTER;

  const filtered = sourceRoster.filter((inv) => {
    if (shiftFilter === 'MORNING') return inv.shift.toLowerCase().includes('morning') || inv.shift.includes('09:30');
    if (shiftFilter === 'AFTERNOON') return inv.shift.toLowerCase().includes('afternoon') || inv.shift.includes('02:00');
    return true;
  });

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Invigilation Duties</h1>
          <p className="page-subtitle">
            {usingCsvInvigilators
              ? 'Auto-assigned evenly across rooms from your uploaded invigilators CSV.'
              : 'Showing sample duty roster. Upload invigilators.csv in Step 1 to auto-assign your own faculty list.'}
          </p>
        </div>
        <div className="filter-pills">
          {[
            { id: 'ALL', label: `All Shifts (${sourceRoster.length})` },
            { id: 'MORNING', label: 'Morning Slot' },
            { id: 'AFTERNOON', label: 'Afternoon Slot' },
          ].map((f) => (
            <button
              key={f.id}
              type="button"
              className={`filter-pill ${shiftFilter === f.id ? 'active' : ''}`}
              onClick={() => setShiftFilter(f.id)}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      <section className="panel-card">
        <div className="panel-header">
          <div>
            <h2 className="panel-title">Faculty Assignment Schedule</h2>
            <p className="panel-desc">Balanced round-robin allocation (1 Chief + 1 Assistant per room).</p>
          </div>
          <button type="button" className="btn-outline-cyan" onClick={() => onDownloadDutyCsv(sourceRoster)}>
            Download Duty Sheet (CSV)
          </button>
        </div>

        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>Faculty</th>
                <th>Dept</th>
                <th>Assigned Room</th>
                <th>Date &amp; Shift</th>
                <th>Role</th>
                <th>Total Duties</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((inv, idx) => (
                <tr key={`${inv.empId}-${inv.room}-${idx}`}>
                  <td>
                    <div className="room-cell-name">{inv.name}</div>
                    <div className="room-cell-sub">{inv.empId}</div>
                  </td>
                  <td>
                    <span className={`branch-pill ${inv.dept}`}>{inv.dept}</span>
                  </td>
                  <td style={{ fontWeight: 600 }}>{inv.room}</td>
                  <td>
                    <div>{inv.shift}</div>
                    <div className="room-cell-sub">{inv.date}</div>
                  </td>
                  <td style={{ color: 'var(--text-muted)' }}>{inv.role}</td>
                  <td style={{ fontFamily: 'var(--font-mono)', fontWeight: 700 }}>{inv.duties}</td>
                  <td>
                    <span className={`status-pill ${inv.status === 'Confirmed' ? 'green' : 'cyan'}`}>
                      <span className="pulse-dot" />
                      {inv.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

export function ExportReportsTab({ onDownloadCsv, onPrint, onDownloadConflictCsv, activeRoomId }) {
  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Export &amp; Reports</h1>
          <p className="page-subtitle">
            Download seating lists as CSV or open a print-ready view to save as PDF.
          </p>
        </div>
        <button
          type="button"
          className="btn-primary-cyan"
          style={{ width: 'auto', padding: '0 18px' }}
          onClick={onDownloadCsv}
        >
          Download {activeRoomId} Seat List (CSV)
        </button>
      </div>

      <div className="three-col-grid">
        {EXPORT_REPORTS.map((rep) => {
          const isCsv = rep.id === 'student-xlsx' || rep.id === 'master-csv';
          const handleClick = () => {
            if (rep.id === 'master-csv') onDownloadConflictCsv();
            else if (isCsv) onDownloadCsv();
            else onPrint(rep.title);
          };

          return (
            <article key={rep.id} className="report-card">
              <div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
                  <span className={`format-badge ${isCsv ? 'xlsx' : ''}`}>
                    {rep.id === 'student-xlsx' ? 'CSV' : rep.format}
                  </span>
                  <span style={{ fontSize: 11, color: 'var(--text-dim)' }}>{rep.updated}</span>
                </div>
                <h3>{rep.title}</h3>
                <p>{rep.desc}</p>
              </div>
              <button type="button" className="btn-outline-cyan" onClick={handleClick}>
                {isCsv ? 'Download CSV' : 'Print / Save PDF'}
              </button>
            </article>
          );
        })}
      </div>
    </div>
  );
}
