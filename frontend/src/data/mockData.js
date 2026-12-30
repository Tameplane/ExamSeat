export const ROWS = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'];
export const COLS = [1, 2, 3, 4, 5, 6];

export const BRANCH_META = {
  CSE: {
    code: 'CSE',
    name: 'Computer Science & Engg.',
    course: 'CS301 • Data Structures & Algorithms',
    shortCourse: 'CS301',
    color: '#00C8E6',
  },
  ECE: {
    code: 'ECE',
    name: 'Electronics & Comm.',
    course: 'EC304 • Digital Signal Processing',
    shortCourse: 'EC304',
  color: '#F59E0B',
  },
  ME: {
    code: 'ME',
    name: 'Mechanical Engineering',
    course: 'ME302 • Thermodynamics & Fluids',
    shortCourse: 'ME302',
    color: '#A78BFA',
  },
};

export const KPI_STATS = [
  {
    id: 'students',
    label: 'Total Students',
    value: '1,420',
    raw: 1420,
    delta: '+48 vs last term',
    sublabel: 'Across 3 active branches',
    icon: 'users',
  },
  {
    id: 'rooms',
    label: 'Exam Rooms',
    value: '18',
    raw: 18,
    delta: '100% mapped',
    sublabel: '1,680 total desk capacity',
    icon: 'building',
  },
  {
    id: 'sessions',
    label: 'Scheduled Sessions',
    value: '6',
    raw: 6,
    delta: '0 clashes detected',
    sublabel: 'Morning & afternoon slots',
    icon: 'calendar',
  },
  {
    id: 'invigilators',
    label: 'Assigned Invigilators',
    value: '32',
    raw: 32,
    delta: 'All shifts covered',
    sublabel: '1:44 faculty-student ratio',
    icon: 'shield',
  },
];

export const ROOMS = [
  {
    id: 'LH-101',
    name: 'Lecture Hall 101',
    shortLabel: 'LH-101 (Block A • 1st Floor)',
    building: 'Academic Block A',
    floor: '1st Floor',
    capacity: 48,
    sessionName: 'Mid-Semester Examination • Morning',
    sessionCode: 'EXM-2026-M1',
    date: 'Mon, 18 May 2026',
    time: '09:30 AM – 12:30 PM',
    branchCounts: { CSE: 16, ECE: 14, ME: 12 },
    rollOffset: { CSE: 101, ECE: 201, ME: 301 },
    invigilators: [
      {
        name: 'Dr. Kavita Deshmukh',
        role: 'Chief Invigilator',
        dept: 'CSE',
        empId: 'FAC-104',
        phone: '+91 98201 44120',
      },
      {
        name: 'Prof. Rohan Kulkarni',
        role: 'Assistant Invigilator',
        dept: 'ME',
        empId: 'FAC-219',
        phone: '+91 98201 55218',
      },
    ],
  },
  {
    id: 'LH-102',
    name: 'Lecture Hall 102',
    shortLabel: 'LH-102 (Block A • 1st Floor)',
    building: 'Academic Block A',
    floor: '1st Floor',
    capacity: 48,
    sessionName: 'Mid-Semester Examination • Morning',
    sessionCode: 'EXM-2026-M1',
    date: 'Mon, 18 May 2026',
    time: '09:30 AM – 12:30 PM',
    branchCounts: { CSE: 14, ECE: 16, ME: 14 },
    rollOffset: { CSE: 141, ECE: 241, ME: 341 },
    invigilators: [
      {
        name: 'Dr. Arvind Nair',
        role: 'Chief Invigilator',
        dept: 'ECE',
        empId: 'FAC-118',
        phone: '+91 98201 66104',
      },
      {
        name: 'Ms. Neha Chatterjee',
        role: 'Assistant Invigilator',
        dept: 'CSE',
        empId: 'FAC-233',
        phone: '+91 98201 77492',
      },
    ],
  },
  {
    id: 'Seminar Hall 1',
    name: 'Seminar Hall 1',
    shortLabel: 'Seminar Hall 1 (Block C • Ground)',
    building: 'Innovation Block C',
    floor: 'Ground Floor',
    capacity: 48,
    sessionName: 'Mid-Semester Examination • Afternoon',
    sessionCode: 'EXM-2026-A1',
    date: 'Mon, 18 May 2026',
    time: '02:00 PM – 05:00 PM',
    branchCounts: { CSE: 12, ECE: 12, ME: 16 },
    rollOffset: { CSE: 181, ECE: 281, ME: 381 },
    invigilators: [
      {
        name: 'Prof. Sanjay Tiwari',
        role: 'Chief Invigilator',
        dept: 'ME',
        empId: 'FAC-142',
        phone: '+91 98201 88310',
      },
      {
        name: 'Dr. Priya Menon',
        role: 'Assistant Invigilator',
        dept: 'ECE',
        empId: 'FAC-247',
        phone: '+91 98201 99205',
      },
    ],
  },
];

