import { useState, type FormEvent, type ReactNode } from "react";
import { flushSync } from "react-dom";

const paths = {
  seat: "M6 14V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v9M4 14h16v4H4zM6 18v3m12-3v3M9 8l2 2 4-4",
  lock: "M7 10V7a5 5 0 0 1 10 0v3M5 10h14v11H5z",
  search: "M21 21l-4.3-4.3M19 11a8 8 0 1 1-16 0 8 8 0 0 1 16 0Z",
  shield: "M12 22s7-3 7-10V5l-7-3-7 3v7c0 7 7 10 7 10Z",
  cube: "m12 2 8 5v10l-8 5-8-5V7zM4 7l8 5 8-5m-8 5v10",
  check: "m5 12 4 4L19 6",
  download: "M12 3v12m-4-4 4 4 4-4M4 17v4h16v-4",
  refresh: "M20 7v5h-5M20 12a8 8 0 1 0-2 5",
  users:
    "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2m20 0v-2a4 4 0 0 0-3-4M13 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0Zm4-4a4 4 0 0 1 0 8",
  calendar: "M4 5h16v16H4zM8 3v4m8-4v4M4 10h16",
};
function Icon({ name, size = 18 }: { name: keyof typeof paths; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="shrink-0"
    >
      <path d={paths[name]} />
    </svg>
  );
}

type Student = { roll: string; name: string; branch: string; course: string };
type Room = { room: string; rows: number; columns: number; location: string };
type Faculty = { empid: string; name: string; dept: string; role: string };
const sampleRooms: Room[] = [
  { room: "LH-101", rows: 8, columns: 6, location: "Block A • 1st Floor" },
  { room: "LH-102", rows: 6, columns: 6, location: "Block A • 1st Floor" },
  { room: "Seminar Hall 1", rows: 6, columns: 6, location: "Block B • Ground Floor" },
];
const branches = ["CSE", "ECE", "ME"];
const sampleStudents: Student[] = Array.from({ length: 27 }, (_, i) =>
  branches.map((branch, j) => ({
    roll: `24${branch}${100 * (j + 1) + i + 1}`,
    name:
      [
        ["Aarav Sharma", "Diya Patel", "Riya Singh"],
        ["Ananya Nair", "Kabir Verma", "Isha Gupta"],
        ["Ishaan Kulkarni", "Meera Joshi", "Arjun Shah"],
      ][j][i] || `Sample Student ${i * 3 + j + 1}`,
    branch,
    course: ["CS301", "EC304", "ME302"][j],
  })),
)
  .flat()
  .slice(0, 80);
sampleStudents.forEach((student) => {
  const swaps: Record<string, string> = {
    "24CSE101": "24CSE105",
    "24CSE105": "24CSE101",
    "24ECE201": "24ECE213",
    "24ECE213": "24ECE201",
    "24ME301": "24ME311",
    "24ME311": "24ME301",
  };
  student.roll = swaps[student.roll] || student.roll;
});
const sampleFaculty: Faculty[] = [
  "Dr. Kavita Deshmukh",
  "Prof. Rohan Kulkarni",
  "Dr. Arvind Nair",
  "Ms. Neha Chatterjee",
  "Prof. Sanjay Tiwari",
  "Dr. Priya Menon",
].map((name, i) => ({
  name,
  empid: `FAC-${[104, 219, 118, 233, 142, 247][i]}`,
  dept: branches[[0, 2, 1, 0, 2, 1][i]],
  role: i % 2 ? "Assistant Invigilator" : "Chief Invigilator",
}));
const demos = ["24CSE105", "24ECE213", "24ME311"];
const slots = ["Morning", "Afternoon"];
const examDate = "18 May 2026";
const shift = (i: number) => (i % 3 === 2 ? slots[1] : slots[0]);
const time = (i: number) => (shift(i) === slots[0] ? "09:30 AM – 12:30 PM" : "02:00 PM – 05:00 PM");
const seatCode = (i: number, cols: number) =>
  `${String.fromCharCode(65 + Math.floor(i / cols))}-${String((i % cols) + 1).padStart(2, "0")}`;
function allocate(students: Student[], rooms: Room[], gap: number, separate: boolean) {
  const remaining = [...students];
  return rooms.map((room) => {
    const seats: (Student | null)[] = [];
    for (let i = 0; i < room.rows * room.columns; i++) {
      const row = Math.floor(i / room.columns),
        col = i % room.columns;
      const buffer = gap > 0 && (row + col + 1) % (gap === 1 ? 3 : 2) === 0;
      const left = col ? seats[i - 1]?.branch : undefined,
        above = seats[i - room.columns]?.branch;
      const next = separate
        ? remaining.findIndex((s) => s.branch !== left && s.branch !== above)
        : 0;
      seats.push(buffer || next < 0 ? null : (remaining.splice(next, 1)[0] ?? null));
    }
    const clashes = seats.some(
      (s, i) =>
        s &&
        ((i % room.columns !== 0 && s.branch === seats[i - 1]?.branch) ||
          s.branch === seats[i - room.columns]?.branch),
    );
    return { ...room, seats, clashes };
  });
}

const frame = "rounded-2xl border border-line bg-panel";
const field =
  "min-h-11 w-full min-w-0 rounded-lg border border-edge bg-inset px-3 text-sm text-white placeholder:text-muted";
const outline =
  "inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-lg border border-[#087386] bg-[#0b2b3a] px-4 text-sm font-semibold text-cyan hover:bg-[#104054]";
const primary =
  "inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-lg bg-cyan px-5 text-sm font-semibold text-[#05131e] hover:bg-[#46def0]";
const secondary =
  "inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-lg border border-edge bg-inset px-3 text-sm font-semibold text-soft hover:border-cyan hover:text-cyan";
const tabs = [
  "Dashboard",
  "Upload Data",
  "Seating Matrix",
  "Invigilation Duties",
  "Export & Reports",
] as const;
type Tab = (typeof tabs)[number];

