import React, { useState } from 'react';
import { BRANCH_META } from '../data/mockData';

export default function SeatingGrid({
  rooms,
  selectedRoomId,
  onRoomChange,
  plan,
  selectedSeat,
  onSelectSeat,
  highlightedSeatCode,
  expanded = false,
}) {
  const [branchFilter, setBranchFilter] = useState('ALL');
  const { room, grid, allocated, bufferCount, totalCapacity, branchSummary, clashes } = plan;
  const hasClashes = clashes.count > 0;
  const colCount = plan.cols || (grid[0] ? grid[0].length : 6);
  const colNumbers = Array.from({ length: colCount }, (_, i) => i + 1);
  const rowTemplate = { gridTemplateColumns: `28px repeat(${colCount}, minmax(0, 1fr))` };

  return (
    <section
      className={`panel-card ${expanded ? 'grid-expanded' : ''}`}
      aria-label="Step 2: Room Allocation View"
    >
      <div className="seating-toolbar">
        <div>
          <span className="step-tag">Step 2</span>
          <h2 className="panel-title">Room Allocation View</h2>
          <p className="panel-desc">
            {room.name} • {allocated}/{totalCapacity} occupied • {bufferCount} buffer/vacant
          </p>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
          <div className={`status-pill ${hasClashes ? 'red' : 'green'}`}>
            <span className="pulse-dot" />
            {hasClashes ? `${clashes.count} Adjacent Clashes` : 'No Clashes Found'}
          </div>

          <div className="room-select-wrap">
            <select
              className="styled-select"
              value={selectedRoomId}
              onChange={(e) => onRoomChange(e.target.value)}
              aria-label="Select Exam Room"
            >
              {rooms.map((r) => (
                <option key={r.id} value={r.id}>
                  {r.shortLabel}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <div className="legend-row">
        <button
          type="button"
          className={`legend-filter-btn ${branchFilter === 'ALL' ? 'active' : ''}`}
          onClick={() => setBranchFilter('ALL')}
        >
          All ({allocated})
        </button>
        {['CSE', 'ECE', 'ME'].map((branch) => (
          <button
            key={branch}
            type="button"
            className={`legend-filter-btn ${branchFilter === branch ? 'active' : ''}`}
            onClick={() => setBranchFilter(branchFilter === branch ? 'ALL' : branch)}
          >
            <span className={`legend-swatch ${branch.toLowerCase()}`} />
            {branch} ({branchSummary[branch]})
          </button>
        ))}
        <span className="legend-item" style={{ marginLeft: 'auto' }}>
          <span className="legend-swatch buffer" />
          Buffer / Vacant ({bufferCount + plan.vacantCount})
        </span>
      </div>

      <div className="front-desk-bar">Invigilator Desk • Whiteboard Front</div>

      <div className="matrix-scroll">
        <div className="matrix-wrap">
          <div className="matrix-col-headers" style={rowTemplate}>
            <div />
            {colNumbers.map((c) => (
              <div key={c}>Seat {c}</div>
            ))}
          </div>

          {grid.map((rowArr, rIdx) => (
            <div key={rIdx} className="matrix-row" style={rowTemplate}>
              <div className="matrix-row-label">{rowArr[0].rowLabel}</div>
              {rowArr.map((cell) => {
                const isStudent = cell.type === 'student';
                const branchClass = isStudent ? `branch-${cell.student.branch}` : cell.type;
                const isDimmed =
                  branchFilter !== 'ALL' && (!isStudent || cell.student.branch !== branchFilter);
                const isClash = clashes.clashKeys.has(`${cell.row}-${cell.col}`);
                const isSelected = selectedSeat?.seatCode === cell.seatCode;
                const isHighlighted = highlightedSeatCode === cell.seatCode;

                return (
                  <button
                    key={cell.seatCode}
                    type="button"
                    className={`seat-cell ${branchClass} ${isDimmed ? 'dimmed' : ''} ${
                      isClash ? 'clash' : ''
                    } ${isSelected ? 'selected' : ''} ${isHighlighted ? 'highlighted' : ''}`}
                    onClick={() => onSelectSeat(cell)}
                    title={
                      isStudent
                        ? `${cell.seatCode}: ${cell.student.name} (${cell.student.rollNo})`
                        : `${cell.seatCode}: ${cell.type === 'buffer' ? 'Buffer Gap' : 'Vacant Desk'}`
                    }
                  >
                    <span className="seat-code-mini">{cell.seatCode}</span>
                    {isStudent ? (
                      <>
                        <span className="seat-roll">{cell.student.rollNo}</span>
                        <span className="seat-branch-chip">{cell.student.branch}</span>
                      </>
                    ) : (
                      <span className="seat-buffer-label">
                        {cell.type === 'buffer' ? 'Buffer' : 'Vacant'}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          ))}
        </div>
      </div>

      {/* Seat Inspector Popup/Bar */}
      <div className="seat-detail-bar" aria-live="polite">
        {selectedSeat ? (
          selectedSeat.type === 'student' ? (
            <>
              <div className="seat-detail-left">
                <div
                  className="seat-badge-lg"
                  style={{
                    borderColor: BRANCH_META[selectedSeat.student.branch].color,
                    color: BRANCH_META[selectedSeat.student.branch].color,
                  }}
                >
                  {selectedSeat.seatCode}
                </div>
                <div>
                  <div className="seat-detail-name">
                    {selectedSeat.student.name}{' '}
                    <span
                      className={`branch-pill ${selectedSeat.student.branch}`}
                      style={{ marginLeft: 6, verticalAlign: 'middle' }}
                    >
                      {selectedSeat.student.rollNo}
                    </span>
                  </div>
                  <div className="seat-detail-meta">
                    {BRANCH_META[selectedSeat.student.branch].course} • {room.id} • {room.time}
                  </div>
                </div>
              </div>
              <div
                className={`status-pill ${
                  clashes.clashKeys.has(`${selectedSeat.row}-${selectedSeat.col}`) ? 'red' : 'green'
                }`}
              >
                {clashes.clashKeys.has(`${selectedSeat.row}-${selectedSeat.col}`)
                  ? 'Same-branch neighbor detected'
                  : 'Neighbor check passed'}
              </div>
            </>
          ) : (
            <>
              <div className="seat-detail-left">
                <div className="seat-badge-lg" style={{ borderStyle: 'dashed' }}>
                  {selectedSeat.seatCode}
                </div>
                <div>
                  <div className="seat-detail-name">
                    {selectedSeat.type === 'buffer' ? 'Buffer / Spacing Slot' : 'Vacant Seat'}
                  </div>
                  <div className="seat-detail-meta">
                    Reserved empty desk to maintain exam spacing &amp; anti-cheating compliance.
                  </div>
                </div>
              </div>
              <span className="status-pill cyan">Unassigned</span>
            </>
          )
        ) : (
          <div className="seat-detail-meta" style={{ margin: 0 }}>
            Click any seat in the 6×8 matrix above to inspect student roll number, subject code, and neighbor validation.
          </div>
        )}
      </div>
    </section>
  );
}