const FIRST_NAMES = [
  'Aarav', 'Ananya', 'Ishaan', 'Diya', 'Kabir', 'Meera', 'Vihaan', 'Riya',
  'Arjun', 'Sneha', 'Aditya', 'Tanvi', 'Rohan', 'Kavya', 'Siddharth', 'Neha',
  'Pranav', 'Pooja', 'Karthik', 'Shruti', 'Dev', 'Aditi', 'Nikhil', 'Sanya',
  'Rahul', 'Maya', 'Yash', 'Isha', 'Harsh', 'Nandini', 'Kunal', 'Aishwarya',
  'Manav', 'Ritika', 'Varun', 'Simran', 'Tushar', 'Divya', 'Akash', 'Bhavna',
  'Gaurav', 'Komal', 'Vivek', 'Sakshi', 'Omkar', 'Pallavi', 'Samarth', 'Trisha',
];

const LAST_NAMES = [
  'Sharma', 'Verma', 'Patel', 'Reddy', 'Nair', 'Iyer', 'Kulkarni', 'Deshmukh',
  'Gupta', 'Mehta', 'Joshi', 'Rao', 'Chatterjee', 'Banerjee', 'Singh', 'Kapoor',
  'Malhotra', 'Menon', 'Bhat', 'Agarwal', 'Choudhary', 'Mishra', 'Tiwari', 'Pandey',
];

