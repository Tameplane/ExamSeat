import React from 'react';
import { BRANCH_META } from '../data/mockData';

export default function LookupModal({ student, onClose, onJumpToSeat }) {
  if (!student) return null;
  const branchInfo = BRANCH_META[student.branch];

  return (
    <div className="modal-backdrop" onClick={onClose} role="dialog" aria-modal="true" aria-label="Student Seat Lookup">
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div>
            <span className="step-tag">Student Seat Lookup</span>
            <h2 className="panel-title" style={{ fontSize: 18 }}>
              {student.name}
            </h2>
            <p className="panel-desc" style={{ fontFamily: 'var(--font-mono)' }}>
              {student.rollNo} • {branchInfo.name}
            </p>
          </div>
          <button type="button" className="modal-close" onClick={onClose} aria-label="Close modal">
            ×
          </button>
        </div>

        <div className="lookup-hero">
          <div>
            <div style={{ fontSize: 11, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
              Assigned Seat
            </div>
            <div className="lookup-seat-big">{student.seatCode}</div>
          </div>
          <div style={{ textAlign: 'right' }}>
            <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--text-main)' }}>{student.roomId}</div>
            <div style={{ fontSize: 11.5, color: 'var(--text-muted)' }}>{student.roomName}</div>
          </div>
        </div>

        <div className="lookup-grid">
          <div className="lookup-kv">
            <div className="lookup-k">Course</div>
            <div className="lookup-v">{student.shortCourse}</div>
          </div>
          <div className="lookup-kv">
            <div className="lookup-k">Branch</div>
            <div className="lookup-v">
              <span className={`branch-pill ${student.branch}`}>{student.branch}</span>
            </div>
          </div>
          <div className="lookup-kv">
            <div className="lookup-k">Session Date</div>
            <div className="lookup-v">{student.sessionDate}</div>
          </div>
          <div className="lookup-kv">
            <div className="lookup-k">Time Slot</div>
            <div className="lookup-v" style={{ fontSize: 12 }}>
              {student.sessionTime}
            </div>
          </div>
          <div className="lookup-kv" style={{ gridColumn: '1 / -1' }}>
            <div className="lookup-k">Chief Invigilator</div>
            <div className="lookup-v">{student.invigilator}</div>
          </div>
        </div>

        <div style={{ display: 'flex', gap: 10 }}>
          <button type="button" className="btn-primary-cyan" onClick={() => onJumpToSeat(student)}>
            Locate Seat in {student.roomId}
          </button>
          <button type="button" className="btn-outline-cyan" onClick={onClose}>
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
