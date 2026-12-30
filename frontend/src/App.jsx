import React, { useMemo, useRef, useState } from 'react';
import { ROOMS, generateRoomSeating } from './data/mockData';
import {
  assignInvigilatorsToRooms,
  downloadCsv,
  normalizeInvigilators,
  normalizeRooms,
  normalizeStudents,
  parseCsv,
} from './utils/csv';
import Navbar from './components/Navbar';
import StatCards from './components/StatCards';
import UploadControls from './components/UploadControls';
import SeatingGrid from './components/SeatingGrid';
import SessionDetails from './components/SessionDetails';
import SummaryTable from './components/SummaryTable';
import LookupModal from './components/LookupModal';
import { ExportReportsTab, InvigilationTab, UploadDataTab } from './components/TabViews';

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [uploadedStudents, setUploadedStudents] = useState(null);
  const [uploadedRooms, setUploadedRooms] = useState(null);
  const [uploadedInvigilators, setUploadedInvigilators] = useState(null);
  const [selectedRoomId, setSelectedRoomId] = useState('LH-101');
  const [bufferGap, setBufferGap] = useState('1');
  const [preventSameBranch, setPreventSameBranch] = useState(true);
  const [planVersion, setPlanVersion] = useState(1);
  const [searchQuery, setSearchQuery] = useState('');
  const [studentFile, setStudentFile] = useState({
    name: 'students_sem6_sample.csv',
    meta: 'Default demo data',
  });
  const [roomFile, setRoomFile] = useState({
    name: 'exam_halls_sample.csv',
    meta: '3 rooms (demo)',
  });
  const [invigilatorFile, setInvigilatorFile] = useState({
    name: 'invigilators_sample.csv',
    meta: 'Default demo staff',
  });
  const [selectedSeat, setSelectedSeat] = useState(null);
  const [lookupStudent, setLookupStudent] = useState(null);
  const [highlightedSeatCode, setHighlightedSeatCode] = useState(null);
  const [toasts, setToasts] = useState([]);
  const toastIdRef = useRef(1);

  const baseRooms = uploadedRooms && uploadedRooms.length > 0 ? uploadedRooms : ROOMS;
  const { roomsWithStaff: activeRooms, dutyRoster } = useMemo(() => {
    if (uploadedInvigilators && uploadedInvigilators.length > 0) {
      return assignInvigilatorsToRooms(baseRooms, uploadedInvigilators);
    }
    return { roomsWithStaff: baseRooms, dutyRoster: [] };
  }, [baseRooms, uploadedInvigilators]);

  const pushToast = (title, message, type = 'success') => {
    const id = toastIdRef.current++;
    setToasts((prev) => [...prev.slice(-2), { id, title, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3600);
  };

  // Compute live seating plans for all active rooms so search and summary table stay in sync
  const roomPlans = useMemo(() => {
    const map = {};
    let offset = 0;
    activeRooms.forEach((r) => {
      const plan = generateRoomSeating(r, {
        bufferGap,
        preventSameBranch,
        seed: planVersion,
        customStudents: uploadedStudents,
        roomOffset: offset,
      });
      map[r.id] = plan;
      offset += plan.allocated;
    });
    return map;
  }, [activeRooms, uploadedStudents, bufferGap, preventSameBranch, planVersion]);

  const activePlan = roomPlans[selectedRoomId] || roomPlans[activeRooms[0].id];

  const allStudents = useMemo(() => {
    const list = [];
    Object.values(roomPlans).forEach((plan) => {
      plan.grid.flat().forEach((cell) => {
        if (cell.type === 'student' && cell.student) {
          list.push(cell.student);
        }
      });
    });
    return list;
  }, [roomPlans]);

  const handleRoomChange = (roomId) => {
    setSelectedRoomId(roomId);
    setSelectedSeat(null);
    setHighlightedSeatCode(null);
  };

  const handleGenerate = () => {
    const nextVersion = planVersion + 1;
    setPlanVersion(nextVersion);
    setSelectedSeat(null);
    setHighlightedSeatCode(null);

    if (preventSameBranch) {
      pushToast(
        `Seating Plan v${nextVersion}.0 Updated`,
        `Allocated ${activeRooms.length} exam rooms with no same-branch adjacent seats.`,
        'success'
      );
    } else {
      pushToast(
        `Sequential Plan v${nextVersion}.0 Generated`,
        'Same-branch protection is OFF — adjacent clashes are highlighted in red.',
        'warn'
      );
    }
  };

  const handleBufferChange = (val) => {
    setBufferGap(val);
    setSelectedSeat(null);
    pushToast('Buffer Rule Updated', 'Seating matrix refreshed with updated desk spacing.', 'info');
  };

  const handlePreventToggle = (checked) => {
    setPreventSameBranch(checked);
    setSelectedSeat(null);
    pushToast(
      checked ? 'Branch Isolation Enabled' : 'Branch Isolation Disabled',
      checked
        ? 'Re-allocated matrix so no same-branch students sit adjacently.'
        : 'Showing sequential packing so you can compare clash detection.',
      checked ? 'success' : 'warn'
    );
  };

  const handleJumpToSeat = (student) => {
    setLookupStudent(null);
    setActiveTab('dashboard');
    setSelectedRoomId(student.roomId);
    setHighlightedSeatCode(student.seatCode);
    setSearchQuery('');

    const targetPlan = roomPlans[student.roomId];
    const targetCell = targetPlan?.grid.flat().find((c) => c.seatCode === student.seatCode) || null;
    setSelectedSeat(targetCell);

    pushToast(
      `Located ${student.rollNo}`,
      `Highlighting Seat ${student.seatCode} in ${student.roomId}.`,
      'info'
    );

    setTimeout(() => {
      setHighlightedSeatCode(null);
    }, 4500);
  };

  const handleStudentFile = (info) => {
    if (info.text) {
      const { rows } = parseCsv(info.text);
      const parsed = normalizeStudents(rows);
      if (parsed.length > 0) {
        setUploadedStudents(parsed);
        setStudentFile({ name: info.name, meta: `${parsed.length} students loaded` });
        setPlanVersion((v) => v + 1);
        setSelectedSeat(null);
        pushToast('Student CSV Loaded', `Parsed ${parsed.length} students from ${info.name}.`, 'success');
        return;
      }
      pushToast(
        'Could Not Parse CSV',
        'Expected columns: RollNo, Name, Branch, Semester, CourseCode.',
        'warn'
      );
      return;
    }
    setUploadedStudents(null);
    setStudentFile(info);
    pushToast('Sample Data Restored', 'Using default demo student list.', 'info');
  };

  const handleRoomFile = (info) => {
    if (info.text) {
      const { rows } = parseCsv(info.text);
      const parsed = normalizeRooms(rows);
      if (parsed.length > 0) {
        setUploadedRooms(parsed);
        setSelectedRoomId(parsed[0].id);
        setRoomFile({ name: info.name, meta: `${parsed.length} rooms loaded` });
        setPlanVersion((v) => v + 1);
        setSelectedSeat(null);
        pushToast('Room CSV Loaded', `Loaded ${parsed.length} exam rooms from ${info.name}.`, 'success');
        return;
      }
      pushToast(
        'Could Not Parse CSV',
        'Expected columns: RoomID, Building, Floor, Rows, SeatsPerRow, TotalCapacity.',
        'warn'
      );
      return;
    }
    setUploadedRooms(null);
    setRoomFile(info);
    pushToast('Sample Rooms Restored', 'Using default demo rooms.', 'info');
  };

  const handleDownloadRoomCsv = () => {
    const rows = activePlan.grid
      .flat()
      .filter((c) => c.type === 'student' && c.student)
      .map((c) => ({
        Room: activePlan.room.id,
        Seat: c.seatCode,
        RollNo: c.student.rollNo,
        Name: c.student.name,
        Branch: c.student.branch,
        Course: c.student.shortCourse || c.student.course,
        SessionTime: activePlan.room.time,
      }));
    const safeRoom = activePlan.room.id.replace(/\s+/g, '_');
    downloadCsv(
      `${safeRoom}_seat_list.csv`,
      ['Room', 'Seat', 'RollNo', 'Name', 'Branch', 'Course', 'SessionTime'],
      rows
    );
    pushToast('CSV Downloaded', `Saved ${safeRoom}_seat_list.csv (${rows.length} rows).`, 'success');
  };

  const handleDownloadConflictCsv = () => {
    const rows = activeRooms.map((r) => {
      const p = roomPlans[r.id];
      return {
        Room: r.id,
        Capacity: p.totalCapacity,
        Allocated: p.allocated,
        CSE: p.branchSummary.CSE,
        ECE: p.branchSummary.ECE,
        ME: p.branchSummary.ME,
        AdjacentClashes: p.clashes.count,
        Status: p.clashes.count === 0 ? 'No Clashes' : 'Clashes Found',
      };
    });
    downloadCsv(
      'conflict_check_report.csv',
      ['Room', 'Capacity', 'Allocated', 'CSE', 'ECE', 'ME', 'AdjacentClashes', 'Status'],
      rows
    );
    pushToast('Conflict Report Downloaded', `Saved conflict_check_report.csv (${rows.length} rooms).`, 'success');
  };

  const handleInvigilatorFile = (info) => {
    if (info.text) {
      const { rows } = parseCsv(info.text);
      const parsed = normalizeInvigilators(rows);
      if (parsed.length > 0) {
        setUploadedInvigilators(parsed);
        setInvigilatorFile({ name: info.name, meta: `${parsed.length} faculty loaded` });
        setPlanVersion((v) => v + 1);
        pushToast(
          'Invigilators Assigned',
          `Auto-assigned ${parsed.length} faculty from ${info.name} across ${baseRooms.length} rooms.`,
          'success'
        );
        return;
      }
      pushToast(
        'Could Not Parse CSV',
        'Expected columns: EmpID, Name, Dept, Role, MaxDuties.',
        'warn'
      );
      return;
    }
    setUploadedInvigilators(null);
    setInvigilatorFile(info);
    pushToast('Sample Staff Restored', 'Using default demo invigilators.', 'info');
  };

  const handleDownloadDutyCsv = (roster) => {
    downloadCsv(
      'invigilation_duty_roster.csv',
      ['empId', 'name', 'dept', 'room', 'shift', 'date', 'role', 'duties', 'status'],
      roster
    );
    pushToast('Duty Sheet Downloaded', `Saved invigilation_duty_roster.csv (${roster.length} rows).`, 'success');
  };

  const handlePrint = (label) => {
    pushToast('Opening Print Preview', `Use "Save as PDF" in your browser dialog for ${label}.`, 'info');
    setTimeout(() => window.print(), 250);
  };

  const uploadProps = {
    studentFile,
    roomFile,
    invigilatorFile,
    onStudentFileChange: handleStudentFile,
    onRoomFileChange: handleRoomFile,
    onInvigilatorFileChange: handleInvigilatorFile,
    bufferGap,
    onBufferGapChange: handleBufferChange,
    preventSameBranch,
    onPreventSameBranchChange: handlePreventToggle,
    onGenerate: handleGenerate,
    planVersion,
    allocatedCount: activePlan.allocated,
    bufferCount: activePlan.bufferCount,
  };

  return (
    <div className="app-shell">
      <Navbar
        activeTab={activeTab}
        onTabChange={setActiveTab}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        allStudents={allStudents}
        rooms={activeRooms}
        onSelectStudent={(stu) => setLookupStudent(stu)}
        onSelectRoom={(roomId) => {
          handleRoomChange(roomId);
          setActiveTab('dashboard');
          setSearchQuery('');
          pushToast('Switched Room', `Viewing live 6×8 seating matrix for ${roomId}.`, 'info');
        }}
      />

      <main className="main-container">
        {activeTab === 'dashboard' && (
          <>
            <div className="page-header">
              <div>
                <h1 className="page-title">Exam Timetabling &amp; Seating Planner</h1>
                <p className="page-subtitle">
                  Mid-Semester Exams • May 2026 {uploadedStudents ? `• ${uploadedStudents.length} CSV students loaded` : ''}
                </p>
              </div>
              <div className={`status-pill ${activePlan.clashes.count > 0 ? 'red' : 'green'}`}>
                <span className="pulse-dot" />
                {activePlan.clashes.count > 0
                  ? `${activePlan.clashes.count} Clashes in ${selectedRoomId}`
                  : 'No Clashes Found'}
              </div>
            </div>

            <StatCards
              activeClashCount={activePlan.clashes.count}
              studentTotal={uploadedStudents?.length || 1420}
              roomTotal={activeRooms.length}
              invigilatorTotal={uploadedInvigilators?.length || 32}
              usingCsvStudents={Boolean(uploadedStudents)}
              usingCsvRooms={Boolean(uploadedRooms)}
              usingCsvInvigilators={Boolean(uploadedInvigilators)}
            />

            <div className="workspace-grid">
              <UploadControls {...uploadProps} />

              <SeatingGrid
                rooms={activeRooms}
                selectedRoomId={activePlan.room.id}
                onRoomChange={handleRoomChange}
                plan={activePlan}
                selectedSeat={selectedSeat}
                onSelectSeat={setSelectedSeat}
                highlightedSeatCode={highlightedSeatCode}
              />

              <SessionDetails
                room={activePlan.room}
                allocated={activePlan.allocated}
                totalCapacity={activePlan.totalCapacity}
                onPrint={handlePrint}
                onDownloadCsv={handleDownloadRoomCsv}
              />
            </div>

            <SummaryTable
              rooms={activeRooms}
              activeRoomId={activePlan.room.id}
              roomPlans={roomPlans}
              onSelectRoom={(roomId) => {
                handleRoomChange(roomId);
                pushToast('Room Loaded', `Switched seating view to ${roomId}.`, 'info');
              }}
            />
          </>
        )}

        {activeTab === 'upload' && (
          <UploadDataTab
            {...uploadProps}
            previewStudents={uploadedStudents}
            totalStudentCount={uploadedStudents?.length || 1420}
            usingCsvStudents={Boolean(uploadedStudents)}
          />
        )}

        {activeTab === 'matrix' && (
          <>
            <div className="page-header">
              <div>
                <h1 className="page-title">Seating Matrix View</h1>
                <p className="page-subtitle">
                  Full-width view of the selected exam hall seating arrangement.
                </p>
              </div>
              <div className="filter-pills">
                {activeRooms.map((r) => (
                  <button
                    key={r.id}
                    type="button"
                    className={`filter-pill ${activePlan.room.id === r.id ? 'active' : ''}`}
                    onClick={() => handleRoomChange(r.id)}
                  >
                    {r.id}
                  </button>
                ))}
              </div>
            </div>

            <SeatingGrid
              rooms={activeRooms}
              selectedRoomId={activePlan.room.id}
              onRoomChange={handleRoomChange}
              plan={activePlan}
              selectedSeat={selectedSeat}
              onSelectSeat={setSelectedSeat}
              highlightedSeatCode={highlightedSeatCode}
              expanded
            />
          </>
        )}

        {activeTab === 'invigilation' && (
          <InvigilationTab
            dutyRoster={dutyRoster}
            usingCsvInvigilators={Boolean(uploadedInvigilators)}
            onDownloadDutyCsv={handleDownloadDutyCsv}
          />
        )}

        {activeTab === 'export' && (
          <ExportReportsTab
            onDownloadCsv={handleDownloadRoomCsv}
            onDownloadConflictCsv={handleDownloadConflictCsv}
            onPrint={handlePrint}
            activeRoomId={activePlan.room.id}
          />
        )}
      </main>

      <footer className="app-footer">
        ExamSeatManager v1.0 &bull; Designed and Developed by <strong>Team DataForge</strong>
      </footer>

      <LookupModal
        student={lookupStudent}
        onClose={() => setLookupStudent(null)}
        onJumpToSeat={handleJumpToSeat}
      />

      {/* Toast Notifications */}
      <div className="toast-container" aria-live="polite">
        {toasts.map((t) => (
          <div key={t.id} className={`toast-item ${t.type}`}>
            <span className="toast-icon">{t.type === 'warn' ? '!' : t.type === 'info' ? 'i' : '✓'}</span>
            <div>
              <div className="toast-title">{t.title}</div>
              <div className="toast-msg">{t.message}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
