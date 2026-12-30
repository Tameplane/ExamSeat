import React, { useMemo, useRef, useState } from 'react';

const TABS = [
  { id: 'dashboard', label: 'Dashboard' },
  { id: 'upload', label: 'Upload Data' },
  { id: 'matrix', label: 'Seating Matrix' },
  { id: 'invigilation', label: 'Invigilation Duties' },
  { id: 'export', label: 'Export & Reports' },
];

export default function Navbar({
  activeTab,
  onTabChange,
  searchQuery,
  onSearchChange,
  allStudents,
  rooms,
  onSelectStudent,
  onSelectRoom,
}) {
  const [focused, setFocused] = useState(false);
  const inputRef = useRef(null);

  const results = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return { students: [], matchedRooms: [] };

    const students = allStudents
      .filter(
        (s) =>
          s.rollNo.toLowerCase().includes(q) ||
          s.name.toLowerCase().includes(q) ||
          s.branch.toLowerCase().includes(q) ||
          s.seatCode.toLowerCase().includes(q) ||
          s.roomId.toLowerCase().includes(q)
      )
      .slice(0, 5);

    const matchedRooms = rooms
      .filter((r) => r.id.toLowerCase().includes(q) || r.name.toLowerCase().includes(q))
      .slice(0, 3);

    return { students, matchedRooms };
  }, [searchQuery, allStudents, rooms]);

  const hasQuery = searchQuery.trim().length > 0;
  const totalResults = results.students.length + results.matchedRooms.length;

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && hasQuery) {
      if (results.students.length > 0) {
        onSelectStudent(results.students[0]);
        setFocused(false);
      } else if (results.matchedRooms.length > 0) {
        onSelectRoom(results.matchedRooms[0].id);
        setFocused(false);
      }
    } else if (e.key === 'Escape') {
      setFocused(false);
      inputRef.current?.blur();
    }
  };

  return (
    <header className="navbar">
      <div className="navbar-inner">
        <div className="brand-group">
          <div
            className="brand-primary"
            onClick={() => onTabChange('dashboard')}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => e.key === 'Enter' && onTabChange('dashboard')}
          >
            <div className="brand-logo-box" aria-hidden="true">
              {/* Simple SVG Chair + Checkmark Logo */}
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path
                  d="M6 4.5C6 3.67 6.67 3 7.5 3H14.5C15.33 3 16 3.67 16 4.5V12H6V4.5Z"
                  stroke="#00C8E6"
                  strokeWidth="1.8"
                  strokeLinejoin="round"
                />
                <path
                  d="M4.5 12H17.5C18.33 12 19 12.67 19 13.5V15.5H4.5V12Z"
                  fill="rgba(0,200,230,0.18)"
                  stroke="#00C8E6"
                  strokeWidth="1.8"
                  strokeLinejoin="round"
                />
                <path
                  d="M6.5 15.5V20.5M16.5 15.5V20.5"
                  stroke="#94B8CC"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
                <path
                  d="M9 7.8L10.7 9.5L13.8 6.2"
                  stroke="#4ADE80"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <div>
              <div className="brand-title">
                ExamSeat<span>Manager</span>
              </div>
              <div className="brand-subtitle">Timetabling &amp; Seating Planner</div>
            </div>
          </div>

          <div className="brand-divider" aria-hidden="true" />

          <div className="dataforge-mark" title="Designed & Developed by Team DataForge">
            <div className="df-top">
              <svg width="13" height="13" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path d="M8 1L14.5 4.75V11.25L8 15L1.5 11.25V4.75L8 1Z" stroke="#00C8E6" strokeWidth="1.6" />
                <path d="M5.2 8L8 5.4L10.8 8L8 10.6L5.2 8Z" fill="#00C8E6" />
              </svg>
              DATAFORGE
            </div>
            <div className="df-sub">by Team DataForge</div>
          </div>
        </div>

        <nav className="nav-tabs" aria-label="Primary Navigation">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              className={`nav-tab ${activeTab === tab.id ? 'active' : ''}`}
              onClick={() => onTabChange(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </nav>

        <div className="nav-search-wrap">
          <span className="nav-search-icon" aria-hidden="true">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
              <circle cx="11" cy="11" r="7" />
              <line x1="20" y1="20" x2="16.2" y2="16.2" />
            </svg>
          </span>
          <input
            ref={inputRef}
            type="text"
            className="nav-search-input"
            placeholder="Search roll no, room..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            onFocus={() => setFocused(true)}
            onBlur={() => setTimeout(() => setFocused(false), 180)}
            onKeyDown={handleKeyDown}
            aria-label="Search roll number or room"
          />
          {hasQuery && (
            <button
              type="button"
              className="search-clear-btn"
              onClick={() => onSearchChange('')}
              aria-label="Clear search"
            >
              ×
            </button>
          )}

          {focused && hasQuery && (
            <div className="search-dropdown" role="listbox">
              {totalResults === 0 ? (
                <div className="search-empty">
                  No student or room matched “{searchQuery}”.
                  <div style={{ marginTop: 4, opacity: 0.75 }}>Try 24CSE101, 24ECE, or LH-101</div>
                </div>
              ) : (
                <>
                  {results.students.map((stu) => (
                    <button
                      key={stu.id}
                      type="button"
                      className="search-dropdown-item"
                      onMouseDown={() => onSelectStudent(stu)}
                    >
                      <div>
                        <div className="search-item-title">{stu.name}</div>
                        <div className="search-item-sub">
                          {stu.rollNo} • {stu.roomId} • Seat {stu.seatCode}
                        </div>
                      </div>
                      <span className={`branch-pill ${stu.branch}`}>{stu.branch}</span>
                    </button>
                  ))}
                  {results.matchedRooms.map((room) => (
                    <button
                      key={room.id}
                      type="button"
                      className="search-dropdown-item"
                      onMouseDown={() => onSelectRoom(room.id)}
                    >
                      <div>
                        <div className="search-item-title">Open Room: {room.id}</div>
                        <div className="search-item-sub">
                          {room.building} • Cap {room.capacity}
                        </div>
                      </div>
                      <span className="mono-tag">ROOM</span>
                    </button>
                  ))}
                </>
              )}
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
