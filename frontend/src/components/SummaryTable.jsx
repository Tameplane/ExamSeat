import React from 'react';
import { UPCOMING_SESSIONS } from '../data/mockData';

export default function SummaryTable({ rooms, activeRoomId, roomPlans, onSelectRoom }) {
  const rows = rooms.length > 0 && roomPlans
    ? UPCOMING_SESSIONS.map((row) => {
        const livePlan = roomPlans[row.room];
        if (livePlan) {
          return {
            ...row,
            capacity: livePlan.totalCapacity,
            allocated: livePlan.allocated,
            composition: livePlan.branchSummary,
            status:
              livePlan.clashes.count > 0
                ? `${livePlan.clashes.count} Clashes Found`
                : 'No Clashes Found',
            hasClash: livePlan.clashes.count > 0,
            isClickable: true,
          };
        }
        return { ...row, hasClash: false, isClickable: false };
      })
    : UPCOMING_SESSIONS.map((row) => ({ ...row, hasClash: false, isClickable: false }));

  return (
    <section className="panel-card" aria-label="Upcoming Sessions and Conflict Status">
      <div className="panel-header" style={{ marginBottom: 12 }}>
        <div>
          <h2 className="panel-title">Upcoming Sessions &amp; Conflict Status</h2>
          <p className="panel-desc">
            Room capacity, allocated students, branch count, and neighbor check results.
          </p>
        </div>
        <span className="status-pill cyan">{rows.length} Sessions</span>
      </div>

      <div className="table-wrap">
        <table className="data-table">
          <thead>
            <tr>
              <th>Room</th>
              <th>Session Date</th>
              <th>Total Capacity</th>
              <th>Allocated Students</th>
              <th>Branch Composition</th>
              <th>Conflict Status</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => {
              const pct = Math.min(100, Math.round((row.allocated / row.capacity) * 100));
              const isClickable = row.isClickable;
              return (
                <tr
                  key={row.id}
                  style={isClickable ? { cursor: 'pointer' } : undefined}
                  onClick={() => isClickable && onSelectRoom(row.room)}
                >
                  <td>
                    <div className="room-cell-name">
                      {row.room}{' '}
                      {row.room === activeRoomId && (
                        <span className="mono-tag" style={{ marginLeft: 6, fontSize: 9.5 }}>
                          VIEWING
                        </span>
                      )}
                    </div>
                    <div className="room-cell-sub">{row.block}</div>
                  </td>
                  <td style={{ color: 'var(--text-muted)', fontFamily: 'var(--font-mono)', fontSize: 12 }}>
                    {row.date}
                  </td>
                  <td style={{ fontFamily: 'var(--font-mono)', fontWeight: 600 }}>
                    {row.capacity} seats
                  </td>
                  <td>
                    <div style={{ fontFamily: 'var(--font-mono)', fontWeight: 700 }}>
                      {row.allocated}{' '}
                      <span style={{ color: 'var(--text-dim)', fontWeight: 500, fontSize: 11.5 }}>
                        ({pct}%)
                      </span>
                    </div>
                    <div className="progress-mini">
                      <div className="progress-mini-fill" style={{ width: `${pct}%` }} />
                    </div>
                  </td>
                  <td>
                    <div className="comp-chips">
                      <span className="branch-pill CSE">CSE {row.composition.CSE}</span>
                      <span className="branch-pill ECE">ECE {row.composition.ECE}</span>
                      <span className="branch-pill ME">ME {row.composition.ME}</span>
                    </div>
                  </td>
                  <td>
                    <span className={`status-pill ${row.hasClash ? 'red' : 'green'}`}>
                      <span className="pulse-dot" />
                      {row.status}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
}