function createRng(seed) {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

function shuffle(arr, rng) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rng() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function buildStudentPool(room, seed = 1) {
  const rng = createRng(seed * 97 + room.id.length * 131);
  const branches = ['CSE', 'ECE', 'ME'];
  const pools = {};

  branches.forEach((branch, bIdx) => {
    const count = room.branchCounts[branch];
    const startRoll = room.rollOffset[branch];
    const list = [];
    for (let i = 0; i < count; i += 1) {
      const nameIdx = (i * 7 + bIdx * 11 + room.rollOffset.CSE) % FIRST_NAMES.length;
      const lastIdx = (i * 5 + bIdx * 9 + room.id.charCodeAt(room.id.length - 1)) % LAST_NAMES.length;
      list.push({
        id: `${room.id}-${branch}-${startRoll + i}`,
        rollNo: `24${branch}${startRoll + i}`,
        name: `${FIRST_NAMES[nameIdx]} ${LAST_NAMES[lastIdx]}`,
        branch,
        semester: 'Sem VI',
        course: BRANCH_META[branch].course,
        shortCourse: BRANCH_META[branch].shortCourse,
        roomId: room.id,
        roomName: room.name,
        sessionTime: room.time,
        sessionDate: room.date,
        invigilator: room.invigilators[0].name,
      });
    }
    pools[branch] = shuffle(list, rng);
  });

  return pools;
}

export function isBufferSlot(rowIdx, colIdx, bufferGap) {
  if (bufferGap === '1') {
    // 1-Seat Staggered Gap (~33% buffer slots, clean diagonal rhythm)
    return (rowIdx + colIdx) % 3 === 2;
  }
  if (bufferGap === '2') {
    // Alternating Checkerboard (50% buffer slots)
    return (rowIdx + colIdx) % 2 === 1;
  }
  return false;
}

export function countMatrixClashes(grid) {
  const clashKeys = new Set();
  const pairs = [];
  const rowCount = grid.length;
  const colCount = rowCount > 0 ? grid[0].length : 0;

  for (let r = 0; r < rowCount; r += 1) {
    for (let c = 0; c < colCount; c += 1) {
      const cell = grid[r][c];
      if (!cell || cell.type !== 'student') continue;
      const neighbors = [
        [r, c + 1],
        [r + 1, c],
      ];
      for (const [nr, nc] of neighbors) {
        if (nr < rowCount && nc < colCount) {
          const other = grid[nr][nc];
          if (other && other.type === 'student' && other.student.branch === cell.student.branch) {
            clashKeys.add(`${r}-${c}`);
            clashKeys.add(`${nr}-${nc}`);
            pairs.push([cell.seatCode, other.seatCode, cell.student.branch]);
          }
        }
      }
    }
  }
  return { clashKeys, pairs, count: pairs.length };
}

function rowLetter(idx) {
  return String.fromCharCode(65 + idx);
}

export function generateRoomSeating(roomOrId, options = {}) {
  const {
    bufferGap = '1',
    preventSameBranch = true,
    seed = 1,
    customStudents = null,
    roomOffset = 0,
  } = options;

  const room =
    typeof roomOrId === 'object' && roomOrId !== null
      ? roomOrId
      : ROOMS.find((r) => r.id === roomOrId) || ROOMS[0];

  const rowCount = room.rows || ROWS.length;
  const colCount = room.cols || COLS.length;
  const rng = createRng(seed * 313 + (preventSameBranch ? 17 : 53) + Number(bufferGap) * 19);

  let pools = { CSE: [], ECE: [], ME: [] };
  if (customStudents && customStudents.length > 0) {
    const slice = customStudents.slice(roomOffset);
    const source = slice.length > 0 ? slice : customStudents;
    source.forEach((stu) => {
      const b = ['CSE', 'ECE', 'ME'].includes(stu.branch) ? stu.branch : 'CSE';
      pools[b].push({
        ...stu,
        course: BRANCH_META[b]?.course || stu.shortCourse,
        roomId: room.id,
        roomName: room.name,
        sessionTime: room.time,
        sessionDate: room.date,
        invigilator: room.invigilators?.[0]?.name || 'Dr. Kavita Deshmukh',
      });
    });
    ['CSE', 'ECE', 'ME'].forEach((b) => {
      pools[b] = shuffle(pools[b], rng);
    });
  } else {
    const fallbackRoom = room.branchCounts ? room : ROOMS[0];
    pools = buildStudentPool(fallbackRoom, seed);
    ['CSE', 'ECE', 'ME'].forEach((b) => {
      pools[b] = pools[b].map((s) => ({
        ...s,
        roomId: room.id,
        roomName: room.name,
        sessionTime: room.time,
        sessionDate: room.date,
        invigilator: room.invigilators?.[0]?.name || s.invigilator,
      }));
    });
  }

  const grid = Array.from({ length: rowCount }, (_, r) =>
    Array.from({ length: colCount }, (_, c) => {
      const rLabel = rowLetter(r);
      const seatCode = `${rLabel}-${String(c + 1).padStart(2, '0')}`;
      return {
        row: r,
        col: c,
        rowLabel: rLabel,
        colLabel: c + 1,
        seatCode,
        type: isBufferSlot(r, c, bufferGap) ? 'buffer' : 'vacant',
        student: null,
      };
    })
  );

  // Greedy placement avoiding same-branch orthogonal neighbors
  if (preventSameBranch) {
    for (let r = 0; r < rowCount; r += 1) {
      for (let c = 0; c < colCount; c += 1) {
        const cell = grid[r][c];
        if (cell.type === 'buffer') continue;

        const forbidden = new Set();
        const dirs = [
          [-1, 0],
          [1, 0],
          [0, -1],
          [0, 1],
        ];
        for (const [dr, dc] of dirs) {
          const nr = r + dr;
          const nc = c + dc;
          if (nr >= 0 && nr < rowCount && nc >= 0 && nc < colCount) {
            const adj = grid[nr][nc];
            if (adj && adj.type === 'student') {
              forbidden.add(adj.student.branch);
            }
          }
        }

        const candidates = ['CSE', 'ECE', 'ME']
          .filter((b) => pools[b].length > 0 && !forbidden.has(b))
          .sort((a, b) => pools[b].length - pools[a].length || rng() - 0.5);

        if (candidates.length > 0) {
          const chosenBranch = candidates[0];
          const student = pools[chosenBranch].shift();
          cell.type = 'student';
          cell.student = { ...student, seatCode: cell.seatCode };
        }
      }
    }
  } else {
    const flatStudents = [...pools.CSE, ...pools.ECE, ...pools.ME];
    let idx = 0;
    for (let r = 0; r < rowCount; r += 1) {
      for (let c = 0; c < colCount; c += 1) {
        const cell = grid[r][c];
        if (cell.type === 'buffer') continue;
        if (idx < flatStudents.length) {
          const student = flatStudents[idx++];
          cell.type = 'student';
          cell.student = { ...student, seatCode: cell.seatCode };
        }
      }
    }
  }

  const branchSummary = { CSE: 0, ECE: 0, ME: 0 };
  let allocated = 0;
  let bufferCount = 0;
  let vacantCount = 0;

  grid.flat().forEach((cell) => {
    if (cell.type === 'student') {
      allocated += 1;
      branchSummary[cell.student.branch] += 1;
    } else if (cell.type === 'buffer') {
      bufferCount += 1;
    } else {
      vacantCount += 1;
    }
  });

  const clashes = countMatrixClashes(grid);

  return {
    room,
    grid,
    cols: colCount,
    allocated,
    bufferCount,
    vacantCount,
    totalCapacity: rowCount * colCount,
    branchSummary,
    clashes,
  };
}

export const UPCOMING_SESSIONS = [
  {
    id: 'SES-01',
    room: 'LH-101',
    block: 'Block A • Morning (09:30 AM)',
    date: '18 May 2026',
    capacity: 48,
    allocated: 32,
    composition: { CSE: 11, ECE: 11, ME: 10 },
    invigilator: 'Dr. Kavita Deshmukh',
    status: 'No Clashes Found',
  },
  {
    id: 'SES-02',
    room: 'LH-102',
    block: 'Block A • Morning (09:30 AM)',
    date: '18 May 2026',
    capacity: 48,
    allocated: 32,
    composition: { CSE: 10, ECE: 12, ME: 10 },
    invigilator: 'Dr. Arvind Nair',
    status: 'No Clashes Found',
  },
  {
    id: 'SES-03',
    room: 'Seminar Hall 1',
    block: 'Block C • Afternoon (02:00 PM)',
    date: '18 May 2026',
    capacity: 48,
    allocated: 32,
    composition: { CSE: 9, ECE: 10, ME: 13 },
    invigilator: 'Prof. Sanjay Tiwari',
    status: 'No Clashes Found',
  },
  {
    id: 'SES-04',
    room: 'LH-203',
    block: 'Block B • Morning (09:30 AM)',
    date: '19 May 2026',
    capacity: 60,
    allocated: 48,
    composition: { CSE: 18, ECE: 15, ME: 15 },
    invigilator: 'Prof. Meenakshi Rao',
    status: 'No Clashes Found',
  },
  {
    id: 'SES-05',
    room: 'CAD Lab 2',
    block: 'Block D • Afternoon (02:00 PM)',
    date: '19 May 2026',
    capacity: 40,
    allocated: 30,
    composition: { CSE: 10, ECE: 10, ME: 10 },
    invigilator: 'Dr. Rajeshwar Pillai',
    status: 'No Clashes Found',
  },
  {
    id: 'SES-06',
    room: 'Auditorium Annex',
    block: 'Main Wing • Morning (09:30 AM)',
    date: '20 May 2026',
    capacity: 120,
    allocated: 96,
    composition: { CSE: 34, ECE: 32, ME: 30 },
    invigilator: 'Dr. Sunita Bhosale',
    status: 'No Clashes Found',
  },
];

export const INVIGILATOR_ROSTER = [
  {
    empId: 'FAC-104',
    name: 'Dr. Kavita Deshmukh',
    dept: 'CSE',
    room: 'LH-101',
    shift: 'Morning (09:30 – 12:30)',
    date: '18 May 2026',
    role: 'Chief Invigilator',
    duties: 3,
    status: 'Confirmed',
  },
  {
    empId: 'FAC-219',
    name: 'Prof. Rohan Kulkarni',
    dept: 'ME',
    room: 'LH-101',
    shift: 'Morning (09:30 – 12:30)',
    date: '18 May 2026',
    role: 'Assistant Invigilator',
    duties: 2,
    status: 'Confirmed',
  },
  {
    empId: 'FAC-118',
    name: 'Dr. Arvind Nair',
    dept: 'ECE',
    room: 'LH-102',
    shift: 'Morning (09:30 – 12:30)',
    date: '18 May 2026',
    role: 'Chief Invigilator',
    duties: 3,
    status: 'Confirmed',
  },
  {
    empId: 'FAC-233',
    name: 'Ms. Neha Chatterjee',
    dept: 'CSE',
    room: 'LH-102',
    shift: 'Morning (09:30 – 12:30)',
    date: '18 May 2026',
    role: 'Assistant Invigilator',
    duties: 2,
    status: 'Confirmed',
  },
  {
    empId: 'FAC-142',
    name: 'Prof. Sanjay Tiwari',
    dept: 'ME',
    room: 'Seminar Hall 1',
    shift: 'Afternoon (02:00 – 05:00)',
    date: '18 May 2026',
    role: 'Chief Invigilator',
    duties: 2,
    status: 'Confirmed',
  },
  {
    empId: 'FAC-247',
    name: 'Dr. Priya Menon',
    dept: 'ECE',
    room: 'Seminar Hall 1',
    shift: 'Afternoon (02:00 – 05:00)',
    date: '18 May 2026',
    role: 'Assistant Invigilator',
    duties: 2,
    status: 'Standby Ready',
  },
  {
    empId: 'FAC-161',
    name: 'Prof. Meenakshi Rao',
    dept: 'CSE',
    room: 'LH-203',
    shift: 'Morning (09:30 – 12:30)',
    date: '19 May 2026',
    role: 'Chief Invigilator',
    duties: 3,
    status: 'Confirmed',
  },
  {
    empId: 'FAC-174',
    name: 'Dr. Sunita Bhosale',
    dept: 'ECE',
    room: 'Auditorium Annex',
    shift: 'Morning (09:30 – 12:30)',
    date: '20 May 2026',
    role: 'Floor Supervisor',
    duties: 4,
    status: 'Confirmed',
  },
];

export const EXPORT_REPORTS = [
  {
    id: 'room-pdf',
    title: 'Room Seating Matrix PDF',
    desc: 'Print-ready 6×8 visual desk chart with roll numbers, branch legend, and buffer markings.',
    format: 'PDF',
    size: '1.4 MB',
    updated: 'Just now',
  },
  {
    id: 'door-pdf',
    title: 'Notice Board Door Slip (PDF)',
    desc: 'Single-page room door placard listing roll number ranges, exam timing, and room code.',
    format: 'PDF',
    size: '420 KB',
    updated: 'Just now',
  },
  {
    id: 'student-xlsx',
    title: 'Student Seat Allocation List',
    desc: 'Filterable spreadsheet mapping Roll No, Name, Branch, Course, Room, and Seat ID.',
    format: 'XLSX',
    size: '890 KB',
    updated: '2 mins ago',
  },
  {
    id: 'invigilator-pdf',
    title: 'Invigilation Duty Roster',
    desc: 'Shift-wise faculty assignment sheet with reporting times and contact extensions.',
    format: 'PDF',
    size: '610 KB',
    updated: '14 mins ago',
  },
  {
    id: 'master-csv',
    title: 'Conflict Check Report',
    desc: 'CSV export showing each room, branch count, and whether adjacent seats share a branch.',
    format: 'CSV',
    size: 'Live',
    updated: 'Generated on click',
  },
  {
    id: 'timetable-pdf',
    title: 'Exam Timetable Sheet',
    desc: 'Summary table of exam sessions, room capacities, and buffer seat settings.',
    format: 'PDF',
    size: 'Print',
    updated: 'Opens print dialog',
  },
];

export const SAMPLE_STUDENT_PREVIEW = [
  { rollNo: '24CSE101', name: 'Aarav Sharma', branch: 'CSE', sem: 'VI', course: 'CS301', status: 'Verified' },
  { rollNo: '24ECE201', name: 'Ananya Nair', branch: 'ECE', sem: 'VI', course: 'EC304', status: 'Verified' },
  { rollNo: '24ME301', name: 'Ishaan Kulkarni', branch: 'ME', sem: 'VI', course: 'ME302', status: 'Verified' },
  { rollNo: '24CSE102', name: 'Diya Patel', branch: 'CSE', sem: 'VI', course: 'CS301', status: 'Verified' },
  { rollNo: '24ECE202', name: 'Kabir Verma', branch: 'ECE', sem: 'VI', course: 'EC304', status: 'Verified' },
  { rollNo: '24ME302', name: 'Meera Joshi', branch: 'ME', sem: 'VI', course: 'ME302', status: 'Verified' },
];