function Tag({ children, green = false }: { children: ReactNode; green?: boolean }) {
  return (
    <span
      className={`inline-flex w-fit items-center gap-2 rounded-full border px-2.5 py-0.5 text-xs font-semibold ${green ? "border-[#21694f] bg-[#12382f] text-[#6ef1a1]" : "border-[#087386] bg-[#0d3445] text-cyan"}`}
    >
      {children}
    </span>
  );
}
function Dot() {
  return <span className="size-1.5 rounded-full bg-current" aria-hidden="true" />;
}
function Brand({ subtitle, team = true }: { subtitle: string; team?: boolean }) {
  return (
    <div className="flex shrink-0 items-center gap-2.5">
      <div className="grid size-10 place-items-center rounded-[10px] border border-[#086778] bg-[#0a2936] text-cyan">
        <Icon name="seat" size={21} />
      </div>
      <div>
        <div className="text-[17px] leading-tight font-extrabold tracking-tight">
          Exam<span className="text-cyan">Seat</span>
        </div>
        <div className="text-[12px] leading-tight text-muted">{subtitle}</div>
      </div>
      {team && (
        <div className="ml-1 hidden border-l border-edge pl-3.5 sm:block">
          <div className="flex items-center gap-1.5 text-xs font-extrabold tracking-[.13em]">
            <span className="text-cyan">
              <Icon name="cube" size={13} />
            </span>
            DATAFORGE
          </div>
          <div className="text-xs font-semibold text-cyan">by Team DataForge</div>
        </div>
      )}
    </div>
  );
}
function Heading({
  title,
  detail,
  children,
}: {
  title: string;
  detail: string;
  children?: ReactNode;
}) {
  return (
    <div className="mb-5 flex flex-wrap items-end justify-between gap-4">
      <div>
        <h1 className="text-[23px] font-bold tracking-tight">{title}</h1>
        <p className="mt-0.5 text-sm text-soft">{detail}</p>
      </div>
      {children}
    </div>
  );
}
function Table({ headers, rows }: { headers: string[]; rows: ReactNode[][] }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left text-sm">
        <thead className="bg-inset text-xs tracking-wider text-muted uppercase">
          <tr>
            {headers.map((h) => (
              <th className="px-3 py-3 whitespace-nowrap" scope="col" key={h}>
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i} className="border-t border-line">
              {row.map((cell, j) => (
                <td key={j} className="px-3 py-3.5">
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      {!rows.length && <p className="px-3 py-5 text-sm text-soft">No matching records.</p>}
    </div>
  );
}
const tone = (branch?: string) =>
  branch === "CSE"
    ? "border-[#08788e] bg-[#0d364a] text-[#6deafb]"
    : branch === "ECE"
      ? "border-[#8b6628] bg-[#323025] text-[#ffda78]"
      : branch === "ME"
        ? "border-[#665ca0] bg-[#262c4e] text-[#c7baff]"
        : "border-edge bg-inset text-soft";
function Branch({ value }: { value: string }) {
  return (
    <span className={`rounded-full border px-2 py-0.5 font-mono text-xs ${tone(value)}`}>
      {value}
    </span>
  );
}

function parseCsv(text: string) {
  const lines: string[][] = [];
  let line: string[] = [],
    value = "",
    quoted = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (c === '"') {
      if (quoted && text[i + 1] === '"') {
        value += '"';
        i++;
      } else quoted = !quoted;
    } else if (!quoted && (c === "," || c === "\n")) {
      line.push(value.trim());
      value = "";
      if (c === "\n") {
        lines.push(line);
        line = [];
      }
    } else value += c;
  }
  if (quoted) throw new Error("A quoted value in this file is not closed.");
  lines.push([...line, value.trim()]);
  const headers = (lines.shift() ?? []).map((h) => h.toLowerCase().replace(/[^a-z]/g, ""));
  return lines
    .filter((r) => r.some(Boolean))
    .map((r) => Object.fromEntries(headers.map((h, i) => [h, r[i] || ""])));
}
function download(name: string, rows: (string | number)[][]) {
  const csv = rows
    .map((r) =>
      r
        .map(
          (v) =>
            `"${String(v)
              .replace(/^[=+@\-\t\r]/, "'$&")
              .replaceAll('"', '""')}"`,
        )
        .join(","),
    )
    .join("\r\n");
  const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = `${name}.csv`;
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

type Upload = "students" | "rooms" | "faculty";
const uploadInfo: { type: Upload; label: string; format: string; file: string }[] = [
  {
    type: "students",
    label: "Student Registrations",
    format: "Roll No, Name, Branch, Course",
    file: "students_sem6_sample.csv",
  },
  {
    type: "rooms",
    label: "Room Capacity Matrix",
    format: "Room, Rows, Columns, Location",
    file: "exam_halls_sample.csv",
  },
  {
    type: "faculty",
    label: "Invigilators List",
    format: "EmpID, Name, Dept, Role",
    file: "invigilators_sample.csv",
  },
];
const tips = [
  [
    "Arrive 20 Minutes Early",
    "Reach your exam hall ahead of the slot start time to locate your desk calmly.",
  ],
  [
    "Carry Your College ID",
    "Keep your valid student ID card and admit slip ready for invigilator verification.",
  ],
  [
    "Verify Room Door Notice",
    "Always confirm your seat code against the printed notice posted outside the hall.",
  ],
];

export default function App() {
  const [view, setView] = useState<"student" | "login" | "staff">("student");
  const [tab, setTab] = useState<Tab>("Dashboard");
  const [signedIn, setSignedIn] = useState(false);
  const [roll, setRoll] = useState("");
  const [lookup, setLookup] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loginError, setLoginError] = useState("");
  const [students, setStudents] = useState(sampleStudents);
  const [rooms, setRooms] = useState(sampleRooms);
  const [faculty, setFaculty] = useState(sampleFaculty);
  const [plan, setPlan] = useState(() => allocate(sampleStudents, sampleRooms, 1, true));
  const [roster, setRoster] = useState(sampleFaculty);
  const [files, setFiles] = useState<Partial<Record<Upload, string>>>({});
  const [gap, setGap] = useState(1);
  const [separate, setSeparate] = useState(true);
  const [version, setVersion] = useState(0);
  const [message, setMessage] = useState("");
  const [roomIndex, setRoomIndex] = useState(0);
  const [branchFilter, setBranchFilter] = useState("All");
  const [selectedSeat, setSelectedSeat] = useState<number | null>(null);
  const [shiftFilter, setShiftFilter] = useState("All Shifts");
  const [search, setSearch] = useState("");
  const [searchError, setSearchError] = useState("");
  const [printable, setPrintable] = useState<ReactNode>(null);
  const room = plan[roomIndex];
  const occupied = room.seats.filter(Boolean).length;
  const totalSeated = plan.reduce((sum, r) => sum + r.seats.filter(Boolean).length, 0);
  const allSeats = plan.flatMap((r, ri) =>
    r.seats.flatMap((s, i) => (s ? [{ ...s, room: r, ri, i, seat: seatCode(i, r.columns) }] : [])),
  );
  const match = allSeats.find((s) => s.roll.toUpperCase() === lookup);
  const duties = roster
    .map((f, i) => ({ ...f, ri: Math.floor(i / 2) % plan.length }))
    .filter((f) => shiftFilter === "All Shifts" || shift(f.ri) === shiftFilter);
  const roomDuties = roster.filter((_, i) => Math.floor(i / 2) % plan.length === roomIndex);
  const hasClashes = plan.some((r) => r.clashes);

  function go(next: typeof view) {
    setView(next);
    window.scrollTo(0, 0);
  }
  function switchRoom(i: number) {
    setRoomIndex(i);
    setSelectedSeat(null);
    setBranchFilter("All");
  }
  function login(e: FormEvent) {
    e.preventDefault();
    if (email.trim().toLowerCase() !== "admin@krmu.edu.in" || password !== "admin123") {
      setLoginError("Use the demo staff email and password shown above.");
      return;
    }
    setLoginError("");
    setSignedIn(true);
    setPassword("");
    setShowPassword(false);
    setTab("Dashboard");
    go("staff");
  }
  async function upload(type: Upload, file?: File) {
    if (!file) return;
    try {
      const records = parseCsv(await file.text());
      if (!records.length) throw new Error("This file has no data rows.");
      if (type === "students") {
        const next = records.map((r) => ({
          roll: r.rollno || r.roll || "",
          name: r.name || r.studentname || "",
          branch: (r.branch || "").toUpperCase(),
          course: r.course || "",
        }));
        if (
          next.some((r) => !r.roll || !r.name || !r.branch || !r.course) ||
          new Set(next.map((r) => r.roll.toUpperCase())).size !== next.length
        )
          throw new Error("Include Roll No, Name, Branch, and Course with unique roll numbers.");
        setStudents(next);
      } else if (type === "rooms") {
        const next = records.map((r) => ({
          room: r.room,
          rows: Number(r.rows),
          columns: Number(r.columns),
          location: r.location || "Campus",
        }));
        if (
          next.some(
            (r) =>
              !r.room ||
              !Number.isInteger(r.rows) ||
              r.rows < 1 ||
              r.rows > 26 ||
              !Number.isInteger(r.columns) ||
              r.columns < 1 ||
              r.columns > 12,
          ) ||
          new Set(next.map((r) => r.room.toUpperCase())).size !== next.length
        )
          throw new Error("Use unique room names, 1–26 rows, and 1–12 columns.");
        setRooms(next);
      } else {
        const next = records.map((r) => ({
          empid: r.empid,
          name: r.name,
          dept: r.dept,
          role: r.role,
        }));
        if (
          next.some((r) => !r.empid || !r.name || !r.dept || !r.role) ||
          new Set(next.map((r) => r.empid.toUpperCase())).size !== next.length
        )
          throw new Error("Include EmpID, Name, Dept, and Role with unique IDs.");
        setFaculty(next);
      }
      setFiles((prev) => ({ ...prev, [type]: file.name }));
      setMessage(`${file.name} loaded. Generate a seating plan to apply it.`);
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Could not read the CSV file.");
    }
  }
  function generate() {
    const next = allocate(students, rooms, gap, separate);
    const count = next.reduce((sum, r) => sum + r.seats.filter(Boolean).length, 0);
    setPlan(next);
    setRoster(faculty);
    switchRoom(0);
    setVersion(version + 1);
    setMessage(
      `${count} of ${students.length} students assigned.${count < students.length ? " Add rooms or adjust spacing to seat the remaining students." : ""}`,
    );
  }
  function staffSearch(e: FormEvent) {
    e.preventDefault();
    const query = search.trim().toUpperCase();
    if (!query) return;
    const foundSeat = allSeats.find((s) => s.roll.toUpperCase() === query);
    const foundRoom = plan.findIndex((r) => r.room.toUpperCase().includes(query));
    if (!foundSeat && foundRoom < 0) {
      setSearchError("No matching roll number or room.");
      return;
    }
    setSearchError("");
    switchRoom(foundSeat?.ri ?? foundRoom);
    if (foundSeat) setSelectedSeat(foundSeat.i);
    setTab("Seating Matrix");
  }
  function seatCsv(onlyRoom: boolean) {
    download(onlyRoom ? `${room.room}-seats` : "student-seat-allocations", [
      ["Roll No", "Name", "Branch", "Course", "Room", "Seat ID"],
      ...allSeats
        .filter((s) => !onlyRoom || s.ri === roomIndex)
        .map((s) => [s.roll, s.name, s.branch, s.course, s.room.room, s.seat]),
    ]);
  }
  function printReport(kind: "room" | "duties" | "schedule") {
    const report =
      kind === "room" ? (
        <>
          <h1>Room Seating Matrix — {room.room}</h1>
          <p>
            {room.location} • {examDate} • {time(roomIndex)}
          </p>
          <p className="my-4 text-center font-bold">Invigilator Desk / Front</p>
          <table className="w-full border-collapse">
            {Array.from({ length: room.rows }, (_, row) => (
              <tbody key={row}>
                <tr>
                  {room.seats.slice(row * room.columns, (row + 1) * room.columns).map((s, j) => (
                    <td className="border p-2 text-center" key={j}>
                      {seatCode(row * room.columns + j, room.columns)}
                      <br />
                      {s ? `${s.roll} (${s.branch})` : "Vacant"}
                    </td>
                  ))}
                </tr>
              </tbody>
            ))}
          </table>
        </>
      ) : kind === "duties" ? (
        <>
          <h1>Invigilation Duty Roster</h1>
          <Table
            headers={["Faculty", "Room", "Date", "Shift", "Role"]}
            rows={roster.map((f, i) => {
              const ri = Math.floor(i / 2) % plan.length;
              return [f.name, plan[ri].room, examDate, time(ri), f.role];
            })}
          />
        </>
      ) : (
        <>
          <h1>Exam Timetable Sheet</h1>
          <Table
            headers={["Room", "Date", "Time", "Capacity", "Assigned"]}
            rows={plan.map((r, i) => [
              r.room,
              examDate,
              time(i),
              r.seats.length,
              r.seats.filter(Boolean).length,
            ])}
          />
        </>
      );
    flushSync(() => setPrintable(report));
    window.print();
  }
  const uploadPanel = (
    <section className={`${frame} p-4 lg:p-5`}>
      <Tag>STEP 1</Tag>
      <h2 className="mt-1.5 font-bold">Upload & Seating Rules</h2>
      <p className="mb-4 text-sm text-soft">Upload CSV files and set spacing options.</p>
      <div className="space-y-2.5">
        {uploadInfo.map(({ type, label, format, file }) => (
          <label
            className="relative block cursor-pointer rounded-xl border border-[#21694f] bg-[#102d36] p-3 hover:bg-[#143b43] focus-within:outline-2 focus-within:outline-cyan"
            key={type}
          >
            <input
              aria-label={`Upload ${label} CSV: ${format}`}
              type="file"
              accept=".csv,text/csv"
              className="absolute inset-0 size-full cursor-pointer opacity-0"
              onChange={(e) => {
                void upload(type, e.target.files?.[0]);
                e.target.value = "";
              }}
            />
            <span className="flex items-center gap-2.5">
              <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-[#153e3d] text-[#71eca4]">
                <Icon name="check" />
              </span>
              <span>
                <strong className="block text-sm">{label}</strong>
                <span className="block text-sm text-muted">{format}</span>
              </span>
            </span>
            <span className="mt-2 block break-all border-t border-line pt-2 font-mono text-xs text-[#76e4a6]">
              {files[type] || file}
            </span>
          </label>
        ))}
      </div>
      <label className="mt-4 block border-t border-line pt-3 text-sm text-soft">
        Buffer Seat Gap
        <select
          className={`${field} mt-1`}
          value={gap}
          onChange={(e) => setGap(Number(e.target.value))}
        >
          <option value={1}>1-Seat Staggered Gap</option>
          <option value={2}>Checkerboard Gap</option>
          <option value={0}>No Required Gap</option>
        </select>
      </label>
      <button
        type="button"
        role="switch"
        aria-checked={separate}
        onClick={() => setSeparate(!separate)}
        className="mt-3 flex min-h-14 w-full cursor-pointer items-center justify-between gap-2 rounded-lg border border-line bg-inset px-3 py-2 text-left"
      >
        <span>
          <strong className="block text-sm">Prevent Same-Branch Neighbors</strong>
          <span className="text-sm text-muted">Checks adjacent seats</span>
        </span>
        <span
          className={`flex h-6 w-10 shrink-0 items-center rounded-full p-0.5 ${separate ? "justify-end bg-cyan" : "bg-edge"}`}
        >
          <span className="size-5 rounded-full bg-white" />
        </span>
      </button>
      <button className={`${primary} mt-3 w-full`} onClick={generate}>
        <Icon name="refresh" />
        Generate Seating Plan
      </button>
      <p className="mt-2 text-sm text-muted" role="status">
        {message || `Active plan v1.${version} · ${totalSeated} assigned`}
      </p>
    </section>
  );
  const roomBranches = [...new Set(room.seats.flatMap((s) => (s ? [s.branch] : [])))].sort();
  const seatPanel = (
    <section className={`${frame} min-w-0 p-4 lg:p-5`}>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <Tag>STEP 2</Tag>
          <h2 className="mt-1.5 font-bold">Room Allocation View</h2>
          <p className="text-sm text-soft">
            {room.room} • {occupied}/{room.seats.length} occupied • {room.seats.length - occupied}{" "}
            buffer/vacant
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Tag green={!room.clashes}>
            <Dot />
            {room.clashes ? "Clashes Found" : "No Clashes Found"}
          </Tag>
          <select
            aria-label="Select exam room"
            className={`${field} !w-auto max-w-full`}
            value={roomIndex}
            onChange={(e) => switchRoom(Number(e.target.value))}
          >
            {plan.map((r, i) => (
              <option key={r.room} value={i}>
                {r.room} ({r.location})
              </option>
            ))}
          </select>
        </div>
      </div>
      <div className="mt-3 flex flex-wrap items-center gap-x-2 rounded-lg border border-line bg-inset px-2 text-sm">
        <button
          aria-pressed={branchFilter === "All"}
          className={`min-h-11 cursor-pointer px-2 ${branchFilter === "All" ? "font-bold text-cyan" : "text-soft"}`}
          onClick={() => setBranchFilter("All")}
        >
          All ({occupied})
        </button>
        {roomBranches.map((b) => (
          <button
            aria-pressed={branchFilter === b}
            className={`flex min-h-11 cursor-pointer items-center gap-1.5 px-1 ${branchFilter === b ? "font-bold text-cyan" : "text-soft"}`}
            onClick={() => setBranchFilter(b)}
            key={b}
          >
            <span className={`size-3 rounded-sm border ${tone(b)}`} />
            {b} ({room.seats.filter((s) => s?.branch === b).length})
          </button>
        ))}
        <span className="ml-auto px-2 py-1 text-sm text-muted">
          Buffer / Vacant ({room.seats.length - occupied})
        </span>
      </div>
      <div className="mt-3 rounded-md border-y border-[#15485a] bg-gradient-to-r from-transparent via-[#0e3548] to-transparent py-1.5 text-center text-xs font-bold tracking-[.13em] text-cyan">
        INVIGILATOR DESK • WHITEBOARD FRONT
      </div>
      <div className="overflow-x-auto pt-2">
        <div
          className="grid w-full gap-1.5 text-center"
          style={{
            gridTemplateColumns: `18px repeat(${room.columns}, minmax(70px, 1fr))`,
            minWidth: 18 + room.columns * 76,
          }}
        >
          <span />
          {Array.from({ length: room.columns }, (_, i) => (
            <span key={`col${i}`} className="py-1 font-mono text-xs text-muted">
              Seat {i + 1}
            </span>
          ))}
          {room.seats.map((s, i) => (
            <Seat
              key={i}
              student={s}
              visible={branchFilter === "All" || s?.branch === branchFilter}
              i={i}
              columns={room.columns}
              selected={selectedSeat === i}
              onSelect={() => setSelectedSeat(i)}
            />
          ))}
        </div>
      </div>
      <p
        className="mt-4 rounded-lg border border-edge bg-inset p-3 text-sm text-soft"
        role="status"
      >
        {selectedSeat === null
          ? "Select a seat to view its details."
          : `${seatCode(selectedSeat, room.columns)} · ${room.seats[selectedSeat] ? `${room.seats[selectedSeat]?.roll} • ${room.seats[selectedSeat]?.name} • ${room.seats[selectedSeat]?.course}` : "Buffer / vacant seat"}`}
      </p>
    </section>
  );
  const sessionPanel = (
    <section className={`${frame} p-4 lg:p-5`}>
      <Tag>QUICK TOOLS</Tag>
      <h2 className="mt-1.5 font-bold">Session Details</h2>
      <p className="mb-4 text-sm text-soft">Assigned staff & print-ready exports.</p>
      <div className="space-y-2 rounded-xl border border-line bg-inset p-3">
        <Tag green>Active Session</Tag>
        <h3 className="text-sm font-bold">Mid-Semester Examination • {shift(roomIndex)}</h3>
        {[
          ["Date", examDate],
          ["Time Slot", time(roomIndex)],
          ["Room", room.room],
          ["Occupancy", `${occupied} / ${room.seats.length} seats`],
        ].map(([label, value]) => (
          <div
            key={label}
            className="flex flex-wrap justify-between gap-x-2 border-t border-line pt-1 text-sm"
          >
            <span className="text-muted">{label}</span>
            <strong>{value}</strong>
          </div>
        ))}
      </div>
      <h3 className="mt-4 mb-2 text-xs font-bold tracking-wider text-muted">
        ASSIGNED INVIGILATORS
      </h3>
      {roomDuties.map((f) => (
        <div
          key={f.empid}
          className="mb-2 flex items-center gap-2 rounded-lg border border-line bg-inset p-2"
        >
          <span className="grid size-8 shrink-0 place-items-center rounded-full bg-[#10394a] text-xs font-bold text-cyan">
            {f.name
              .split(" ")
              .slice(-2)
              .map((w) => w[0])
              .join("")}
          </span>
          <div className="text-sm">
            <strong className="block">{f.name}</strong>
            <span className="text-soft">
              {f.role} • {f.dept}
            </span>
          </div>
        </div>
      ))}
      {!roomDuties.length && <p className="mb-2 text-sm text-soft">No invigilators assigned.</p>}
      <h3 className="mt-4 mb-2 text-xs font-bold tracking-wider text-muted">EXPORT DOCUMENTS</h3>
      <button
        className={`${secondary} mb-2 w-full justify-start`}
        onClick={() => printReport("room")}
      >
        <Icon name="download" />
        Print / Save Room PDF
      </button>
      <button className={`${secondary} w-full justify-start`} onClick={() => seatCsv(true)}>
        <Icon name="download" />
        Download Seat List (CSV)
      </button>
    </section>
  );

  return (
    <>
      <div className="flex min-h-screen flex-col bg-base print:hidden">
        <header className="relative z-10 border-b border-line bg-[#0c1521]">
          <div className="mx-auto flex min-h-[72px] max-w-[1490px] flex-wrap items-center justify-between gap-x-5 gap-y-1 px-4 py-3 sm:px-7">
            <Brand
              subtitle={
                view === "student"
                  ? "Student Seat Lookup Portal"
                  : view === "login"
                    ? "Staff Portal Access"
                    : "Timetabling & Seating Planner"
              }
              team={view !== "login"}
            />
            {view === "staff" ? (
              <>
                <nav
                  aria-label="Staff navigation"
                  className="order-last flex w-full flex-wrap gap-x-2 xl:order-0 xl:w-auto"
                >
                  {tabs.map((t) => (
                    <button
                      type="button"
                      key={t}
                      aria-current={tab === t ? "page" : undefined}
                      className={`min-h-11 cursor-pointer border-b-2 px-2.5 text-sm font-semibold ${tab === t ? "border-cyan text-cyan" : "border-transparent text-soft hover:text-white"}`}
                      onClick={() => {
                        setTab(t);
                        setSearchError("");
                      }}
                    >
                      {t}
                    </button>
                  ))}
                </nav>
                <div className="flex flex-wrap items-center gap-2">
                  <form onSubmit={staffSearch} className="relative">
                    <input
                      className={`${field} !rounded-full !pl-9 sm:w-44`}
                      placeholder="Search roll no, room..."
                      aria-label="Search roll number or room"
                      value={search}
                      onChange={(e) => {
                        setSearch(e.target.value);
                        setSearchError("");
                      }}
                    />
                    <button
                      aria-label="Search"
                      className="absolute inset-y-0 left-0 grid w-9 cursor-pointer place-items-center text-muted"
                    >
                      <Icon name="search" size={15} />
                    </button>
                    {searchError && (
                      <span
                        role="status"
                        className="absolute top-full left-0 z-10 mt-1 w-56 rounded-lg border border-edge bg-panel p-2 text-sm"
                      >
                        {searchError}
                      </span>
                    )}
                  </form>
                  <button className={secondary} onClick={() => go("student")}>
                    Student View
                  </button>
                  <button
                    className={secondary}
                    onClick={() => {
                      setSignedIn(false);
                      go("login");
                    }}
                  >
                    Logout
                  </button>
                </div>
              </>
            ) : (
              <button
                className={outline}
                onClick={() => go(view === "login" ? "student" : signedIn ? "staff" : "login")}
              >
                {view === "login" ? (
                  "← Student Seat Lookup"
                ) : (
                  <>
                    <Icon name="lock" size={16} />
                    {signedIn ? "Staff Dashboard" : "Staff Login"}
                  </>
                )}
              </button>
            )}
          </div>
        </header>
        {view === "student" && (
          <>
            <main className="relative isolate flex grow justify-center overflow-hidden bg-[#344358] px-4 pt-[clamp(60px,12vh,124px)] pb-20">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
              >
                <div className="absolute -inset-3 bg-[url('/exam-campus.png')] bg-cover bg-center blur-[5px]" />
                <div className="absolute inset-0 bg-gradient-to-b from-[#0e1f36]/75 via-[#0a1422]/72 to-[#080f1c]/85" />
              </div>
              <div className="w-full max-w-[780px]">
                <div className="text-center">
                  <Tag>
                    <Dot />
                    Mid-Semester Exams • May 2026
                  </Tag>
                  <h1 className="mt-3 text-[clamp(2.15rem,4vw,2.85rem)] leading-tight font-extrabold tracking-[-.035em]">
                    Find Your Exam Seat
                  </h1>
                  <p className="mx-auto mt-2 max-w-[565px] text-base leading-relaxed text-soft">
                    Enter your exact university roll number to view your assigned room, seat code,
                    and exam slot.
                  </p>
                </div>
                <div
                  className={`${frame} mt-6 bg-panel/90 p-4 shadow-xl shadow-black/10 backdrop-blur-sm sm:p-[22px]`}
                >
                  <form
                    className="flex flex-col gap-3 sm:flex-row"
                    onSubmit={(e) => {
                      e.preventDefault();
                      setLookup(roll.trim().toUpperCase());
                    }}
                  >
                    <div className="relative grow">
                      <span className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2 text-muted">
                        <Icon name="search" size={17} />
                      </span>
                      <input
                        className={`${field} !min-h-12 !pl-10 !text-base`}
                        aria-label="University roll number"
                        placeholder="Enter roll number (e.g. 24CSE105)"
                        value={roll}
                        onChange={(e) => {
                          setRoll(e.target.value);
                          setLookup("");
                        }}
                        required
                      />
                    </div>
                    <button className={`${primary} !min-h-12 sm:min-w-[120px]`}>Check Seat</button>
                  </form>
                  <div className="flex flex-wrap items-center gap-x-2 text-sm text-muted">
                    <span>Demo roll numbers:</span>
                    {demos.map((demo) => (
                      <button
                        key={demo}
                        className="inline-flex min-h-11 cursor-pointer items-center"
                        onClick={() => {
                          setRoll(demo);
                          setLookup(demo);
                        }}
                      >
                        <span className="rounded-full border border-edge bg-inset px-2.5 py-0.5 font-mono text-xs font-semibold text-cyan hover:border-cyan">
                          {demo}
                        </span>
                      </button>
                    ))}
                  </div>
                  <p className="flex items-start gap-2 text-sm text-muted">
                    <Icon name="shield" size={15} />
                    Exact roll-number lookup only. This frontend demo uses sample records.
                  </p>
                  {lookup && (
                    <div className="mt-4 rounded-xl border border-edge bg-inset p-4" role="status">
                      {match ? (
                        <>
                          <Tag green>
                            <Dot />
                            Seat Assigned
                          </Tag>
                          <h2 className="mt-2 font-bold">
                            {match.name} · {match.roll}
                          </h2>
                          <dl className="mt-3 grid gap-3 text-sm sm:grid-cols-3">
                            {[
                              ["Room", match.room.room],
                              ["Seat Code", match.seat],
                              ["Exam Slot", `${examDate} · ${time(match.ri)}`],
                            ].map(([name, value]) => (
                              <div key={name}>
                                <dt className="text-muted">{name}</dt>
                                <dd className="font-semibold">{value}</dd>
                              </div>
                            ))}
                          </dl>
                          <p className="mt-2 text-sm text-soft">{match.room.location}</p>
                        </>
                      ) : (
                        <p className="text-sm text-soft">
                          No seat found for <strong>{lookup}</strong>. Check your roll number or try
                          a demo number.
                        </p>
                      )}
                    </div>
                  )}
                </div>
                <section
                  aria-label="Exam day reminders"
                  className="mt-12 grid gap-3.5 sm:mt-[82px] sm:grid-cols-3"
                >
                  {tips.map(([title, detail], i) => (
                    <article
                      className="rounded-xl border border-line bg-panel/90 p-[18px] backdrop-blur-sm"
                      key={title}
                    >
                      <div className="font-mono text-xs font-semibold text-cyan">0{i + 1}</div>
                      <h2 className="mt-1 text-sm font-bold">{title}</h2>
                      <p className="mt-1 text-sm leading-[1.42] text-soft">{detail}</p>
                    </article>
                  ))}
                </section>
              </div>
            </main>
            <footer className="border-t border-line bg-[#0c1521] px-4 py-3 text-center text-sm text-muted">
              ExamSeat v1.0 • Designed and Developed by{" "}
              <strong className="text-cyan">Team DataForge</strong>
            </footer>
          </>
        )}
        {view === "login" && (
          <main className="grid grow place-items-center bg-gradient-to-b from-base to-[#0c192a] px-4 py-10">
            <section
              className={`${frame} w-full max-w-[440px] p-6 shadow-xl shadow-black/10 sm:p-7`}
            >
              <Tag>RESTRICTED ACCESS</Tag>
              <h1 className="mt-2 text-2xl font-bold tracking-tight">Exam Staff Login</h1>
              <p className="mt-1 text-sm text-soft">
                Sign in to upload registrations, generate seating plans, assign invigilators, and
                export reports.
              </p>
              <div className="mt-4 rounded-lg border border-[#155469] bg-[#0e2d40] p-3.5 text-sm">
                <strong className="text-cyan">DEMO LOGIN</strong>
                <p className="mt-1 text-soft">
                  Use the demo staff account below. No real authentication is connected.
                </p>
                <div className="flex flex-wrap items-center gap-x-2">
                  <code className="rounded bg-inset px-1.5 py-0.5 text-xs">admin@krmu.edu.in</code>
                  <span className="text-muted">/</span>
                  <code className="rounded bg-inset px-1.5 py-0.5 text-xs">admin123</code>
                  <button
                    className="min-h-11 cursor-pointer px-1 font-semibold text-cyan"
                    onClick={() => {
                      setEmail("admin@krmu.edu.in");
                      setPassword("admin123");
                      setLoginError("");
                    }}
                  >
                    Fill demo
                  </button>
                </div>
              </div>
              <form className="mt-4 space-y-3" onSubmit={login}>
                <label className="block text-sm font-semibold text-soft">
                  Staff / Teacher Email
                  <input
                    className={`${field} mt-1`}
                    type="email"
                    autoComplete="username"
                    placeholder="yourname@krmu.edu.in"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </label>
                <div>
                  <label htmlFor="password" className="text-sm font-semibold text-soft">
                    Password
                  </label>
                  <div className="relative mt-1">
                    <input
                      id="password"
                      className={`${field} !pr-16`}
                      autoComplete="current-password"
                      type={showPassword ? "text" : "password"}
                      placeholder="Enter password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                    />
                    <button
                      type="button"
                      aria-pressed={showPassword}
                      className="absolute inset-y-0 right-0 min-w-12 cursor-pointer px-3 text-sm font-semibold text-cyan"
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? "Hide" : "Show"}
                    </button>
                  </div>
                </div>
                {loginError && (
                  <p className="text-sm text-[#ffabad]" role="alert">
                    {loginError}
                  </p>
                )}
                <button className={`${primary} mt-1 w-full`}>Sign In to Staff Dashboard</button>
              </form>
              <button
                className="mt-2 min-h-11 w-full cursor-pointer text-center text-sm text-soft underline underline-offset-4 hover:text-cyan"
                onClick={() => go("student")}
              >
                Looking for your exam seat? Go back to Student Lookup
              </button>
            </section>
          </main>
        )}
        {view === "staff" && (
          <main className="mx-auto w-full max-w-[1490px] grow px-4 py-5 sm:px-7">
            {tab === "Dashboard" && (
              <>
                <Heading
                  title="Exam Timetabling & Seating Planner"
                  detail="Mid-Semester Exams • May 2026"
                >
                  <Tag green={!hasClashes}>
                    <Dot />
                    {hasClashes ? "Clashes Found" : "No Clashes Found"}
                  </Tag>
                </Heading>
                <div className="mb-5 grid grid-cols-1 gap-3 min-[440px]:grid-cols-2 lg:grid-cols-4">
                  {(
                    [
                      ["Total Students", totalSeated, "Students assigned to seats", "users"],
                      [
                        "Exam Rooms",
                        plan.length,
                        `${plan.reduce((n, r) => n + r.seats.length, 0)} total desk capacity`,
                        "seat",
                      ],
                      [
                        "Scheduled Sessions",
                        new Set(plan.map((_, i) => shift(i))).size,
                        "Morning & afternoon slots",
                        "calendar",
                      ],
                      [
                        "Assigned Invigilators",
                        roster.length,
                        "Faculty on the duty roster",
                        "shield",
                      ],
                    ] as const
                  ).map(([label, value, detail, icon]) => (
                    <article key={label} className={`${frame} p-4 lg:p-5`}>
                      <div className="flex items-center justify-between gap-1 text-sm text-soft">
                        {label}
                        <span className="grid size-9 shrink-0 place-items-center rounded-lg border border-[#155469] bg-[#0e3447] text-cyan">
                          <Icon name={icon} />
                        </span>
                      </div>
                      <div className="mt-2 text-3xl font-extrabold tracking-tight">
                        {value.toLocaleString()}
                      </div>
                      <p className="mt-1 text-sm text-muted">{detail}</p>
                    </article>
                  ))}
                </div>
                <div className="grid items-start gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,2.3fr)] xl:grid-cols-[minmax(0,1fr)_minmax(0,2.45fr)_minmax(0,.97fr)]">
                  {uploadPanel}
                  {seatPanel}
                  {sessionPanel}
                </div>
              </>
            )}
            {tab === "Upload Data" && (
              <>
                <Heading
                  title="Upload Student & Room Data"
                  detail="Upload CSV files to load students, rooms, and staff into the seating planner."
                >
                  <Tag green>
                    <Dot />
                    {Object.keys(files).length ? "Using Uploaded Data" : "Using Sample Data"}
                  </Tag>
                </Heading>
                <div className="grid gap-4 lg:grid-cols-2">
                  {uploadPanel}
                  <section className={`${frame} min-w-0 p-5`}>
                    <div className="flex justify-between gap-2">
                      <Tag>PREVIEW</Tag>
                      <Tag>{students.length} students</Tag>
                    </div>
                    <h2 className="mt-1.5 font-bold">Student List Preview</h2>
                    <p className="mb-4 text-sm text-soft">
                      Showing the first {Math.min(6, students.length)} student registrations.
                    </p>
                    <Table
                      headers={["Roll No", "Student Name", "Branch", "Course", "Check"]}
                      rows={students
                        .slice(0, 6)
                        .map((s) => [
                          <strong>{s.roll}</strong>,
                          s.name,
                          <Branch value={s.branch} />,
                          s.course,
                          <Tag green>Verified</Tag>,
                        ])}
                    />
                  </section>
                </div>
              </>
            )}
            {tab === "Seating Matrix" && (
              <>
                <Heading
                  title="Seating Matrix View"
                  detail="Full-width view of the selected exam hall seating arrangement."
                >
                  <div className="flex flex-wrap gap-2">
                    {plan.map((r, i) => (
                      <button
                        key={r.room}
                        aria-pressed={i === roomIndex}
                        className={i === roomIndex ? outline : secondary}
                        onClick={() => switchRoom(i)}
                      >
                        {r.room}
                      </button>
                    ))}
                  </div>
                </Heading>
                {seatPanel}
              </>
            )}
            {tab === "Invigilation Duties" && (
              <>
                <Heading
                  title="Invigilation Duties"
                  detail="View the faculty duty roster by exam shift."
                >
                  <div className="flex flex-wrap gap-2">
                    {["All Shifts", ...slots].map((s) => (
                      <button
                        aria-pressed={s === shiftFilter}
                        className={s === shiftFilter ? outline : secondary}
                        onClick={() => setShiftFilter(s)}
                        key={s}
                      >
                        {s === "All Shifts" ? `All Shifts (${roster.length})` : `${s} Slot`}
                      </button>
                    ))}
                  </div>
                </Heading>
                <section className={`${frame} p-4 lg:p-5`}>
                  <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <h2 className="font-bold">Faculty Assignment Schedule</h2>
                      <p className="text-sm text-soft">
                        Round-robin allocation across the available rooms.
                      </p>
                    </div>
                    <button
                      className={outline}
                      onClick={() =>
                        download("invigilation-duties", [
                          ["Faculty", "EmpID", "Dept", "Room", "Date", "Shift", "Role"],
                          ...duties.map((f) => [
                            f.name,
                            f.empid,
                            f.dept,
                            plan[f.ri].room,
                            examDate,
                            shift(f.ri),
                            f.role,
                          ]),
                        ])
                      }
                    >
                      Download Duty Sheet (CSV)
                    </button>
                  </div>
                  <Table
                    headers={["Faculty", "Dept", "Assigned Room", "Date & Shift", "Role", "Status"]}
                    rows={duties.map((f) => [
                      <>
                        <strong>{f.name}</strong>
                        <div className="text-muted">{f.empid}</div>
                      </>,
                      <Branch value={f.dept} />,
                      <strong>{plan[f.ri].room}</strong>,
                      <>
                        {shift(f.ri)} ({time(f.ri)})<div className="text-muted">{examDate}</div>
                      </>,
                      <span className="text-soft">{f.role}</span>,
                      <Tag green>
                        <Dot />
                        Assigned
                      </Tag>,
                    ])}
                  />
                </section>
              </>
            )}
            {tab === "Export & Reports" && (
              <>
                <Heading
                  title="Export & Reports"
                  detail="Download seating lists as CSV or open a print-ready view to save as PDF."
                >
                  <button className={primary} onClick={() => seatCsv(true)}>
                    Download {room.room} Seat List (CSV)
                  </button>
                </Heading>
                <div className="grid gap-4 md:grid-cols-2">
                  {(
                    [
                      [
                        "PDF",
                        "Room Seating Matrix PDF",
                        "Print-ready desk chart with roll numbers and buffer markings.",
                        () => printReport("room"),
                      ],
                      [
                        "CSV",
                        "Student Seat Allocation List",
                        "Spreadsheet mapping roll number, name, branch, course, room, and seat ID.",
                        () => seatCsv(false),
                      ],
                      [
                        "PDF",
                        "Invigilation Duty Roster",
                        "Shift-wise faculty assignment sheet with room, date, and role.",
                        () => printReport("duties"),
                      ],
                      [
                        "PDF",
                        "Exam Timetable Sheet",
                        "Summary table of exam sessions, room capacities, and assigned seats.",
                        () => printReport("schedule"),
                      ],
                    ] as const
                  ).map(([kind, title, detail, action]) => (
                    <section key={title} className={`${frame} flex flex-col p-5`}>
                      <div className="flex justify-between gap-2">
                        <Tag green={kind === "CSV"}>{kind}</Tag>
                        <span className="text-sm text-muted">
                          {kind === "CSV" ? "Downloads CSV" : "Opens print dialog"}
                        </span>
                      </div>
                      <h2 className="mt-2 font-bold">{title}</h2>
                      <p className="mb-4 mt-1 grow text-sm text-soft">{detail}</p>
                      <button className={`${outline} w-full`} onClick={action}>
                        {kind === "CSV" ? "Download CSV" : "Print / Save PDF"}
                      </button>
                    </section>
                  ))}
                </div>
              </>
            )}
          </main>
        )}
      </div>
      <div className="hidden bg-white p-6 text-black print:block print:[&_h1]:mb-4 print:[&_h1]:text-2xl print:[&_td]:text-black print:[&_thead]:bg-white print:[&_th]:text-black">
        {printable}
      </div>
    </>
  );
}

function Seat({
  student,
  visible,
  i,
  columns,
  selected,
  onSelect,
}: {
  student: Student | null;
  visible: boolean;
  i: number;
  columns: number;
  selected: boolean;
  onSelect: () => void;
}) {
  const code = seatCode(i, columns);
  return (
    <>
      {i % columns === 0 && <span className="self-center text-xs text-muted">{code[0]}</span>}
      <button
        type="button"
        aria-label={`${code}: ${student && visible ? student.roll : student ? "filtered seat" : "vacant"}`}
        aria-pressed={selected}
        disabled={!!student && !visible}
        onClick={onSelect}
        className={`flex min-h-[58px] min-w-0 cursor-pointer flex-col items-center justify-center rounded-lg border px-0.5 py-1 font-mono text-xs leading-tight ${student && visible ? tone(student.branch) : "border-dashed border-edge bg-inset text-muted"} ${selected ? "ring-2 ring-cyan ring-inset" : ""} enabled:hover:border-cyan disabled:cursor-default`}
      >
        <span>{code}</span>
        {student && visible ? (
          <>
            <strong className="break-all text-white">{student.roll}</strong>
            <span>{student.branch}</span>
          </>
        ) : (
          <span>{student ? "FILTERED" : "BUFFER"}</span>
        )}
      </button>
    </>
  );
}
