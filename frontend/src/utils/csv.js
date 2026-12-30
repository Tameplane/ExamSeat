// Simple CSV parser that handles headers, trimmed values, and quoted cells.
export function parseCsv(text) {
  const lines = text
    .replace(/\r\n/g, '\n')
    .replace(/\r/g, '\n')
    .split('\n')
    .filter((line) => line.trim() !== '');

  if (lines.length < 2) {
    return { headers: [], rows: [] };
  }

  const parseLine = (line) => {
    const values = [];
    let current = '';
    let inQuotes = false;

    for (let i = 0; i < line.length; i += 1) {
      const ch = line[i];
      if (ch === '"') {
        if (inQuotes && line[i + 1] === '"') {
          current += '"';
          i += 1;
        } else {
          inQuotes = !inQuotes;
        }
      } else if (ch === ',' && !inQuotes) {
        values.push(current.trim());
        current = '';
      } else {
        current += ch;
      }
    }
    values.push(current.trim());
    return values;
  };

  const headers = parseLine(lines[0]);
  const rows = lines.slice(1).map((line) => {
    const cols = parseLine(line);
    const obj = {};
    headers.forEach((h, idx) => {
      obj[h] = cols[idx] ?? '';
    });
    return obj;
  });

  return { headers, rows };
}

export function normalizeStudents(rawRows) {
  return rawRows
    .map((row, idx) => {
      const rollNo = row.RollNo || row.roll_no || row.rollNo || row.Roll || '';
      const name = row.Name || row.name || row.StudentName || '';
      const branchRaw = (row.Branch || row.branch || row.Dept || 'CSE').toUpperCase();
      const branch = ['CSE', 'ECE', 'ME'].includes(branchRaw) ? branchRaw : 'CSE';
      const semester = row.Semester || row.semester || 'VI';
      const shortCourse = row.CourseCode || row.course || row.Subject || `${branch}301`;

      if (!rollNo || !name) return null;
      return {
        id: `csv-${idx}-${rollNo}`,
        rollNo,
        name,
        branch,
        semester: semester.startsWith('Sem') ? semester : `Sem ${semester}`,
        shortCourse,
        course: shortCourse,
      };
    })
    .filter(Boolean);
}

export function normalizeRooms(rawRows) {
  return rawRows
    .map((row, idx) => {
      const id = row.RoomID || row.room_id || row.roomId || row.Room || '';
      if (!id) return null;
      const rows = Number(row.Rows || row.rows) || 8;
      const cols = Number(row.SeatsPerRow || row.cols || row.seats_per_row) || 6;
      const capacity = Number(row.TotalCapacity || row.capacity) || rows * cols;
      const building = row.Building || row.building || 'Academic Block';
      const floor = row.Floor || row.floor || '1st Floor';

      return {
        id,
        name: row.RoomName || row.name || id,
        shortLabel: `${id} (${building} - ${floor})`,
        building,
        floor,
        rows: Math.min(12, Math.max(4, rows)),
        cols: Math.min(10, Math.max(4, cols)),
        capacity,
        sessionName: idx % 2 === 0 ? 'Mid-Sem Exam (Morning)' : 'Mid-Sem Exam (Afternoon)',
        sessionCode: idx % 2 === 0 ? 'EXM-M1' : 'EXM-A1',
        date: '18 May 2026',
        time: idx % 2 === 0 ? '09:30 AM - 12:30 PM' : '02:00 PM - 05:00 PM',
        invigilators: [
          {
            name: idx % 2 === 0 ? 'Dr. Kavita Deshmukh' : 'Dr. Arvind Nair',
            role: 'Chief Invigilator',
            dept: idx % 2 === 0 ? 'CSE' : 'ECE',
            empId: `FAC-${104 + idx * 7}`,
          },
          {
            name: idx % 2 === 0 ? 'Prof. Rohan Kulkarni' : 'Ms. Neha Chatterjee',
            role: 'Assistant Invigilator',
            dept: idx % 2 === 0 ? 'ME' : 'CSE',
            empId: `FAC-${219 + idx * 5}`,
          },
        ],
      };
    })
    .filter(Boolean);
}

export function normalizeInvigilators(rawRows) {
  return rawRows
    .map((row, idx) => {
      const empId = row.EmpID || row.emp_id || row.empId || row.ID || `FAC-${100 + idx}`;
      const name = row.Name || row.name || row.FacultyName || '';
      if (!name) return null;
      const deptRaw = (row.Dept || row.dept || row.Branch || 'CSE').toUpperCase();
      const dept = ['CSE', 'ECE', 'ME'].includes(deptRaw) ? deptRaw : 'CSE';
      const role = row.Role || row.role || 'Assistant Invigilator';
      const maxDuties = Number(row.MaxDuties || row.max_duties || row.Duties) || 3;

      return { empId, name, dept, role, maxDuties };
    })
    .filter(Boolean);
}

// Round-robin auto-assignment: gives each room 2 invigilators while balancing total duties.
export function assignInvigilatorsToRooms(rooms, invigilators) {
  if (!invigilators || invigilators.length === 0) {
    return { roomsWithStaff: rooms, dutyRoster: [] };
  }

  const dutyCount = {};
  invigilators.forEach((inv) => {
    dutyCount[inv.empId] = 0;
  });

  const dutyRoster = [];

  const pickNext = (excludeEmpId) => {
    const candidates = invigilators
      .filter((inv) => inv.empId !== excludeEmpId)
      .sort((a, b) => dutyCount[a.empId] - dutyCount[b.empId]);
    return candidates[0] || invigilators[0];
  };

  const roomsWithStaff = rooms.map((room) => {
    const chief = pickNext(null);
    dutyCount[chief.empId] += 1;

    const assistant = invigilators.length > 1 ? pickNext(chief.empId) : null;
    if (assistant) dutyCount[assistant.empId] += 1;

    const assigned = [
      { ...chief, role: 'Chief Invigilator' },
      ...(assistant ? [{ ...assistant, role: 'Assistant Invigilator' }] : []),
    ];

    assigned.forEach((person) => {
      dutyRoster.push({
        empId: person.empId,
        name: person.name,
        dept: person.dept,
        room: room.id,
        shift: room.time || '09:30 AM - 12:30 PM',
        date: room.date || '18 May 2026',
        role: person.role,
        duties: dutyCount[person.empId],
        status: 'Confirmed',
      });
    });

    return { ...room, invigilators: assigned };
  });

  // Anyone with 0 assigned rooms stays listed as Standby
  invigilators.forEach((inv) => {
    if (dutyCount[inv.empId] === 0) {
      dutyRoster.push({
        empId: inv.empId,
        name: inv.name,
        dept: inv.dept,
        room: 'Standby',
        shift: 'On Call',
        date: rooms[0]?.date || '18 May 2026',
        role: inv.role,
        duties: 0,
        status: 'Standby',
      });
    }
  });

  return { roomsWithStaff, dutyRoster };
}

export function downloadCsv(filename, headers, rows) {
  const escapeCell = (val) => {
    const str = String(val ?? '');
    if (str.includes(',') || str.includes('"') || str.includes('\n')) {
      return `"${str.replace(/"/g, '""')}"`;
    }
    return str;
  };

  const csvLines = [
    headers.map(escapeCell).join(','),
    ...rows.map((r) => headers.map((h) => escapeCell(r[h])).join(',')),
  ];

  const blob = new Blob([csvLines.join('\n')], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
