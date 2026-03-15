import {
  useState,
  useEffect,
  createContext,
  useContext,
  useReducer,
  useCallback,
} from "react";

// ═══════════════════════════════════════════════════════════════════════════════
// DEMO DATA STORE (replaces DB)
// ═══════════════════════════════════════════════════════════════════════════════
const INITIAL_DATA = {
  users: [
    {
      id: 1,
      name: "Chris Admin",
      email: "admin@school.edu",
      password: "password123",
      role: "Admin",
      avatar: "CA",
      phone: "+1 555-0001",
      status: "Active",
    },
    {
      id: 2,
      name: "Eleanor Vance",
      email: "teacher@school.edu",
      password: "password123",
      role: "Teacher",
      avatar: "EV",
      phone: "+1 555-0002",
      status: "Active",
    },
    {
      id: 3,
      name: "Brooklyn Simmons",
      email: "student@school.edu",
      password: "password123",
      role: "Student",
      avatar: "BS",
      phone: "+1 555-0003",
      status: "Active",
    },
    {
      id: 4,
      name: "James Simmons",
      email: "parent@school.edu",
      password: "password123",
      role: "Parent",
      avatar: "JS",
      phone: "+1 555-0004",
      status: "Active",
    },
  ],
  students: [
    {
      id: 1,
      name: "Brooklyn Simmons",
      class: "X-A",
      roll: "001",
      gender: "F",
      dob: "2008-03-12",
      parent: "James Simmons",
      phone: "+1 555-0101",
      email: "brooklyn@school.edu",
      address: "123 Maple St",
      fees: "Paid",
      avatar: "BS",
      joinDate: "2020-06-01",
    },
    {
      id: 2,
      name: "Cody Fisher",
      class: "X-A",
      roll: "002",
      gender: "M",
      dob: "2008-07-22",
      parent: "Laura Fisher",
      phone: "+1 555-0102",
      email: "cody@school.edu",
      address: "45 Oak Ave",
      fees: "Paid",
      avatar: "CF",
      joinDate: "2020-06-01",
    },
    {
      id: 3,
      name: "Marvin McKinney",
      class: "IX-B",
      roll: "003",
      gender: "M",
      dob: "2009-01-15",
      parent: "Grace McKinney",
      phone: "+1 555-0103",
      email: "marvin@school.edu",
      address: "78 Pine Rd",
      fees: "Pending",
      avatar: "MM",
      joinDate: "2021-06-01",
    },
    {
      id: 4,
      name: "Esther Howard",
      class: "IX-B",
      roll: "004",
      gender: "F",
      dob: "2009-05-30",
      parent: "Tom Howard",
      phone: "+1 555-0104",
      email: "esther@school.edu",
      address: "12 Birch Ln",
      fees: "Paid",
      avatar: "EH",
      joinDate: "2021-06-01",
    },
    {
      id: 5,
      name: "Cameron Williamson",
      class: "VIII-C",
      roll: "005",
      gender: "M",
      dob: "2010-11-08",
      parent: "Sarah Williamson",
      phone: "+1 555-0105",
      email: "cameron@school.edu",
      address: "90 Cedar Dr",
      fees: "Overdue",
      avatar: "CW",
      joinDate: "2022-06-01",
    },
    {
      id: 6,
      name: "Savannah Nguyen",
      class: "VIII-C",
      roll: "006",
      gender: "F",
      dob: "2010-04-17",
      parent: "David Nguyen",
      phone: "+1 555-0106",
      email: "savannah@school.edu",
      address: "34 Elm Ct",
      fees: "Paid",
      avatar: "SN",
      joinDate: "2022-06-01",
    },
    {
      id: 7,
      name: "Kristin Watson",
      class: "VII-A",
      roll: "007",
      gender: "F",
      dob: "2011-09-03",
      parent: "Mike Watson",
      phone: "+1 555-0107",
      email: "kristin@school.edu",
      address: "67 Spruce Blvd",
      fees: "Paid",
      avatar: "KW",
      joinDate: "2023-06-01",
    },
    {
      id: 8,
      name: "Darlene Robertson",
      class: "VII-A",
      roll: "008",
      gender: "F",
      dob: "2011-12-20",
      parent: "Ann Robertson",
      phone: "+1 555-0108",
      email: "darlene@school.edu",
      address: "89 Walnut Way",
      fees: "Pending",
      avatar: "DR",
      joinDate: "2023-06-01",
    },
    {
      id: 9,
      name: "Floyd Miles",
      class: "X-A",
      roll: "009",
      gender: "M",
      dob: "2008-02-14",
      parent: "Carol Miles",
      phone: "+1 555-0109",
      email: "floyd@school.edu",
      address: "23 Ash St",
      fees: "Paid",
      avatar: "FM",
      joinDate: "2020-06-01",
    },
    {
      id: 10,
      name: "Jenny Wilson",
      class: "IX-B",
      roll: "010",
      gender: "F",
      dob: "2009-08-25",
      parent: "Bob Wilson",
      phone: "+1 555-0110",
      email: "jenny@school.edu",
      address: "56 Poplar Ave",
      fees: "Paid",
      avatar: "JW",
      joinDate: "2021-06-01",
    },
  ],
  teachers: [
    {
      id: 1,
      name: "Dr. Eleanor Vance",
      subject: "Mathematics",
      classes: ["X-A", "IX-B"],
      experience: "12",
      status: "Active",
      phone: "+1 555-0201",
      email: "eleanor@school.edu",
      avatar: "EV",
      rating: 4.9,
      joinDate: "2012-08-01",
      salary: 5800,
    },
    {
      id: 2,
      name: "Prof. Marcus Reed",
      subject: "Science",
      classes: ["X-A", "VIII-C"],
      experience: "8",
      status: "Active",
      phone: "+1 555-0202",
      email: "marcus@school.edu",
      avatar: "MR",
      rating: 4.7,
      joinDate: "2016-08-01",
      salary: 5200,
    },
    {
      id: 3,
      name: "Ms. Lydia Chen",
      subject: "English",
      classes: ["IX-B", "VII-A"],
      experience: "6",
      status: "Active",
      phone: "+1 555-0203",
      email: "lydia@school.edu",
      avatar: "LC",
      rating: 4.8,
      joinDate: "2018-08-01",
      salary: 4900,
    },
    {
      id: 4,
      name: "Mr. Orlando Banks",
      subject: "History",
      classes: ["IX-B", "VIII-C"],
      experience: "10",
      status: "On Leave",
      phone: "+1 555-0204",
      email: "orlando@school.edu",
      avatar: "OB",
      rating: 4.6,
      joinDate: "2014-08-01",
      salary: 5400,
    },
    {
      id: 5,
      name: "Dr. Priya Sharma",
      subject: "Physics",
      classes: ["X-A", "VIII-C"],
      experience: "15",
      status: "Active",
      phone: "+1 555-0205",
      email: "priya@school.edu",
      avatar: "PS",
      rating: 4.9,
      joinDate: "2009-08-01",
      salary: 6200,
    },
    {
      id: 6,
      name: "Mr. Theo Klein",
      subject: "Art & Music",
      classes: ["VII-A", "VII-B"],
      experience: "4",
      status: "Active",
      phone: "+1 555-0206",
      email: "theo@school.edu",
      avatar: "TK",
      rating: 4.5,
      joinDate: "2020-08-01",
      salary: 4500,
    },
  ],
  classes: [
    {
      id: 1,
      name: "X-A",
      section: "A",
      grade: "X",
      teacher: "Dr. Eleanor Vance",
      students: 18,
      room: "101",
    },
    {
      id: 2,
      name: "IX-B",
      section: "B",
      grade: "IX",
      teacher: "Ms. Lydia Chen",
      students: 20,
      room: "102",
    },
    {
      id: 3,
      name: "VIII-C",
      section: "C",
      grade: "VIII",
      teacher: "Prof. Marcus Reed",
      students: 22,
      room: "103",
    },
    {
      id: 4,
      name: "VII-A",
      section: "A",
      grade: "VII",
      teacher: "Mr. Theo Klein",
      students: 19,
      room: "104",
    },
    {
      id: 5,
      name: "VII-B",
      section: "B",
      grade: "VII",
      teacher: "Mr. Theo Klein",
      students: 21,
      room: "105",
    },
  ],
  attendance: [
    {
      id: 1,
      studentId: 1,
      date: "2026-03-09",
      status: "Present",
      class: "X-A",
    },
    {
      id: 2,
      studentId: 2,
      date: "2026-03-09",
      status: "Present",
      class: "X-A",
    },
    {
      id: 3,
      studentId: 3,
      date: "2026-03-09",
      status: "Absent",
      class: "IX-B",
    },
    {
      id: 4,
      studentId: 4,
      date: "2026-03-09",
      status: "Present",
      class: "IX-B",
    },
    {
      id: 5,
      studentId: 5,
      date: "2026-03-09",
      status: "Late",
      class: "VIII-C",
    },
    {
      id: 6,
      studentId: 6,
      date: "2026-03-09",
      status: "Present",
      class: "VIII-C",
    },
    {
      id: 7,
      studentId: 7,
      date: "2026-03-09",
      status: "Present",
      class: "VII-A",
    },
    {
      id: 8,
      studentId: 8,
      date: "2026-03-09",
      status: "Present",
      class: "VII-A",
    },
    {
      id: 9,
      studentId: 9,
      date: "2026-03-09",
      status: "Present",
      class: "X-A",
    },
    {
      id: 10,
      studentId: 10,
      date: "2026-03-09",
      status: "Late",
      class: "IX-B",
    },
  ],
  fees: [
    {
      id: 1,
      studentId: 1,
      student: "Brooklyn Simmons",
      class: "X-A",
      amount: 1200,
      paid: 1200,
      due: 0,
      status: "Paid",
      dueDate: "2026-03-01",
      paidDate: "2026-02-28",
      term: "Term 1",
    },
    {
      id: 2,
      studentId: 2,
      student: "Cody Fisher",
      class: "X-A",
      amount: 1200,
      paid: 1200,
      due: 0,
      status: "Paid",
      dueDate: "2026-03-01",
      paidDate: "2026-02-25",
      term: "Term 1",
    },
    {
      id: 3,
      studentId: 3,
      student: "Marvin McKinney",
      class: "IX-B",
      amount: 1100,
      paid: 0,
      due: 1100,
      status: "Pending",
      dueDate: "2026-03-01",
      paidDate: null,
      term: "Term 1",
    },
    {
      id: 4,
      studentId: 4,
      student: "Esther Howard",
      class: "IX-B",
      amount: 1100,
      paid: 1100,
      due: 0,
      status: "Paid",
      dueDate: "2026-03-01",
      paidDate: "2026-03-01",
      term: "Term 1",
    },
    {
      id: 5,
      studentId: 5,
      student: "Cameron Williamson",
      class: "VIII-C",
      amount: 950,
      paid: 0,
      due: 950,
      status: "Overdue",
      dueDate: "2026-02-01",
      paidDate: null,
      term: "Term 1",
    },
    {
      id: 6,
      studentId: 6,
      student: "Savannah Nguyen",
      class: "VIII-C",
      amount: 950,
      paid: 950,
      due: 0,
      status: "Paid",
      dueDate: "2026-03-01",
      paidDate: "2026-02-20",
      term: "Term 1",
    },
    {
      id: 7,
      studentId: 7,
      student: "Kristin Watson",
      class: "VII-A",
      amount: 850,
      paid: 850,
      due: 0,
      status: "Paid",
      dueDate: "2026-03-01",
      paidDate: "2026-02-27",
      term: "Term 1",
    },
    {
      id: 8,
      studentId: 8,
      student: "Darlene Robertson",
      class: "VII-A",
      amount: 850,
      paid: 500,
      due: 350,
      status: "Pending",
      dueDate: "2026-03-01",
      paidDate: null,
      term: "Term 1",
    },
  ],
  results: [
    {
      id: 1,
      studentId: 1,
      student: "Brooklyn Simmons",
      class: "X-A",
      exam: "Mid-Term 2026",
      math: 95,
      science: 88,
      english: 92,
      history: 87,
      physics: 90,
    },
    {
      id: 2,
      studentId: 2,
      student: "Cody Fisher",
      class: "X-A",
      exam: "Mid-Term 2026",
      math: 88,
      science: 92,
      english: 85,
      history: 90,
      physics: 84,
    },
    {
      id: 3,
      studentId: 3,
      student: "Marvin McKinney",
      class: "IX-B",
      exam: "Mid-Term 2026",
      math: 72,
      science: 75,
      english: 80,
      history: 78,
      physics: 70,
    },
    {
      id: 4,
      studentId: 4,
      student: "Esther Howard",
      class: "IX-B",
      exam: "Mid-Term 2026",
      math: 78,
      science: 95,
      english: 88,
      history: 82,
      physics: 91,
    },
    {
      id: 5,
      studentId: 5,
      student: "Cameron Williamson",
      class: "VIII-C",
      exam: "Mid-Term 2026",
      math: 65,
      science: 70,
      english: 72,
      history: 68,
      physics: 60,
    },
    {
      id: 6,
      studentId: 6,
      student: "Savannah Nguyen",
      class: "VIII-C",
      exam: "Mid-Term 2026",
      math: 98,
      science: 96,
      english: 95,
      history: 94,
      physics: 97,
    },
    {
      id: 7,
      studentId: 7,
      student: "Kristin Watson",
      class: "VII-A",
      exam: "Mid-Term 2026",
      math: 85,
      science: 80,
      english: 90,
      history: 88,
      physics: 82,
    },
    {
      id: 8,
      studentId: 8,
      student: "Darlene Robertson",
      class: "VII-A",
      exam: "Mid-Term 2026",
      math: 74,
      science: 78,
      english: 85,
      history: 80,
      physics: 72,
    },
  ],
  notices: [
    {
      id: 1,
      title: "Annual Sports Day – Registration Open",
      date: "2026-03-10",
      type: "Event",
      priority: "High",
      content:
        "All students are invited to participate in the Annual Sports Day on March 25. Register with your PE teacher before March 15.",
      author: "Admin",
      audience: "All",
    },
    {
      id: 2,
      title: "Mid-Term Exam Schedule Released",
      date: "2026-03-08",
      type: "Academic",
      priority: "High",
      content:
        "Mid-term examinations will be conducted from March 18–25. Detailed timetables have been sent to all class teachers.",
      author: "Admin",
      audience: "All",
    },
    {
      id: 3,
      title: "Parent-Teacher Meeting – March 15",
      date: "2026-03-05",
      type: "Meeting",
      priority: "Medium",
      content:
        "All parents are requested to attend the quarterly PTM on March 15 from 10 AM to 1 PM in the school auditorium.",
      author: "Admin",
      audience: "Parents",
    },
    {
      id: 4,
      title: "School Closed – Public Holiday",
      date: "2026-03-01",
      type: "Holiday",
      priority: "Low",
      content:
        "School will remain closed on March 12 on account of a public holiday. Regular classes resume March 13.",
      author: "Admin",
      audience: "All",
    },
    {
      id: 5,
      title: "New Library Books Available",
      date: "2026-02-28",
      type: "General",
      priority: "Low",
      content:
        "Over 200 new titles have been added to the school library. Students can borrow up to 3 books at a time.",
      author: "Admin",
      audience: "Students",
    },
  ],
  timetable: {
    "X-A": {
      Monday: ["Math", "Science", "English", "—", "History", "Physics", "PE"],
      Tuesday: ["Science", "Math", "History", "—", "English", "Art", "Math"],
      Wednesday: ["English", "Physics", "Math", "—", "Science", "History", "—"],
      Thursday: ["History", "English", "Science", "—", "Math", "PE", "Physics"],
      Friday: ["Physics", "Math", "English", "—", "Art", "Science", "—"],
    },
    "IX-B": {
      Monday: ["English", "Math", "Science", "—", "History", "PE", "—"],
      Tuesday: ["Math", "History", "English", "—", "Science", "Math", "Art"],
      Wednesday: ["Science", "English", "Math", "—", "PE", "History", "—"],
      Thursday: [
        "History",
        "Science",
        "Math",
        "—",
        "English",
        "Art",
        "Science",
      ],
      Friday: ["Math", "English", "History", "—", "Science", "Math", "—"],
    },
    "VIII-C": {
      Monday: ["Art", "Math", "Science", "—", "English", "History", "—"],
      Tuesday: ["Science", "Art", "Math", "—", "History", "English", "PE"],
      Wednesday: ["Math", "Science", "English", "—", "Art", "Math", "—"],
      Thursday: ["English", "History", "Science", "—", "Math", "PE", "Art"],
      Friday: ["Science", "Math", "Art", "—", "English", "History", "—"],
    },
  },
  attendanceTrend: [
    { date: "Jan 1", present: 42, absent: 5 },
    { date: "Jan 4", present: 44, absent: 3 },
    { date: "Jan 7", present: 43, absent: 4 },
    { date: "Jan 10", present: 41, absent: 6 },
    { date: "Jan 13", present: 44, absent: 3 },
    { date: "Jan 16", present: 45, absent: 2 },
    { date: "Jan 19", present: 43, absent: 4 },
    { date: "Jan 22", present: 46, absent: 1 },
    { date: "Jan 25", present: 44, absent: 3 },
    { date: "Jan 28", present: 43, absent: 4 },
  ],
};

// ═══════════════════════════════════════════════════════════════════════════════
// GLOBAL STATE REDUCER
// ═══════════════════════════════════════════════════════════════════════════════
function dataReducer(state, action) {
  switch (action.type) {
    // Students
    case "ADD_STUDENT":
      return {
        ...state,
        students: [...state.students, { ...action.payload, id: Date.now() }],
      };
    case "UPDATE_STUDENT":
      return {
        ...state,
        students: state.students.map((s) =>
          s.id === action.payload.id ? action.payload : s,
        ),
      };
    case "DELETE_STUDENT":
      return {
        ...state,
        students: state.students.filter((s) => s.id !== action.payload),
      };
    // Teachers
    case "ADD_TEACHER":
      return {
        ...state,
        teachers: [...state.teachers, { ...action.payload, id: Date.now() }],
      };
    case "UPDATE_TEACHER":
      return {
        ...state,
        teachers: state.teachers.map((t) =>
          t.id === action.payload.id ? action.payload : t,
        ),
      };
    case "DELETE_TEACHER":
      return {
        ...state,
        teachers: state.teachers.filter((t) => t.id !== action.payload),
      };
    // Attendance
    case "SAVE_ATTENDANCE": {
      const filtered = state.attendance.filter(
        (a) =>
          !(a.date === action.payload.date && a.class === action.payload.class),
      );
      return { ...state, attendance: [...filtered, ...action.payload.records] };
    }
    // Fees
    case "COLLECT_FEE":
      return {
        ...state,
        fees: state.fees.map((f) =>
          f.id === action.payload
            ? {
                ...f,
                paid: f.amount,
                due: 0,
                status: "Paid",
                paidDate: new Date().toISOString().slice(0, 10),
              }
            : f,
        ),
      };
    case "ADD_FEE":
      return {
        ...state,
        fees: [...state.fees, { ...action.payload, id: Date.now() }],
      };
    case "UPDATE_FEE":
      return {
        ...state,
        fees: state.fees.map((f) =>
          f.id === action.payload.id ? action.payload : f,
        ),
      };
    // Results
    case "ADD_RESULT":
      return {
        ...state,
        results: [...state.results, { ...action.payload, id: Date.now() }],
      };
    case "UPDATE_RESULT":
      return {
        ...state,
        results: state.results.map((r) =>
          r.id === action.payload.id ? action.payload : r,
        ),
      };
    case "DELETE_RESULT":
      return {
        ...state,
        results: state.results.filter((r) => r.id !== action.payload),
      };
    // Notices
    case "ADD_NOTICE":
      return {
        ...state,
        notices: [
          {
            ...action.payload,
            id: Date.now(),
            date: new Date().toISOString().slice(0, 10),
            author: "Admin",
          },
          ...state.notices,
        ],
      };
    case "UPDATE_NOTICE":
      return {
        ...state,
        notices: state.notices.map((n) =>
          n.id === action.payload.id ? action.payload : n,
        ),
      };
    case "DELETE_NOTICE":
      return {
        ...state,
        notices: state.notices.filter((n) => n.id !== action.payload),
      };
    // Timetable
    case "UPDATE_TIMETABLE":
      return {
        ...state,
        timetable: {
          ...state.timetable,
          [action.payload.class]: action.payload.schedule,
        },
      };
    // Classes
    case "ADD_CLASS":
      return {
        ...state,
        classes: [...state.classes, { ...action.payload, id: Date.now() }],
      };
    case "DELETE_CLASS":
      return {
        ...state,
        classes: state.classes.filter((c) => c.id !== action.payload),
      };
    default:
      return state;
  }
}

// ═══════════════════════════════════════════════════════════════════════════════
// CONTEXTS
// ═══════════════════════════════════════════════════════════════════════════════
const ThemeCtx = createContext();
const DataCtx = createContext();
const NavCtx = createContext();
const NotifCtx = createContext();
const useTheme = () => useContext(ThemeCtx);
const useData = () => useContext(DataCtx);
const useNav = () => useContext(NavCtx);
const useNotif = () => useContext(NotifCtx);

// ═══════════════════════════════════════════════════════════════════════════════
// HELPERS
// ═══════════════════════════════════════════════════════════════════════════════
const getGrade = (total) => {
  const pct = total / 5;
  if (pct >= 90) return "A+";
  if (pct >= 80) return "A";
  if (pct >= 70) return "B+";
  if (pct >= 60) return "B";
  if (pct >= 50) return "C";
  return "F";
};
const getAttendancePct = (studentId, attendance) => {
  const rec = attendance.filter((a) => a.studentId === studentId);
  if (!rec.length) return 0;
  return Math.round(
    (rec.filter((a) => a.status === "Present").length / rec.length) * 100,
  );
};
const avatarColor = (idx) =>
  [
    `#22c55e`,
    `#3b82f6`,
    `#f59e0b`,
    `#ec4899`,
    `#8b5cf6`,
    `#06b6d4`,
    `#f97316`,
    `#10b981`,
  ][idx % 8];

// ═══════════════════════════════════════════════════════════════════════════════
// ICONS
// ═══════════════════════════════════════════════════════════════════════════════
const icons = {
  dashboard: "M3 3h7v7H3zm11 0h7v7h-7zM3 14h7v7H3zm11 0h7v7h-7z",
  students:
    "M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75",
  teachers: "M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2zM9 22V12h6v10",
  attendance: "M22 11.08V12a10 10 0 1 1-5.93-9.14M22 4 12 14.01l-3-3",
  fees: "M12 1v22M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6",
  results: "M22 12l-4 0-3 9-6-18-3 9-4 0",
  notices:
    "M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9M13.73 21a2 2 0 0 1-3.46 0",
  timetable: "M3 4h18v2H3zm0 7h18v2H3zm0 7h18v2H3zM8 2v4M16 2v4",
  classes: "M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5",
  sun: "M12 7a5 5 0 1 0 0 10A5 5 0 0 0 12 7zM12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42",
  moon: "M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z",
  search: "M21 21l-4.35-4.35M17 11A6 6 0 1 1 5 11a6 6 0 0 1 12 0z",
  bell: "M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9M13.73 21a2 2 0 0 1-3.46 0",
  menu: "M3 6h18M3 12h18M3 18h18",
  close: "M18 6L6 18M6 6l12 12",
  plus: "M12 5v14M5 12h14",
  edit: "M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4z",
  trash:
    "M3 6h18M8 6V4a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2m3 0v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6z",
  logout: "M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9",
  download: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3",
  check: "M20 6L9 17l-5-5",
  arrow: "M9 18l6-6-6-6",
  filter: "M22 3H2l8 9.46V19l4 2v-8.54z",
  save: "M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2zM17 21v-8H7v8M7 3v5h8",
  notifications:
    "M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9M13.73 21a2 2 0 0 1-3.46 0",
};
const Ic = ({ n, s = 18, c = "" }) => (
  <svg
    width={s}
    height={s}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    style={{ flexShrink: 0 }}
    className={c}
  >
    <path d={icons[n] || ""} />
  </svg>
);

// ═══════════════════════════════════════════════════════════════════════════════
// UI ATOMS
// ═══════════════════════════════════════════════════════════════════════════════
const Avatar = ({ initials, idx = 0, size = 36 }) => (
  <div
    style={{
      width: size,
      height: size,
      borderRadius: "50%",
      background: avatarColor(idx),
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      color: "#fff",
      fontWeight: 800,
      fontSize: size * 0.33,
      flexShrink: 0,
      letterSpacing: "-0.5px",
    }}
  >
    {initials?.slice(0, 2).toUpperCase()}
  </div>
);

const Badge = ({ label, color, bg }) => (
  <span
    style={{
      fontSize: 11,
      fontWeight: 700,
      color,
      background: bg || `${color}18`,
      padding: "3px 10px",
      borderRadius: 20,
      whiteSpace: "nowrap",
    }}
  >
    {label}
  </span>
);

const statusCfg = {
  Paid: { color: "#22c55e" },
  Pending: { color: "#f59e0b" },
  Overdue: { color: "#ef4444" },
  Active: { color: "#22c55e" },
  "On Leave": { color: "#f59e0b" },
  Inactive: { color: "#ef4444" },
  Present: { color: "#22c55e" },
  Absent: { color: "#ef4444" },
  Late: { color: "#f59e0b" },
  "A+": { color: "#22c55e" },
  A: { color: "#3b82f6" },
  "B+": { color: "#8b5cf6" },
  B: { color: "#f59e0b" },
  C: { color: "#f97316" },
  F: { color: "#ef4444" },
};

const useCard = () => {
  const { dark } = useTheme();
  return {
    background: dark ? "#1e293b" : "#fff",
    borderRadius: 16,
    border: dark ? "1px solid rgba(255,255,255,0.07)" : "1px solid #f1f5f9",
    padding: 24,
    boxShadow: dark ? "none" : "0 1px 8px rgba(0,0,0,0.06)",
  };
};

const Input = ({
  label,
  value,
  onChange,
  type = "text",
  placeholder,
  required,
  options,
  style: extraStyle,
}) => {
  const { dark } = useTheme();
  const base = {
    width: "100%",
    padding: "10px 14px",
    borderRadius: 10,
    border: dark ? "1.5px solid rgba(255,255,255,0.09)" : "1.5px solid #e2e8f0",
    background: dark ? "rgba(255,255,255,0.04)" : "#f8fafc",
    color: dark ? "#f1f5f9" : "#0f172a",
    fontSize: 13,
    outline: "none",
    boxSizing: "border-box",
    ...extraStyle,
  };
  return (
    <div style={{ marginBottom: 14 }}>
      {label && (
        <label
          style={{
            fontSize: 11,
            fontWeight: 700,
            color: dark ? "#64748b" : "#94a3b8",
            display: "block",
            marginBottom: 5,
            textTransform: "uppercase",
            letterSpacing: "0.5px",
          }}
        >
          {label}
          {required && " *"}
        </label>
      )}
      {options ? (
        <select
          value={value}
          onChange={(e) => onChange(e.target.value)}
          style={base}
        >
          <option value="">Select {label}</option>
          {options.map((o) => (
            <option key={o} value={o}>
              {o}
            </option>
          ))}
        </select>
      ) : type === "textarea" ? (
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          rows={3}
          style={{ ...base, resize: "vertical" }}
        />
      ) : (
        <input
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          style={base}
        />
      )}
    </div>
  );
};

const Modal = ({ title, onClose, children, wide }) => {
  const { dark } = useTheme();
  return (
    <div
      onClick={onClose}
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(0,0,0,0.65)",
        zIndex: 200,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: 20,
        backdropFilter: "blur(4px)",
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          background: dark ? "#1e293b" : "#fff",
          borderRadius: 20,
          padding: 32,
          width: "100%",
          maxWidth: wide ? 680 : 520,
          maxHeight: "90vh",
          overflowY: "auto",
          boxShadow: "0 40px 80px rgba(0,0,0,0.3)",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            marginBottom: 24,
          }}
        >
          <h3
            style={{
              margin: 0,
              fontSize: 18,
              fontWeight: 800,
              color: dark ? "#f1f5f9" : "#0f172a",
            }}
          >
            {title}
          </h3>
          <button
            onClick={onClose}
            style={{
              border: "none",
              background: dark ? "rgba(255,255,255,0.08)" : "#f1f5f9",
              borderRadius: 8,
              width: 32,
              height: 32,
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: dark ? "#94a3b8" : "#64748b",
            }}
          >
            <Ic n="close" s={16} />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
};

const BtnRow = ({
  onCancel,
  onSave,
  saveLabel = "Save",
  saveColor = "#22c55e",
}) => {
  const { dark } = useTheme();
  return (
    <div style={{ display: "flex", gap: 10, marginTop: 20 }}>
      <button
        onClick={onCancel}
        style={{
          flex: 1,
          padding: "11px 0",
          borderRadius: 12,
          border: dark
            ? "1.5px solid rgba(255,255,255,0.09)"
            : "1.5px solid #e2e8f0",
          background: "transparent",
          color: dark ? "#94a3b8" : "#64748b",
          fontSize: 14,
          fontWeight: 600,
          cursor: "pointer",
        }}
      >
        Cancel
      </button>
      <button
        onClick={onSave}
        style={{
          flex: 1,
          padding: "11px 0",
          borderRadius: 12,
          border: "none",
          background: `linear-gradient(135deg, ${saveColor}, ${saveColor}cc)`,
          color: "#fff",
          fontSize: 14,
          fontWeight: 700,
          cursor: "pointer",
          boxShadow: `0 4px 14px ${saveColor}40`,
        }}
      >
        {saveLabel}
      </button>
    </div>
  );
};

const Btn = ({ label, icon, onClick, color = "#22c55e", outline }) => {
  const { dark } = useTheme();
  return (
    <button
      onClick={onClick}
      style={{
        display: "flex",
        alignItems: "center",
        gap: 7,
        padding: "9px 18px",
        borderRadius: 11,
        border: outline
          ? dark
            ? "1.5px solid rgba(255,255,255,0.09)"
            : "1.5px solid #e2e8f0"
          : "none",
        background: outline
          ? "transparent"
          : `linear-gradient(135deg, ${color}, ${color}cc)`,
        color: outline ? (dark ? "#94a3b8" : "#64748b") : "#fff",
        fontSize: 13,
        fontWeight: 700,
        cursor: "pointer",
        whiteSpace: "nowrap",
        boxShadow: outline ? "none" : `0 4px 12px ${color}35`,
      }}
    >
      {icon && <Ic n={icon} s={15} />} {label}
    </button>
  );
};

const SearchBar = ({ value, onChange, placeholder = "Search…" }) => {
  const { dark } = useTheme();
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 9,
        padding: "9px 14px",
        borderRadius: 11,
        background: dark ? "#0f172a" : "#f8fafc",
        border: dark
          ? "1.5px solid rgba(255,255,255,0.07)"
          : "1.5px solid #e2e8f0",
        minWidth: 220,
      }}
    >
      <Ic n="search" s={15} />
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        style={{
          border: "none",
          background: "transparent",
          outline: "none",
          fontSize: 13,
          color: dark ? "#cbd5e1" : "#475569",
          width: "100%",
        }}
      />
    </div>
  );
};

const Select = ({ value, onChange, options }) => {
  const { dark } = useTheme();
  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      style={{
        padding: "9px 14px",
        borderRadius: 11,
        border: dark
          ? "1.5px solid rgba(255,255,255,0.07)"
          : "1.5px solid #e2e8f0",
        background: dark ? "#0f172a" : "#f8fafc",
        color: dark ? "#94a3b8" : "#475569",
        fontSize: 13,
        cursor: "pointer",
      }}
    >
      {options.map((o) => (
        <option key={o.value || o} value={o.value || o}>
          {o.label || o}
        </option>
      ))}
    </select>
  );
};

const StatCard = ({ label, value, icon, color, trend, sub }) => {
  const { dark } = useTheme();
  return (
    <div
      style={{
        background: dark ? "#1e293b" : "#fff",
        borderRadius: 16,
        border: dark ? "1px solid rgba(255,255,255,0.07)" : "1px solid #f1f5f9",
        padding: 20,
        boxShadow: dark ? "none" : "0 1px 8px rgba(0,0,0,0.06)",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          marginBottom: 14,
        }}
      >
        <div
          style={{
            width: 44,
            height: 44,
            borderRadius: 12,
            background: `${color}20`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color,
          }}
        >
          <Ic n={icon} s={20} />
        </div>
        {trend !== undefined && (
          <Badge
            label={`${trend > 0 ? "+" : ""}${trend}%`}
            color={trend >= 0 ? "#22c55e" : "#ef4444"}
          />
        )}
      </div>
      <div
        style={{
          fontSize: 28,
          fontWeight: 800,
          color: dark ? "#f1f5f9" : "#0f172a",
          letterSpacing: "-1px",
          lineHeight: 1,
        }}
      >
        {value}
      </div>
      <div
        style={{
          fontSize: 12,
          color: dark ? "#64748b" : "#94a3b8",
          marginTop: 4,
          fontWeight: 500,
        }}
      >
        {label}
      </div>
      {sub && (
        <div
          style={{
            fontSize: 11,
            color: dark ? "#475569" : "#cbd5e1",
            marginTop: 3,
          }}
        >
          {sub}
        </div>
      )}
    </div>
  );
};

// Mini bar chart
const MiniBar = ({ data, valueKey, color = "#22c55e" }) => {
  const max = Math.max(...data.map((d) => d[valueKey]));
  return (
    <svg
      viewBox={`0 0 ${data.length * 30} 60`}
      width="100%"
      height="60"
      preserveAspectRatio="none"
    >
      {data.map((d, i) => {
        const h = (d[valueKey] / max) * 52;
        return (
          <rect
            key={i}
            x={i * 30 + 5}
            y={60 - h}
            width={20}
            height={h}
            fill={color}
            opacity={0.7}
            rx={4}
          />
        );
      })}
    </svg>
  );
};

const ProgBar = ({ value, max = 100, color = "#22c55e" }) => (
  <div
    style={{
      height: 6,
      borderRadius: 3,
      background: "rgba(128,128,128,0.15)",
      overflow: "hidden",
      flex: 1,
      minWidth: 60,
    }}
  >
    <div
      style={{
        height: "100%",
        width: `${Math.min((value / max) * 100, 100)}%`,
        background: color,
        borderRadius: 3,
        transition: "width 0.6s ease",
      }}
    />
  </div>
);

// Table wrapper
const Table = ({ cols, children }) => {
  const { dark } = useTheme();
  return (
    <div style={{ overflowX: "auto" }}>
      <table
        style={{ width: "100%", borderCollapse: "collapse", minWidth: 600 }}
      >
        <thead>
          <tr
            style={{
              background: dark ? "rgba(255,255,255,0.03)" : "#fafafa",
              borderBottom: dark
                ? "1px solid rgba(255,255,255,0.06)"
                : "1px solid #f1f5f9",
            }}
          >
            {cols.map((c) => (
              <th
                key={c}
                style={{
                  padding: "12px 16px",
                  textAlign: "left",
                  fontSize: 11,
                  fontWeight: 700,
                  color: dark ? "#475569" : "#94a3b8",
                  letterSpacing: "0.5px",
                  textTransform: "uppercase",
                  whiteSpace: "nowrap",
                }}
              >
                {c}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>{children}</tbody>
      </table>
    </div>
  );
};
const TR = ({ children, style }) => {
  const { dark } = useTheme();
  return (
    <tr
      style={{
        borderBottom: dark
          ? "1px solid rgba(255,255,255,0.04)"
          : "1px solid #f8fafc",
        transition: "background 0.15s",
        ...style,
      }}
    >
      {children}
    </tr>
  );
};
const TD = ({ children, style }) => (
  <td
    style={{
      padding: "13px 16px",
      fontSize: 13,
      verticalAlign: "middle",
      ...style,
    }}
  >
    {children}
  </td>
);

const IconBtn = ({ icon, onClick, danger }) => {
  const { dark } = useTheme();
  return (
    <button
      onClick={onClick}
      style={{
        width: 32,
        height: 32,
        borderRadius: 8,
        border: danger
          ? "1px solid rgba(239,68,68,0.25)"
          : dark
            ? "1px solid rgba(255,255,255,0.08)"
            : "1px solid #e2e8f0",
        background: danger ? "rgba(239,68,68,0.08)" : "transparent",
        cursor: "pointer",
        color: danger ? "#ef4444" : dark ? "#64748b" : "#94a3b8",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <Ic n={icon} s={14} />
    </button>
  );
};

// Pagination
const Pagination = ({ page, total, perPage, onChange }) => {
  const { dark } = useTheme();
  const pages = Math.ceil(total / perPage);
  if (pages <= 1) return null;
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "14px 20px",
        borderTop: dark
          ? "1px solid rgba(255,255,255,0.05)"
          : "1px solid #f8fafc",
      }}
    >
      <span style={{ fontSize: 12, color: dark ? "#475569" : "#94a3b8" }}>
        Showing {Math.min((page - 1) * perPage + 1, total)}–
        {Math.min(page * perPage, total)} of {total}
      </span>
      <div style={{ display: "flex", gap: 6 }}>
        {Array.from({ length: pages }, (_, i) => i + 1).map((p) => (
          <button
            key={p}
            onClick={() => onChange(p)}
            style={{
              width: 32,
              height: 32,
              borderRadius: 8,
              border:
                p === page
                  ? "none"
                  : dark
                    ? "1px solid rgba(255,255,255,0.08)"
                    : "1px solid #e2e8f0",
              background: p === page ? "#22c55e" : "transparent",
              color: p === page ? "#fff" : dark ? "#64748b" : "#94a3b8",
              fontSize: 13,
              fontWeight: 700,
              cursor: "pointer",
            }}
          >
            {p}
          </button>
        ))}
      </div>
    </div>
  );
};

// ═══════════════════════════════════════════════════════════════════════════════
// LOGIN PAGE
// ═══════════════════════════════════════════════════════════════════════════════
const LoginPage = ({ onLogin }) => {
  const { dark, toggle } = useTheme();
  const { data } = useData();
  const [selRole, setSelRole] = useState("Admin");
  const [email, setEmail] = useState("admin@school.edu");
  const [password, setPassword] = useState("password123");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const roles = ["Admin", "Teacher", "Student", "Parent"];

  const handleLogin = () => {
    setError("");
    setLoading(true);
    setTimeout(() => {
      const user = data.users.find(
        (u) =>
          u.email === email && u.password === password && u.role === selRole,
      );
      if (user) {
        onLogin(user);
      } else {
        setError("Invalid credentials. Try the pre-filled values.");
      }
      setLoading(false);
    }, 700);
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: dark
          ? "linear-gradient(135deg,#050d1a,#0d1b2a,#071220)"
          : "linear-gradient(135deg,#f0f9ff,#e0f2fe,#f0fdf4)",
        padding: 20,
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          top: -120,
          right: -120,
          width: 450,
          height: 450,
          borderRadius: "50%",
          background: "rgba(34,197,94,0.07)",
          filter: "blur(70px)",
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: -100,
          left: -100,
          width: 400,
          height: 400,
          borderRadius: "50%",
          background: "rgba(59,130,246,0.06)",
          filter: "blur(70px)",
          pointerEvents: "none",
        }}
      />
      <button
        onClick={toggle}
        style={{
          position: "absolute",
          top: 20,
          right: 20,
          border: dark
            ? "1px solid rgba(255,255,255,0.12)"
            : "1px solid #e2e8f0",
          background: dark ? "rgba(255,255,255,0.06)" : "rgba(255,255,255,0.8)",
          borderRadius: 10,
          width: 40,
          height: 40,
          cursor: "pointer",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: dark ? "#94a3b8" : "#64748b",
        }}
      >
        <Ic n={dark ? "sun" : "moon"} s={17} />
      </button>

      <div
        style={{
          width: "100%",
          maxWidth: 440,
          background: dark ? "rgba(15,23,42,0.92)" : "rgba(255,255,255,0.97)",
          borderRadius: 24,
          border: dark
            ? "1px solid rgba(255,255,255,0.09)"
            : "1px solid rgba(0,0,0,0.07)",
          padding: 40,
          backdropFilter: "blur(20px)",
          boxShadow: dark
            ? "0 40px 80px rgba(0,0,0,0.5)"
            : "0 40px 80px rgba(0,0,0,0.13)",
        }}
      >
        <div style={{ textAlign: "center", marginBottom: 32 }}>
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              width: 58,
              height: 58,
              background: "linear-gradient(135deg,#22c55e,#16a34a)",
              borderRadius: 18,
              marginBottom: 14,
              boxShadow: "0 8px 24px rgba(34,197,94,0.35)",
            }}
          >
            <span style={{ color: "#fff", fontSize: 24, fontWeight: 900 }}>
              S
            </span>
          </div>
          <div
            style={{
              fontSize: 24,
              fontWeight: 900,
              color: dark ? "#f1f5f9" : "#0f172a",
              letterSpacing: "-0.5px",
            }}
          >
            School/College Management
          </div>
          <div
            style={{
              fontSize: 13,
              color: dark ? "#475569" : "#94a3b8",
              marginTop: 3,
            }}
          >
            School Management System
          </div>
        </div>

        <div style={{ marginBottom: 22 }}>
          <div
            style={{
              fontSize: 11,
              fontWeight: 700,
              color: dark ? "#475569" : "#94a3b8",
              letterSpacing: "0.5px",
              textTransform: "uppercase",
              marginBottom: 8,
            }}
          >
            Login as
          </div>
          <div
            style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}
          >
            {roles.map((r) => (
              <button
                key={r}
                onClick={() => {
                  setSelRole(r);
                  setEmail(`${r.toLowerCase()}@school.edu`);
                  setError("");
                }}
                style={{
                  padding: "10px 0",
                  borderRadius: 10,
                  border:
                    selRole === r
                      ? "2px solid #22c55e"
                      : dark
                        ? "2px solid rgba(255,255,255,0.07)"
                        : "2px solid #e2e8f0",
                  background:
                    selRole === r
                      ? dark
                        ? "rgba(34,197,94,0.14)"
                        : "rgba(34,197,94,0.07)"
                      : "transparent",
                  color:
                    selRole === r ? "#22c55e" : dark ? "#64748b" : "#94a3b8",
                  fontSize: 13,
                  fontWeight: 700,
                  cursor: "pointer",
                  transition: "all 0.18s",
                }}
              >
                {r}
              </button>
            ))}
          </div>
        </div>

        <Input label="Email" value={email} onChange={setEmail} type="email" />
        <Input
          label="Password"
          value={password}
          onChange={setPassword}
          type="password"
        />

        {error && (
          <div
            style={{
              background: "rgba(239,68,68,0.1)",
              color: "#ef4444",
              fontSize: 12,
              padding: "10px 14px",
              borderRadius: 10,
              marginBottom: 14,
              border: "1px solid rgba(239,68,68,0.2)",
            }}
          >
            {error}
          </div>
        )}

        <button
          onClick={handleLogin}
          disabled={loading}
          style={{
            width: "100%",
            padding: 14,
            borderRadius: 13,
            border: "none",
            background: "linear-gradient(135deg,#22c55e,#16a34a)",
            color: "#fff",
            fontSize: 15,
            fontWeight: 800,
            cursor: "pointer",
            boxShadow: "0 8px 24px rgba(34,197,94,0.35)",
            opacity: loading ? 0.75 : 1,
            marginTop: 4,
          }}
        >
          {loading ? "Signing in…" : `Sign in as ${selRole}`}
        </button>
      </div>
    </div>
  );
};

// ═══════════════════════════════════════════════════════════════════════════════
// SIDEBAR
// ═══════════════════════════════════════════════════════════════════════════════
const navItems = {
  Admin: [
    ["dashboard", "Dashboard"],
    ["students", "Students"],
    ["teachers", "Teachers"],
    ["classes", "Classes"],
    ["attendance", "Attendance"],
    ["fees", "Fees"],
    ["results", "Results"],
    ["notices", "Notices"],
    ["timetable", "Timetable"],
  ],
  Teacher: [
    ["dashboard", "Dashboard"],
    ["attendance", "Attendance"],
    ["results", "Results"],
    ["notices", "Notices"],
    ["timetable", "Timetable"],
  ],
  Student: [
    ["dashboard", "Dashboard"],
    ["attendance", "My Attendance"],
    ["results", "My Results"],
    ["notices", "Notices"],
    ["timetable", "Timetable"],
  ],
  Parent: [
    ["dashboard", "Dashboard"],
    ["attendance", "Child Attendance"],
    ["results", "Child Results"],
    ["fees", "Fee Status"],
    ["notices", "Notices"],
  ],
};
const roleAccent = {
  Admin: "#22c55e",
  Teacher: "#3b82f6",
  Student: "#f59e0b",
  Parent: "#ec4899",
};

const Sidebar = ({
  user,
  page,
  setPage,
  open,
  setOpen,
  onLogout,
  navOverride,
}) => {
  const { dark } = useTheme();
  const accent = roleAccent[user.role];
  const navMap = navOverride || navItems;
  const nav = navMap[user.role] || navMap.Admin;
  const bg = dark ? "#0b1120" : "#fff";
  const border = dark ? "rgba(255,255,255,0.06)" : "#f1f5f9";

  return (
    <>
      {open && (
        <div
          onClick={() => setOpen(false)}
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(0,0,0,0.55)",
            zIndex: 40,
          }}
        />
      )}
      <aside
        style={{
          width: 240,
          height: "100vh",
          position: "fixed",
          left: 0,
          top: 0,
          zIndex: 50,
          background: bg,
          borderRight: `1px solid ${border}`,
          display: "flex",
          flexDirection: "column",
          transform: open ? "translateX(0)" : undefined,
          transition: "transform 0.3s",
        }}
      >
        {/* Logo */}
        <div
          style={{
            padding: "20px 18px 16px",
            borderBottom: `1px solid ${border}`,
            display: "flex",
            alignItems: "center",
            gap: 11,
          }}
        >
          <div
            style={{
              width: 38,
              height: 38,
              background: `linear-gradient(135deg,${accent},${accent}bb)`,
              borderRadius: 11,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              boxShadow: `0 4px 12px ${accent}40`,
              flexShrink: 0,
            }}
          >
            <span style={{ color: "#fff", fontWeight: 900, fontSize: 17 }}>
              S
            </span>
          </div>
          <div>
            <div
              style={{
                fontWeight: 800,
                fontSize: 15,
                color: dark ? "#f1f5f9" : "#0f172a",
                letterSpacing: "-0.3px",
              }}
            >
              SchoolHub
            </div>
            <div
              style={{
                fontSize: 10,
                color: accent,
                fontWeight: 700,
                letterSpacing: "0.6px",
              }}
            >
              {user.role.toUpperCase()}
            </div>
          </div>
        </div>
        {/* Nav */}
        <nav style={{ flex: 1, padding: "10px 10px", overflowY: "auto" }}>
          {nav.map(([id, label]) => {
            const active = page === id;
            return (
              <button
                key={id}
                onClick={() => {
                  setPage(id);
                  setOpen(false);
                }}
                style={{
                  width: "100%",
                  display: "flex",
                  alignItems: "center",
                  gap: 11,
                  padding: "10px 13px",
                  borderRadius: 11,
                  border: "none",
                  cursor: "pointer",
                  background: active
                    ? dark
                      ? `${accent}1e`
                      : `${accent}10`
                    : "transparent",
                  color: active ? accent : dark ? "#64748b" : "#94a3b8",
                  marginBottom: 2,
                  transition: "all 0.18s",
                  textAlign: "left",
                  fontWeight: active ? 700 : 500,
                  fontSize: 14,
                  borderLeft: active
                    ? `3px solid ${accent}`
                    : "3px solid transparent",
                }}
              >
                <Ic n={id} s={17} /> {label}
              </button>
            );
          })}
        </nav>
        {/* User + logout */}
        <div style={{ padding: "14px 10px", borderTop: `1px solid ${border}` }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              padding: "10px 13px",
              marginBottom: 4,
            }}
          >
            <Avatar initials={user.avatar} idx={0} size={34} />
            <div style={{ overflow: "hidden" }}>
              <div
                style={{
                  fontSize: 13,
                  fontWeight: 700,
                  color: dark ? "#e2e8f0" : "#1e293b",
                  whiteSpace: "nowrap",
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                }}
              >
                {user.name}
              </div>
              <div
                style={{ fontSize: 11, color: dark ? "#475569" : "#94a3b8" }}
              >
                {user.email}
              </div>
            </div>
          </div>
          <button
            onClick={onLogout}
            style={{
              width: "100%",
              display: "flex",
              alignItems: "center",
              gap: 11,
              padding: "10px 13px",
              borderRadius: 11,
              border: "none",
              cursor: "pointer",
              background: "transparent",
              color: "#ef4444",
              fontSize: 13,
              fontWeight: 600,
            }}
          >
            <Ic n="logout" s={16} /> Sign Out
          </button>
        </div>
      </aside>
    </>
  );
};

// ═══════════════════════════════════════════════════════════════════════════════
// TOPBAR
// ═══════════════════════════════════════════════════════════════════════════════
const pageTitle = {
  dashboard: "Dashboard",
  students: "Students",
  teachers: "Teachers",
  classes: "Classes",
  attendance: "Attendance",
  fees: "Fee Management",
  results: "Exam Results",
  notices: "Notice Board",
  timetable: "Timetable",
  notifications: "Notifications",
};

// ═══════════════════════════════════════════════════════════════════════════════
// NOTIFICATION ENGINE — generates live notifications from real data
// ═══════════════════════════════════════════════════════════════════════════════
const useNotifications = (data) => {
  const todayStr = "2026-03-09";

  const absentRecords = data.attendance.filter(
    (a) => a.date === todayStr && a.status === "Absent",
  );
  const lateRecords = data.attendance.filter(
    (a) => a.date === todayStr && a.status === "Late",
  );
  const overdueFeesRecs = data.fees.filter((f) => f.status === "Overdue");
  const pendingFeesRecs = data.fees.filter((f) => f.status === "Pending");
  const highNotices = data.notices.filter((n) => n.priority === "High");
  const medNotices = data.notices.filter((n) => n.priority === "Medium");

  const notifications = [];

  // ── ATTENDANCE: each absent student gets its own notification
  absentRecords.forEach((rec) => {
    const student = data.students.find((s) => s.id === rec.studentId);
    if (!student) return;
    notifications.push({
      id: `absent-${rec.studentId}-${rec.date}`,
      category: "attendance",
      priority: "High",
      icon: "attendance",
      color: "#ef4444",
      title: `${student.name} marked Absent`,
      detail: `Class ${student.class} · ${rec.date}`,
      meta: { studentId: student.id, class: student.class, date: rec.date },
      destination: "attendance",
      destinationLabel: "View Attendance",
      time: "Today",
      ts: Date.now() - 5 * 60000,
    });
  });

  // ── ATTENDANCE: each late student
  lateRecords.forEach((rec) => {
    const student = data.students.find((s) => s.id === rec.studentId);
    if (!student) return;
    notifications.push({
      id: `late-${rec.studentId}-${rec.date}`,
      category: "attendance",
      priority: "Medium",
      icon: "attendance",
      color: "#f59e0b",
      title: `${student.name} arrived Late`,
      detail: `Class ${student.class} · ${rec.date}`,
      meta: { studentId: student.id, class: student.class, date: rec.date },
      destination: "attendance",
      destinationLabel: "View Attendance",
      time: "Today",
      ts: Date.now() - 10 * 60000,
    });
  });

  // ── FEES: each overdue individually
  overdueFeesRecs.forEach((f) => {
    notifications.push({
      id: `overdue-fee-${f.id}`,
      category: "fees",
      priority: "High",
      icon: "fees",
      color: "#ef4444",
      title: `Overdue fee — ${f.student}`,
      detail: `$${f.due} unpaid · Due ${f.dueDate} · ${f.class}`,
      meta: { feeId: f.id, studentId: f.studentId },
      destination: "fees",
      destinationLabel: "Collect Fee",
      time: "Overdue",
      ts: Date.now() - 2 * 3600000,
    });
  });

  // ── FEES: pending grouped summary
  if (pendingFeesRecs.length > 0) {
    const total = pendingFeesRecs.reduce((s, f) => s + f.due, 0);
    notifications.push({
      id: `pending-fees-summary`,
      category: "fees",
      priority: "Medium",
      icon: "fees",
      color: "#f59e0b",
      title: `${pendingFeesRecs.length} fee payment${pendingFeesRecs.length > 1 ? "s" : ""} pending`,
      detail: `Total $${total.toLocaleString()} outstanding`,
      meta: {},
      destination: "fees",
      destinationLabel: "View Fees",
      time: "This month",
      ts: Date.now() - 3 * 3600000,
    });
  }

  // ── NOTICES: high priority
  highNotices.forEach((n) => {
    notifications.push({
      id: `notice-high-${n.id}`,
      category: "notice",
      priority: "High",
      icon: "notices",
      color: "#ef4444",
      title: n.title,
      detail: `${n.type} · ${n.audience} · ${n.date}`,
      meta: { noticeId: n.id },
      destination: "notices",
      destinationLabel: "Read Notice",
      time: n.date,
      ts: new Date(n.date).getTime(),
    });
  });

  // ── NOTICES: medium
  medNotices.forEach((n) => {
    notifications.push({
      id: `notice-med-${n.id}`,
      category: "notice",
      priority: "Medium",
      icon: "notices",
      color: "#f59e0b",
      title: n.title,
      detail: `${n.type} · ${n.audience} · ${n.date}`,
      meta: { noticeId: n.id },
      destination: "notices",
      destinationLabel: "Read Notice",
      time: n.date,
      ts: new Date(n.date).getTime(),
    });
  });

  // ── LOW PRIORITY: teacher on leave
  data.teachers
    .filter((t) => t.status === "On Leave")
    .forEach((t) => {
      notifications.push({
        id: `teacher-leave-${t.id}`,
        category: "staff",
        priority: "Low",
        icon: "teachers",
        color: "#8b5cf6",
        title: `${t.name} is on leave`,
        detail: `${t.subject} · Classes: ${t.classes?.join(", ")}`,
        meta: { teacherId: t.id },
        destination: "teachers",
        destinationLabel: "View Teachers",
        time: "Active",
        ts: Date.now() - 24 * 3600000,
      });
    });

  // Sort: High first, then by ts desc
  const priOrder = { High: 0, Medium: 1, Low: 2 };
  return notifications.sort(
    (a, b) => priOrder[a.priority] - priOrder[b.priority] || b.ts - a.ts,
  );
};

// ─── TOAST NOTIFICATION (pops up on actions) ──────────────────────────────────
const ToastContainer = ({ toasts, onDismiss, onNavigate }) => {
  const { dark } = useTheme();
  return (
    <div
      style={{
        position: "fixed",
        bottom: 24,
        right: 24,
        zIndex: 999,
        display: "flex",
        flexDirection: "column",
        gap: 10,
        maxWidth: 340,
      }}
    >
      {toasts.map((t) => (
        <div
          key={t.id}
          style={{
            background: dark ? "#1e293b" : "#fff",
            borderRadius: 14,
            padding: "14px 16px",
            border: `1px solid ${t.color}30`,
            borderLeft: `4px solid ${t.color}`,
            boxShadow: dark
              ? "0 12px 40px rgba(0,0,0,0.5)"
              : "0 12px 40px rgba(0,0,0,0.15)",
            display: "flex",
            gap: 12,
            alignItems: "flex-start",
            animation: "slideIn 0.3s ease",
            cursor: "pointer",
          }}
          onClick={() => {
            onNavigate(t.destination);
            onDismiss(t.id);
          }}
        >
          <div
            style={{
              width: 34,
              height: 34,
              borderRadius: 9,
              background: `${t.color}20`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: t.color,
              flexShrink: 0,
            }}
          >
            <Ic n={t.icon} s={16} />
          </div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div
              style={{
                fontSize: 13,
                fontWeight: 700,
                color: dark ? "#f1f5f9" : "#0f172a",
                lineHeight: 1.3,
                marginBottom: 2,
              }}
            >
              {t.title}
            </div>
            <div style={{ fontSize: 11, color: dark ? "#64748b" : "#94a3b8" }}>
              {t.detail}
            </div>
            <div
              style={{
                fontSize: 11,
                color: t.color,
                fontWeight: 600,
                marginTop: 4,
              }}
            >
              Click to view →
            </div>
          </div>
          <button
            onClick={(e) => {
              e.stopPropagation();
              onDismiss(t.id);
            }}
            style={{
              border: "none",
              background: "transparent",
              color: dark ? "#475569" : "#94a3b8",
              cursor: "pointer",
              fontSize: 16,
              lineHeight: 1,
              padding: 0,
              flexShrink: 0,
            }}
          >
            ×
          </button>
        </div>
      ))}
    </div>
  );
};

// ─── NOTIFICATION PANEL ───────────────────────────────────────────────────────
const CATS = ["All", "Attendance", "Fees", "Notices", "Staff"];

const NotificationPanel = ({ onClose, onNavigate }) => {
  const { dark } = useTheme();
  const { data } = useData();
  const { readIds, markRead, markAllRead } = useNotif();
  const [tab, setTab] = useState("All");

  const allNotifs = useNotifications(data);
  const priColor = { High: "#ef4444", Medium: "#f59e0b", Low: "#22c55e" };

  const filtered = allNotifs.filter((n) => {
    if (tab === "All") return true;
    if (tab === "Attendance") return n.category === "attendance";
    if (tab === "Fees") return n.category === "fees";
    if (tab === "Notices") return n.category === "notice";
    if (tab === "Staff") return n.category === "staff";
    return true;
  });

  const unreadCount = allNotifs.filter((n) => !readIds.includes(n.id)).length;

  const bg = dark ? "#1a2540" : "#fff";
  const border = dark ? "rgba(255,255,255,0.09)" : "#e2e8f0";
  const sub = dark ? "#64748b" : "#94a3b8";

  const handleClick = (n) => {
    markRead(n.id);
    onNavigate(n.destination);
    onClose();
  };

  return (
    <>
      <div
        onClick={onClose}
        style={{ position: "fixed", inset: 0, zIndex: 89 }}
      />
      <div
        style={{
          position: "absolute",
          top: 48,
          right: 0,
          width: 380,
          background: bg,
          borderRadius: 20,
          border: `1px solid ${border}`,
          boxShadow: dark
            ? "0 32px 80px rgba(0,0,0,0.6)"
            : "0 32px 80px rgba(0,0,0,0.18)",
          zIndex: 90,
          overflow: "hidden",
        }}
      >
        {/* Header */}
        <div
          style={{
            padding: "16px 18px 0",
            borderBottom: `1px solid ${border}`,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: 12,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 9 }}>
              <span
                style={{
                  fontSize: 16,
                  fontWeight: 900,
                  color: dark ? "#f1f5f9" : "#0f172a",
                  letterSpacing: "-0.3px",
                }}
              >
                Notifications
              </span>
              {unreadCount > 0 && (
                <span
                  style={{
                    fontSize: 11,
                    fontWeight: 800,
                    background: "#ef4444",
                    color: "#fff",
                    borderRadius: 20,
                    padding: "2px 8px",
                  }}
                >
                  {unreadCount} new
                </span>
              )}
            </div>
            <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
              {unreadCount > 0 && (
                <button
                  onClick={() => markAllRead(allNotifs.map((n) => n.id))}
                  style={{
                    fontSize: 12,
                    fontWeight: 600,
                    color: "#22c55e",
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                  }}
                >
                  Mark all read
                </button>
              )}
              <button
                onClick={onClose}
                style={{
                  border: "none",
                  background: dark ? "rgba(255,255,255,0.08)" : "#f1f5f9",
                  borderRadius: 8,
                  width: 28,
                  height: 28,
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: sub,
                }}
              >
                <Ic n="close" s={14} />
              </button>
            </div>
          </div>

          {/* Category tabs */}
          <div
            style={{
              display: "flex",
              gap: 4,
              overflowX: "auto",
              paddingBottom: 12,
            }}
          >
            {CATS.map((c) => {
              const catCount =
                c === "All"
                  ? unreadCount
                  : allNotifs.filter(
                      (n) =>
                        !readIds.includes(n.id) &&
                        (c === "Attendance"
                          ? n.category === "attendance"
                          : c === "Fees"
                            ? n.category === "fees"
                            : c === "Notices"
                              ? n.category === "notice"
                              : c === "Staff"
                                ? n.category === "staff"
                                : true),
                    ).length;
              const active = tab === c;
              return (
                <button
                  key={c}
                  onClick={() => setTab(c)}
                  style={{
                    padding: "5px 12px",
                    borderRadius: 20,
                    border: "none",
                    background: active
                      ? "#22c55e"
                      : dark
                        ? "rgba(255,255,255,0.07)"
                        : "#f1f5f9",
                    color: active ? "#fff" : dark ? "#94a3b8" : "#64748b",
                    fontSize: 12,
                    fontWeight: 700,
                    cursor: "pointer",
                    whiteSpace: "nowrap",
                    display: "flex",
                    alignItems: "center",
                    gap: 5,
                    transition: "all 0.15s",
                  }}
                >
                  {c}
                  {catCount > 0 && (
                    <span
                      style={{
                        background: active
                          ? "rgba(255,255,255,0.3)"
                          : "#ef4444",
                        color: "#fff",
                        borderRadius: 20,
                        fontSize: 10,
                        padding: "0 5px",
                        fontWeight: 800,
                      }}
                    >
                      {catCount}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* List */}
        <div style={{ maxHeight: 420, overflowY: "auto" }}>
          {filtered.length === 0 && (
            <div style={{ textAlign: "center", padding: "36px 0", color: sub }}>
              <div style={{ fontSize: 32, marginBottom: 8 }}>🎉</div>
              <div style={{ fontSize: 13, fontWeight: 600 }}>
                All caught up!
              </div>
            </div>
          )}
          {filtered.map((n, i) => {
            const isRead = readIds.includes(n.id);
            const pc = priColor[n.priority] || "#64748b";
            return (
              <div
                key={n.id}
                onClick={() => handleClick(n)}
                style={{
                  display: "flex",
                  alignItems: "flex-start",
                  gap: 12,
                  padding: "13px 18px",
                  cursor: "pointer",
                  background: isRead
                    ? "transparent"
                    : dark
                      ? "rgba(255,255,255,0.03)"
                      : "rgba(34,197,94,0.025)",
                  borderBottom: `1px solid ${dark ? "rgba(255,255,255,0.04)" : "#f8fafc"}`,
                  borderLeft: `3px solid ${isRead ? "transparent" : pc}`,
                  transition: "all 0.15s",
                  position: "relative",
                }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.background = dark
                    ? "rgba(255,255,255,0.06)"
                    : "#f8fafc")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.background = isRead
                    ? "transparent"
                    : dark
                      ? "rgba(255,255,255,0.03)"
                      : "rgba(34,197,94,0.025)")
                }
              >
                {/* Icon */}
                <div
                  style={{
                    width: 38,
                    height: 38,
                    borderRadius: 11,
                    background: `${n.color}18`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: n.color,
                    flexShrink: 0,
                  }}
                >
                  <Ic n={n.icon} s={17} />
                </div>

                <div style={{ flex: 1, minWidth: 0 }}>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "flex-start",
                      justifyContent: "space-between",
                      gap: 8,
                      marginBottom: 3,
                    }}
                  >
                    <div
                      style={{
                        fontSize: 13,
                        fontWeight: isRead ? 500 : 700,
                        color: isRead
                          ? dark
                            ? "#475569"
                            : "#94a3b8"
                          : dark
                            ? "#f1f5f9"
                            : "#0f172a",
                        lineHeight: 1.35,
                      }}
                    >
                      {n.title}
                    </div>
                    <span
                      style={{
                        fontSize: 10,
                        fontWeight: 700,
                        color: pc,
                        background: `${pc}18`,
                        padding: "2px 7px",
                        borderRadius: 20,
                        whiteSpace: "nowrap",
                        flexShrink: 0,
                      }}
                    >
                      {n.priority}
                    </span>
                  </div>
                  <div
                    style={{
                      fontSize: 12,
                      color: dark ? "#475569" : "#94a3b8",
                      marginBottom: 5,
                      lineHeight: 1.3,
                    }}
                  >
                    {n.detail}
                  </div>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                    }}
                  >
                    <span
                      style={{ fontSize: 11, color: n.color, fontWeight: 700 }}
                    >
                      → {n.destinationLabel}
                    </span>
                    <span
                      style={{
                        fontSize: 11,
                        color: dark ? "#334155" : "#cbd5e1",
                      }}
                    >
                      {n.time}
                    </span>
                  </div>
                </div>

                {!isRead && (
                  <div
                    style={{
                      width: 7,
                      height: 7,
                      borderRadius: "50%",
                      background: pc,
                      flexShrink: 0,
                      marginTop: 6,
                    }}
                  />
                )}
              </div>
            );
          })}
        </div>

        {/* Footer */}
        <div
          style={{
            padding: "12px 18px",
            borderTop: `1px solid ${border}`,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <span style={{ fontSize: 12, color: sub }}>
            {allNotifs.length} total notifications
          </span>
          <button
            onClick={() => {
              onNavigate("notifications");
              onClose();
            }}
            style={{
              fontSize: 12,
              fontWeight: 700,
              color: "#22c55e",
              background: "none",
              border: "none",
              cursor: "pointer",
            }}
          >
            View all →
          </button>
        </div>
      </div>
    </>
  );
};

const TopBar = ({ user, page, onMenu }) => {
  const { dark, toggle } = useTheme();
  const { data } = useData();
  const navigate = useNav();
  const { readIds } = useNotif();
  const [q, setQ] = useState("");
  const [showNotifs, setShowNotifs] = useState(false);

  const bg = dark ? "#0b1120" : "#fff";
  const border = dark ? "rgba(255,255,255,0.06)" : "#f1f5f9";

  const allNotifs = useNotifications(data);
  const totalUnread = allNotifs.filter((n) => !readIds.includes(n.id)).length;

  return (
    <header
      style={{
        position: "fixed",
        top: 0,
        left: 240,
        right: 0,
        height: 62,
        background: bg,
        borderBottom: `1px solid ${border}`,
        display: "flex",
        alignItems: "center",
        padding: "0 22px",
        gap: 14,
        zIndex: 30,
      }}
    >
      <button
        onClick={onMenu}
        style={{
          display: "none",
          border: "none",
          background: "transparent",
          cursor: "pointer",
          color: dark ? "#94a3b8" : "#64748b",
        }}
        className="sb-menu-btn"
      >
        <Ic n="menu" s={22} />
      </button>
      <h1
        style={{
          margin: 0,
          fontSize: 17,
          fontWeight: 800,
          color: dark ? "#f1f5f9" : "#0f172a",
          flex: 1,
          letterSpacing: "-0.3px",
        }}
      >
        {pageTitle[page]}
      </h1>

      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 8,
          padding: "7px 14px",
          borderRadius: 11,
          background: dark ? "rgba(255,255,255,0.04)" : "#f8fafc",
          border: dark
            ? "1px solid rgba(255,255,255,0.07)"
            : "1px solid #e2e8f0",
          minWidth: 180,
        }}
      >
        <Ic n="search" s={15} />
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search…"
          style={{
            border: "none",
            background: "transparent",
            outline: "none",
            fontSize: 13,
            color: dark ? "#cbd5e1" : "#475569",
            width: "100%",
          }}
        />
      </div>

      <button
        onClick={toggle}
        style={{
          width: 38,
          height: 38,
          borderRadius: 11,
          border: dark
            ? "1px solid rgba(255,255,255,0.07)"
            : "1px solid #e2e8f0",
          background: dark ? "rgba(255,255,255,0.04)" : "#f8fafc",
          cursor: "pointer",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: dark ? "#94a3b8" : "#64748b",
        }}
      >
        <Ic n={dark ? "sun" : "moon"} s={16} />
      </button>

      {/* Bell button */}
      <div style={{ position: "relative" }}>
        <button
          onClick={() => setShowNotifs((v) => !v)}
          style={{
            width: 38,
            height: 38,
            borderRadius: 11,
            border: showNotifs
              ? "1.5px solid #22c55e"
              : dark
                ? "1px solid rgba(255,255,255,0.07)"
                : "1px solid #e2e8f0",
            background: showNotifs
              ? dark
                ? "rgba(34,197,94,0.12)"
                : "rgba(34,197,94,0.07)"
              : dark
                ? "rgba(255,255,255,0.04)"
                : "#f8fafc",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: showNotifs ? "#22c55e" : dark ? "#94a3b8" : "#64748b",
            transition: "all 0.18s",
            position: "relative",
          }}
        >
          <Ic n="bell" s={16} />
          {totalUnread > 0 && !showNotifs && (
            <span
              style={{
                position: "absolute",
                inset: -2,
                borderRadius: 13,
                border: "2px solid #22c55e",
                opacity: 0.45,
                animation: "ping 1.8s ease-out infinite",
              }}
            />
          )}
        </button>

        {totalUnread > 0 && (
          <span
            style={{
              position: "absolute",
              top: -6,
              right: -6,
              minWidth: 18,
              height: 18,
              background: "#ef4444",
              color: "#fff",
              borderRadius: 20,
              fontSize: 10,
              fontWeight: 800,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              padding: "0 4px",
              border: `2px solid ${bg}`,
              zIndex: 1,
              pointerEvents: "none",
            }}
          >
            {totalUnread > 9 ? "9+" : totalUnread}
          </span>
        )}

        {showNotifs && (
          <NotificationPanel
            onClose={() => setShowNotifs(false)}
            onNavigate={(p) => {
              navigate(p);
              setShowNotifs(false);
            }}
          />
        )}
      </div>

      <Avatar initials={user.avatar} idx={0} size={36} />
    </header>
  );
};

// ═══════════════════════════════════════════════════════════════════════════════
// DASHBOARD
// ═══════════════════════════════════════════════════════════════════════════════
const Dashboard = ({ user }) => {
  const { data } = useData();
  const card = useCard();
  const { dark } = useTheme();

  const todayStr = "2026-03-09";
  const todayAtt = data.attendance.filter((a) => a.date === todayStr);
  const present = todayAtt.filter((a) => a.status === "Present").length;
  const absent = todayAtt.filter((a) => a.status === "Absent").length;
  const late = todayAtt.filter((a) => a.status === "Late").length;
  const totalFees = data.fees.reduce((s, f) => s + f.amount, 0);
  const collectedFees = data.fees.reduce((s, f) => s + f.paid, 0);
  const subjectAvgs = ["math", "science", "english", "history", "physics"].map(
    (sub) => ({
      subject: sub.charAt(0).toUpperCase() + sub.slice(1),
      avg: Math.round(
        data.results.reduce((s, r) => s + (r[sub] || 0), 0) /
          data.results.length,
      ),
    }),
  );

  return (
    <div>
      <div
        style={{
          marginBottom: 22,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: 10,
        }}
      >
        <div>
          <h2
            style={{
              margin: 0,
              fontSize: 21,
              fontWeight: 900,
              color: dark ? "#f1f5f9" : "#0f172a",
              letterSpacing: "-0.5px",
            }}
          >
            Good morning, {user.name.split(" ")[0]} 👋
          </h2>
          <p
            style={{
              margin: "4px 0 0",
              color: dark ? "#64748b" : "#94a3b8",
              fontSize: 13,
            }}
          >
            Here's today's school overview — {new Date().toDateString()}
          </p>
        </div>
      </div>

      {/* Stats */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(170px,1fr))",
          gap: 14,
          marginBottom: 20,
        }}
      >
        <StatCard
          label="Total Students"
          value={data.students.length}
          icon="students"
          color="#22c55e"
          trend={5}
        />
        <StatCard
          label="Present Today"
          value={present}
          icon="attendance"
          color="#3b82f6"
          sub={`of ${data.students.length} students`}
        />
        <StatCard
          label="Absent Today"
          value={absent}
          icon="notices"
          color="#ef4444"
        />
        <StatCard
          label="Late Today"
          value={late}
          icon="timetable"
          color="#f59e0b"
        />
        <StatCard
          label="Total Teachers"
          value={data.teachers.length}
          icon="teachers"
          color="#8b5cf6"
          trend={0}
        />
        <StatCard
          label="Fees Collected"
          value={`$${collectedFees.toLocaleString()}`}
          icon="fees"
          color="#06b6d4"
          sub={`of $${totalFees.toLocaleString()}`}
        />
      </div>

      {/* Charts row */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "2fr 1fr",
          gap: 14,
          marginBottom: 14,
        }}
      >
        <div style={card}>
          <div
            style={{
              fontSize: 15,
              fontWeight: 700,
              color: dark ? "#f1f5f9" : "#0f172a",
              marginBottom: 16,
            }}
          >
            Attendance Trend — January
          </div>
          <MiniBar
            data={data.attendanceTrend}
            valueKey="present"
            color="#22c55e"
          />
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              marginTop: 6,
            }}
          >
            {data.attendanceTrend
              .filter((_, i) => i % 3 === 0)
              .map((d) => (
                <span
                  key={d.date}
                  style={{ fontSize: 10, color: dark ? "#475569" : "#cbd5e1" }}
                >
                  {d.date}
                </span>
              ))}
          </div>
        </div>
        <div style={card}>
          <div
            style={{
              fontSize: 15,
              fontWeight: 700,
              color: dark ? "#f1f5f9" : "#0f172a",
              marginBottom: 14,
            }}
          >
            Subject Averages
          </div>
          {subjectAvgs.map((s) => (
            <div key={s.subject} style={{ marginBottom: 10 }}>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  marginBottom: 4,
                }}
              >
                <span
                  style={{
                    fontSize: 12,
                    color: dark ? "#94a3b8" : "#64748b",
                    fontWeight: 500,
                  }}
                >
                  {s.subject}
                </span>
                <span
                  style={{
                    fontSize: 12,
                    fontWeight: 700,
                    color: dark ? "#f1f5f9" : "#0f172a",
                  }}
                >
                  {s.avg}
                </span>
              </div>
              <ProgBar value={s.avg} />
            </div>
          ))}
        </div>
      </div>

      {/* Bottom row */}
      <div
        style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 14 }}
      >
        {/* Fee summary */}
        <div style={card}>
          <div
            style={{
              fontSize: 15,
              fontWeight: 700,
              color: dark ? "#f1f5f9" : "#0f172a",
              marginBottom: 14,
            }}
          >
            Fee Summary
          </div>
          {[
            [
              "Paid",
              data.fees.filter((f) => f.status === "Paid").length,
              "#22c55e",
            ],
            [
              "Pending",
              data.fees.filter((f) => f.status === "Pending").length,
              "#f59e0b",
            ],
            [
              "Overdue",
              data.fees.filter((f) => f.status === "Overdue").length,
              "#ef4444",
            ],
          ].map(([l, v, c]) => (
            <div
              key={l}
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                marginBottom: 10,
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <div
                  style={{
                    width: 10,
                    height: 10,
                    borderRadius: "50%",
                    background: c,
                  }}
                />
                <span
                  style={{ fontSize: 13, color: dark ? "#94a3b8" : "#64748b" }}
                >
                  {l}
                </span>
              </div>
              <span style={{ fontSize: 14, fontWeight: 800, color: c }}>
                {v}
              </span>
            </div>
          ))}
          <ProgBar value={collectedFees} max={totalFees} color="#22c55e" />
          <div
            style={{
              fontSize: 11,
              color: dark ? "#475569" : "#94a3b8",
              marginTop: 5,
            }}
          >
            {Math.round((collectedFees / totalFees) * 100)}% collected
          </div>
        </div>

        {/* Top students */}
        <div style={card}>
          <div
            style={{
              fontSize: 15,
              fontWeight: 700,
              color: dark ? "#f1f5f9" : "#0f172a",
              marginBottom: 14,
            }}
          >
            Top Students
          </div>
          {data.results
            .sort(
              (a, b) =>
                b.math +
                b.science +
                b.english +
                b.history +
                b.physics -
                (a.math + a.science + a.english + a.history + a.physics),
            )
            .slice(0, 4)
            .map((r, i) => {
              const total =
                r.math + r.science + r.english + r.history + r.physics;
              return (
                <div
                  key={r.id}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 10,
                    marginBottom: 10,
                  }}
                >
                  <Avatar
                    initials={r.student
                      .split(" ")
                      .map((w) => w[0])
                      .join("")}
                    idx={i}
                    size={32}
                  />
                  <div style={{ flex: 1 }}>
                    <div
                      style={{
                        fontSize: 13,
                        fontWeight: 700,
                        color: dark ? "#f1f5f9" : "#0f172a",
                      }}
                    >
                      {r.student}
                    </div>
                    <div
                      style={{
                        fontSize: 11,
                        color: dark ? "#64748b" : "#94a3b8",
                      }}
                    >
                      {r.class}
                    </div>
                  </div>
                  <Badge label={`${total}/500`} color="#22c55e" />
                </div>
              );
            })}
        </div>

        {/* Recent notices */}
        <div style={card}>
          <div
            style={{
              fontSize: 15,
              fontWeight: 700,
              color: dark ? "#f1f5f9" : "#0f172a",
              marginBottom: 14,
            }}
          >
            Recent Notices
          </div>
          {data.notices.slice(0, 4).map((n) => (
            <div
              key={n.id}
              style={{
                marginBottom: 11,
                paddingBottom: 11,
                borderBottom: dark
                  ? "1px solid rgba(255,255,255,0.04)"
                  : "1px solid #f8fafc",
              }}
            >
              <Badge
                label={n.type}
                color={
                  n.priority === "High"
                    ? "#ef4444"
                    : n.priority === "Medium"
                      ? "#f59e0b"
                      : "#22c55e"
                }
              />
              <div
                style={{
                  fontSize: 13,
                  fontWeight: 600,
                  color: dark ? "#e2e8f0" : "#334155",
                  marginTop: 4,
                  lineHeight: 1.3,
                }}
              >
                {n.title}
              </div>
              <div
                style={{
                  fontSize: 11,
                  color: dark ? "#475569" : "#cbd5e1",
                  marginTop: 2,
                }}
              >
                {n.date}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// ═══════════════════════════════════════════════════════════════════════════════
// STUDENTS PAGE
// ═══════════════════════════════════════════════════════════════════════════════
const blankStudent = {
  name: "",
  class: "",
  roll: "",
  gender: "",
  dob: "",
  parent: "",
  phone: "",
  email: "",
  address: "",
  fees: "Pending",
  avatar: "",
};

const StudentsPage = () => {
  const { data, dispatch } = useData();
  const { dark } = useTheme();
  const card = useCard();
  const [q, setQ] = useState("");
  const [cls, setCls] = useState("All");
  const [feeF, setFeeF] = useState("All");
  const [page, setPage] = useState(1);
  const [modal, setModal] = useState(null);
  const [form, setForm] = useState(blankStudent);
  const PER = 6;

  const classes = ["All", ...new Set(data.students.map((s) => s.class))];
  const filtered = data.students.filter(
    (s) =>
      (s.name.toLowerCase().includes(q.toLowerCase()) ||
        s.email?.toLowerCase().includes(q.toLowerCase())) &&
      (cls === "All" || s.class === cls) &&
      (feeF === "All" || s.fees === feeF),
  );
  const paged = filtered.slice((page - 1) * PER, page * PER);

  const openAdd = () => {
    setForm(blankStudent);
    setModal("add");
  };
  const openEdit = (s) => {
    setForm({ ...s });
    setModal("edit");
  };
  const save = () => {
    if (!form.name || !form.class) return;
    form.avatar = form.name
      .split(" ")
      .map((w) => w[0])
      .join("")
      .slice(0, 2)
      .toUpperCase();
    if (modal === "add") dispatch({ type: "ADD_STUDENT", payload: form });
    else dispatch({ type: "UPDATE_STUDENT", payload: form });
    setModal(null);
  };
  const del = (id) => {
    if (confirm("Delete this student?"))
      dispatch({ type: "DELETE_STUDENT", payload: id });
  };

  const fld = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  return (
    <div>
      <div
        style={{
          display: "flex",
          gap: 10,
          marginBottom: 20,
          flexWrap: "wrap",
          alignItems: "center",
        }}
      >
        <SearchBar
          value={q}
          onChange={(v) => {
            setQ(v);
            setPage(1);
          }}
          placeholder="Search by name or email…"
        />
        <Select
          value={cls}
          onChange={(v) => {
            setCls(v);
            setPage(1);
          }}
          options={classes}
        />
        <Select
          value={feeF}
          onChange={(v) => {
            setFeeF(v);
            setPage(1);
          }}
          options={["All", "Paid", "Pending", "Overdue"]}
        />
        <div style={{ marginLeft: "auto" }}>
          <Btn label="Add Student" icon="plus" onClick={openAdd} />
        </div>
      </div>

      <div style={{ ...card, padding: 0, overflow: "hidden" }}>
        <Table
          cols={[
            "Student",
            "Class",
            "Roll",
            "Attendance",
            "Fees",
            "Phone",
            "Actions",
          ]}
        >
          {paged.map((s, i) => {
            const attPct = getAttendancePct(s.id, data.attendance);
            const attColor =
              attPct >= 90 ? "#22c55e" : attPct >= 75 ? "#f59e0b" : "#ef4444";
            return (
              <TR key={s.id}>
                <TD>
                  <div
                    style={{ display: "flex", alignItems: "center", gap: 10 }}
                  >
                    <Avatar
                      initials={s.avatar || s.name?.slice(0, 2) || "?"}
                      idx={(page - 1) * PER + i}
                      size={36}
                    />
                    <div>
                      <div
                        style={{
                          fontSize: 14,
                          fontWeight: 700,
                          color: dark ? "#f1f5f9" : "#0f172a",
                        }}
                      >
                        {s.name}
                      </div>
                      <div
                        style={{
                          fontSize: 11,
                          color: dark ? "#475569" : "#94a3b8",
                        }}
                      >
                        {s.email}
                      </div>
                    </div>
                  </div>
                </TD>
                <TD>
                  <Badge label={s.class} color="#3b82f6" />
                </TD>
                <TD style={{ color: dark ? "#94a3b8" : "#64748b" }}>
                  {s.roll}
                </TD>
                <TD>
                  <div
                    style={{ display: "flex", alignItems: "center", gap: 8 }}
                  >
                    <ProgBar value={attPct} color={attColor} />
                    <span
                      style={{
                        fontSize: 12,
                        fontWeight: 700,
                        color: attColor,
                        whiteSpace: "nowrap",
                      }}
                    >
                      {attPct}%
                    </span>
                  </div>
                </TD>
                <TD>
                  <Badge
                    label={s.fees}
                    color={(statusCfg[s.fees] || {}).color || "#94a3b8"}
                  />
                </TD>
                <TD
                  style={{
                    color: dark ? "#64748b" : "#94a3b8",
                    whiteSpace: "nowrap",
                  }}
                >
                  {s.phone}
                </TD>
                <TD>
                  <div style={{ display: "flex", gap: 6 }}>
                    <IconBtn icon="edit" onClick={() => openEdit(s)} />
                    <IconBtn icon="trash" danger onClick={() => del(s.id)} />
                  </div>
                </TD>
              </TR>
            );
          })}
          {!paged.length && (
            <TR>
              <TD
                style={{
                  textAlign: "center",
                  color: dark ? "#475569" : "#94a3b8",
                  padding: 32,
                }}
                colSpan={7}
              >
                No students found
              </TD>
            </TR>
          )}
        </Table>
        <Pagination
          page={page}
          total={filtered.length}
          perPage={PER}
          onChange={setPage}
        />
      </div>

      {modal && (
        <Modal
          title={modal === "add" ? "Add New Student" : "Edit Student"}
          onClose={() => setModal(null)}
          wide
        >
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "0 16px",
            }}
          >
            <div style={{ gridColumn: "1/-1" }}>
              <Input
                label="Full Name"
                value={form.name}
                onChange={(v) => fld("name", v)}
                required
              />
            </div>
            <Input
              label="Class"
              value={form.class}
              onChange={(v) => fld("class", v)}
              options={["X-A", "IX-B", "VIII-C", "VII-A", "VII-B"]}
              required
            />
            <Input
              label="Roll No"
              value={form.roll}
              onChange={(v) => fld("roll", v)}
              placeholder="001"
            />
            <Input
              label="Gender"
              value={form.gender}
              onChange={(v) => fld("gender", v)}
              options={["M", "F", "Other"]}
            />
            <Input
              label="Date of Birth"
              value={form.dob}
              onChange={(v) => fld("dob", v)}
              type="date"
            />
            <Input
              label="Parent Name"
              value={form.parent}
              onChange={(v) => fld("parent", v)}
            />
            <Input
              label="Phone"
              value={form.phone}
              onChange={(v) => fld("phone", v)}
              type="tel"
            />
            <div style={{ gridColumn: "1/-1" }}>
              <Input
                label="Email"
                value={form.email}
                onChange={(v) => fld("email", v)}
                type="email"
              />
            </div>
            <div style={{ gridColumn: "1/-1" }}>
              <Input
                label="Address"
                value={form.address}
                onChange={(v) => fld("address", v)}
              />
            </div>
            <Input
              label="Fee Status"
              value={form.fees}
              onChange={(v) => fld("fees", v)}
              options={["Paid", "Pending", "Overdue"]}
            />
          </div>
          <BtnRow
            onCancel={() => setModal(null)}
            onSave={save}
            saveLabel={modal === "add" ? "Add Student" : "Save Changes"}
          />
        </Modal>
      )}
    </div>
  );
};

// ═══════════════════════════════════════════════════════════════════════════════
// TEACHERS PAGE
// ═══════════════════════════════════════════════════════════════════════════════
const blankTeacher = {
  name: "",
  subject: "",
  classes: [],
  experience: "",
  status: "Active",
  phone: "",
  email: "",
  rating: 4.5,
  salary: "",
  joinDate: "",
};

const TeachersPage = () => {
  const { data, dispatch } = useData();
  const { dark } = useTheme();
  const card = useCard();
  const [q, setQ] = useState("");
  const [statusF, setStatusF] = useState("All");
  const [modal, setModal] = useState(null);
  const [form, setForm] = useState(blankTeacher);

  const filtered = data.teachers.filter(
    (t) =>
      (t.name.toLowerCase().includes(q.toLowerCase()) ||
        t.subject.toLowerCase().includes(q.toLowerCase())) &&
      (statusF === "All" || t.status === statusF),
  );

  const openAdd = () => {
    setForm({ ...blankTeacher, classes: [] });
    setModal("add");
  };
  const openEdit = (t) => {
    setForm({ ...t });
    setModal("edit");
  };
  const save = () => {
    if (!form.name) return;
    form.avatar = form.name
      .split(" ")
      .map((w) => w[0])
      .join("")
      .slice(0, 2)
      .toUpperCase();
    if (modal === "add") dispatch({ type: "ADD_TEACHER", payload: form });
    else dispatch({ type: "UPDATE_TEACHER", payload: form });
    setModal(null);
  };
  const del = (id) => {
    if (confirm("Delete this teacher?"))
      dispatch({ type: "DELETE_TEACHER", payload: id });
  };
  const fld = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  return (
    <div>
      <div
        style={{
          display: "flex",
          gap: 10,
          marginBottom: 20,
          flexWrap: "wrap",
          alignItems: "center",
        }}
      >
        <SearchBar
          value={q}
          onChange={setQ}
          placeholder="Search by name or subject…"
        />
        <Select
          value={statusF}
          onChange={setStatusF}
          options={["All", "Active", "On Leave", "Inactive"]}
        />
        <div style={{ marginLeft: "auto" }}>
          <Btn
            label="Add Teacher"
            icon="plus"
            onClick={openAdd}
            color="#3b82f6"
          />
        </div>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill,minmax(280px,1fr))",
          gap: 14,
        }}
      >
        {filtered.map((t, i) => (
          <div key={t.id} style={{ ...card }}>
            <div
              style={{
                display: "flex",
                alignItems: "flex-start",
                justifyContent: "space-between",
                marginBottom: 14,
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <Avatar initials={t.avatar} idx={i} size={48} />
                <div>
                  <div
                    style={{
                      fontSize: 15,
                      fontWeight: 800,
                      color: dark ? "#f1f5f9" : "#0f172a",
                    }}
                  >
                    {t.name}
                  </div>
                  <div
                    style={{
                      fontSize: 12,
                      color: "#3b82f6",
                      fontWeight: 700,
                      marginTop: 1,
                    }}
                  >
                    {t.subject}
                  </div>
                </div>
              </div>
              <Badge
                label={t.status}
                color={(statusCfg[t.status] || {}).color || "#94a3b8"}
              />
            </div>
            <div
              style={{
                fontSize: 12,
                color: dark ? "#64748b" : "#94a3b8",
                lineHeight: 1.8,
                marginBottom: 12,
              }}
            >
              <div>📚 {t.classes?.join(", ") || "—"}</div>
              <div>⏱ {t.experience} yrs experience</div>
              <div>📞 {t.phone}</div>
              <div>💰 ${t.salary?.toLocaleString?.() || t.salary}/mo</div>
            </div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <div style={{ display: "flex", gap: 2 }}>
                {[1, 2, 3, 4, 5].map((s) => (
                  <span
                    key={s}
                    style={{
                      color:
                        s <= Math.floor(t.rating)
                          ? "#f59e0b"
                          : dark
                            ? "#374151"
                            : "#e5e7eb",
                      fontSize: 14,
                    }}
                  >
                    ★
                  </span>
                ))}
                <span
                  style={{
                    fontSize: 12,
                    fontWeight: 700,
                    color: dark ? "#94a3b8" : "#64748b",
                    marginLeft: 4,
                  }}
                >
                  {t.rating}
                </span>
              </div>
              <div style={{ display: "flex", gap: 6 }}>
                <IconBtn icon="edit" onClick={() => openEdit(t)} />
                <IconBtn icon="trash" danger onClick={() => del(t.id)} />
              </div>
            </div>
          </div>
        ))}
        {!filtered.length && (
          <div
            style={{
              ...card,
              gridColumn: "1/-1",
              textAlign: "center",
              color: dark ? "#475569" : "#94a3b8",
              padding: 40,
            }}
          >
            No teachers found
          </div>
        )}
      </div>

      {modal && (
        <Modal
          title={modal === "add" ? "Add Teacher" : "Edit Teacher"}
          onClose={() => setModal(null)}
          wide
        >
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "0 16px",
            }}
          >
            <div style={{ gridColumn: "1/-1" }}>
              <Input
                label="Full Name"
                value={form.name}
                onChange={(v) => fld("name", v)}
                required
              />
            </div>
            <Input
              label="Subject"
              value={form.subject}
              onChange={(v) => fld("subject", v)}
              options={[
                "Mathematics",
                "Science",
                "English",
                "History",
                "Physics",
                "Art & Music",
                "PE",
                "Biology",
                "Chemistry",
              ]}
            />
            <Input
              label="Experience (years)"
              value={form.experience}
              onChange={(v) => fld("experience", v)}
              type="number"
            />
            <Input
              label="Phone"
              value={form.phone}
              onChange={(v) => fld("phone", v)}
              type="tel"
            />
            <Input
              label="Salary ($)"
              value={form.salary}
              onChange={(v) => fld("salary", v)}
              type="number"
            />
            <div style={{ gridColumn: "1/-1" }}>
              <Input
                label="Email"
                value={form.email}
                onChange={(v) => fld("email", v)}
                type="email"
              />
            </div>
            <Input
              label="Status"
              value={form.status}
              onChange={(v) => fld("status", v)}
              options={["Active", "On Leave", "Inactive"]}
            />
            <Input
              label="Rating (1-5)"
              value={form.rating}
              onChange={(v) => fld("rating", parseFloat(v))}
              type="number"
            />
            <Input
              label="Join Date"
              value={form.joinDate}
              onChange={(v) => fld("joinDate", v)}
              type="date"
            />
          </div>
          <BtnRow
            onCancel={() => setModal(null)}
            onSave={save}
            saveLabel={modal === "add" ? "Add Teacher" : "Save Changes"}
            saveColor="#3b82f6"
          />
        </Modal>
      )}
    </div>
  );
};

// ═══════════════════════════════════════════════════════════════════════════════
// CLASSES PAGE
// ═══════════════════════════════════════════════════════════════════════════════
const ClassesPage = () => {
  const { data, dispatch } = useData();
  const { dark } = useTheme();
  const card = useCard();
  const [modal, setModal] = useState(false);
  const [form, setForm] = useState({
    name: "",
    grade: "",
    section: "",
    teacher: "",
    room: "",
    students: 0,
  });
  const fld = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  const save = () => {
    if (!form.name) return;
    dispatch({ type: "ADD_CLASS", payload: form });
    setModal(false);
  };

  return (
    <div>
      <div
        style={{
          display: "flex",
          justifyContent: "flex-end",
          marginBottom: 20,
        }}
      >
        <Btn
          label="Add Class"
          icon="plus"
          onClick={() => setModal(true)}
          color="#8b5cf6"
        />
      </div>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill,minmax(240px,1fr))",
          gap: 14,
        }}
      >
        {data.classes.map((c, i) => (
          <div
            key={c.id}
            style={{ ...card, borderTop: `3px solid ${avatarColor(i)}` }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                marginBottom: 12,
              }}
            >
              <div
                style={{
                  fontSize: 24,
                  fontWeight: 900,
                  color: dark ? "#f1f5f9" : "#0f172a",
                  letterSpacing: "-1px",
                }}
              >
                {c.name}
              </div>
              <IconBtn
                icon="trash"
                danger
                onClick={() =>
                  dispatch({ type: "DELETE_CLASS", payload: c.id })
                }
              />
            </div>
            <div
              style={{
                fontSize: 12,
                color: dark ? "#64748b" : "#94a3b8",
                lineHeight: 2,
              }}
            >
              <div>👨‍🏫 {c.teacher}</div>
              <div>🏫 Room {c.room}</div>
              <div>👨‍🎓 {c.students} students</div>
              <div>
                📋 Grade {c.grade}, Section {c.section}
              </div>
            </div>
          </div>
        ))}
      </div>
      {modal && (
        <Modal title="Add New Class" onClose={() => setModal(false)}>
          <Input
            label="Class Name (e.g. XI-A)"
            value={form.name}
            onChange={(v) => fld("name", v)}
            required
          />
          <Input
            label="Grade"
            value={form.grade}
            onChange={(v) => fld("grade", v)}
            options={["VI", "VII", "VIII", "IX", "X", "XI", "XII"]}
          />
          <Input
            label="Section"
            value={form.section}
            onChange={(v) => fld("section", v)}
            options={["A", "B", "C", "D"]}
          />
          <Input
            label="Class Teacher"
            value={form.teacher}
            onChange={(v) => fld("teacher", v)}
            options={data.teachers.map((t) => t.name)}
          />
          <Input
            label="Room No"
            value={form.room}
            onChange={(v) => fld("room", v)}
            placeholder="e.g. 201"
          />
          <Input
            label="Student Count"
            value={form.students}
            onChange={(v) => fld("students", parseInt(v) || 0)}
            type="number"
          />
          <BtnRow
            onCancel={() => setModal(false)}
            onSave={save}
            saveColor="#8b5cf6"
          />
        </Modal>
      )}
    </div>
  );
};

// ═══════════════════════════════════════════════════════════════════════════════
// ATTENDANCE PAGE
// ═══════════════════════════════════════════════════════════════════════════════
const AttendancePage = () => {
  const { data, dispatch } = useData();
  const { dark } = useTheme();
  const card = useCard();
  const [selClass, setSelClass] = useState("X-A");
  const [selDate, setSelDate] = useState("2026-03-09");
  const [marks, setMarks] = useState({});
  const [saved, setSaved] = useState(false);

  const classStudents = data.students.filter((s) => s.class === selClass);

  useEffect(() => {
    const existing = {};
    data.attendance
      .filter((a) => a.date === selDate && a.class === selClass)
      .forEach((a) => {
        existing[a.studentId] = a.status;
      });
    const init = {};
    classStudents.forEach((s) => {
      init[s.id] = existing[s.id] || "Present";
    });
    setMarks(init);
    setSaved(false);
  }, [selClass, selDate]);

  const counts = {
    Present: Object.values(marks).filter((v) => v === "Present").length,
    Absent: Object.values(marks).filter((v) => v === "Absent").length,
    Late: Object.values(marks).filter((v) => v === "Late").length,
  };

  const saveAtt = () => {
    const records = classStudents.map((s, i) => ({
      id: Date.now() + i,
      studentId: s.id,
      date: selDate,
      status: marks[s.id] || "Present",
      class: selClass,
    }));
    dispatch({
      type: "SAVE_ATTENDANCE",
      payload: { date: selDate, class: selClass, records },
    });
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const statusOpts = ["Present", "Absent", "Late"];
  const statusCol = { Present: "#22c55e", Absent: "#ef4444", Late: "#f59e0b" };

  const classes = [...new Set(data.students.map((s) => s.class))];

  return (
    <div>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(140px,1fr))",
          gap: 14,
          marginBottom: 20,
        }}
      >
        <StatCard
          label="Present"
          value={counts.Present}
          icon="attendance"
          color="#22c55e"
        />
        <StatCard
          label="Absent"
          value={counts.Absent}
          icon="notices"
          color="#ef4444"
        />
        <StatCard
          label="Late"
          value={counts.Late}
          icon="timetable"
          color="#f59e0b"
        />
        <StatCard
          label="Total"
          value={classStudents.length}
          icon="students"
          color="#3b82f6"
        />
      </div>

      <div style={{ ...card, padding: 0, overflow: "hidden" }}>
        <div
          style={{
            padding: "18px 20px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: 10,
            borderBottom: dark
              ? "1px solid rgba(255,255,255,0.06)"
              : "1px solid #f1f5f9",
          }}
        >
          <div
            style={{
              fontSize: 15,
              fontWeight: 800,
              color: dark ? "#f1f5f9" : "#0f172a",
            }}
          >
            Mark Attendance
          </div>
          <div
            style={{
              display: "flex",
              gap: 10,
              flexWrap: "wrap",
              alignItems: "center",
            }}
          >
            <input
              type="date"
              value={selDate}
              onChange={(e) => setSelDate(e.target.value)}
              style={{
                padding: "8px 12px",
                borderRadius: 10,
                border: dark
                  ? "1px solid rgba(255,255,255,0.08)"
                  : "1px solid #e2e8f0",
                background: dark ? "#0f172a" : "#f8fafc",
                color: dark ? "#94a3b8" : "#475569",
                fontSize: 13,
                cursor: "pointer",
              }}
            />
            <Select value={selClass} onChange={setSelClass} options={classes} />
            <button
              onClick={saveAtt}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 7,
                padding: "8px 18px",
                borderRadius: 10,
                border: "none",
                background: saved
                  ? "#16a34a"
                  : "linear-gradient(135deg,#22c55e,#16a34a)",
                color: "#fff",
                fontSize: 13,
                fontWeight: 700,
                cursor: "pointer",
                transition: "all 0.2s",
              }}
            >
              <Ic n={saved ? "check" : "save"} s={15} />
              {saved ? "Saved!" : "Save Attendance"}
            </button>
          </div>
        </div>

        <Table cols={["#", "Student", "Roll", "Mark Attendance", "Status"]}>
          {classStudents.map((s, i) => {
            const status = marks[s.id] || "Present";
            return (
              <TR key={s.id}>
                <TD style={{ color: dark ? "#475569" : "#94a3b8", width: 40 }}>
                  {i + 1}
                </TD>
                <TD>
                  <div
                    style={{ display: "flex", alignItems: "center", gap: 10 }}
                  >
                    <Avatar initials={s.avatar} idx={i} size={32} />
                    <span
                      style={{
                        fontSize: 14,
                        fontWeight: 600,
                        color: dark ? "#f1f5f9" : "#0f172a",
                      }}
                    >
                      {s.name}
                    </span>
                  </div>
                </TD>
                <TD style={{ color: dark ? "#64748b" : "#94a3b8" }}>
                  {s.roll}
                </TD>
                <TD>
                  <div style={{ display: "flex", gap: 8 }}>
                    {statusOpts.map((opt) => (
                      <button
                        key={opt}
                        onClick={() => setMarks((m) => ({ ...m, [s.id]: opt }))}
                        style={{
                          padding: "5px 14px",
                          borderRadius: 20,
                          border: `2px solid ${status === opt ? statusCol[opt] : "transparent"}`,
                          background:
                            status === opt
                              ? `${statusCol[opt]}22`
                              : "transparent",
                          color:
                            status === opt
                              ? statusCol[opt]
                              : dark
                                ? "#475569"
                                : "#94a3b8",
                          fontSize: 12,
                          fontWeight: 700,
                          cursor: "pointer",
                          transition: "all 0.15s",
                        }}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </TD>
                <TD>
                  <Badge label={status} color={statusCol[status]} />
                </TD>
              </TR>
            );
          })}
        </Table>
      </div>

      {/* History */}
      <div style={{ ...card, marginTop: 16 }}>
        <div
          style={{
            fontSize: 15,
            fontWeight: 700,
            color: dark ? "#f1f5f9" : "#0f172a",
            marginBottom: 14,
          }}
        >
          Attendance History — {selClass}
        </div>
        <Table
          cols={["Student", "Total Days", "Present", "Absent", "Late", "Rate"]}
        >
          {classStudents.map((s, i) => {
            const rec = data.attendance.filter((a) => a.studentId === s.id);
            const p = rec.filter((a) => a.status === "Present").length;
            const ab = rec.filter((a) => a.status === "Absent").length;
            const lt = rec.filter((a) => a.status === "Late").length;
            const rate = rec.length ? Math.round((p / rec.length) * 100) : 0;
            return (
              <TR key={s.id}>
                <TD>
                  <div
                    style={{ display: "flex", alignItems: "center", gap: 8 }}
                  >
                    <Avatar initials={s.avatar} idx={i} size={28} />
                    <span
                      style={{
                        fontWeight: 600,
                        color: dark ? "#f1f5f9" : "#0f172a",
                      }}
                    >
                      {s.name}
                    </span>
                  </div>
                </TD>
                <TD
                  style={{
                    color: dark ? "#94a3b8" : "#64748b",
                    fontWeight: 600,
                  }}
                >
                  {rec.length}
                </TD>
                <TD style={{ color: "#22c55e", fontWeight: 700 }}>{p}</TD>
                <TD style={{ color: "#ef4444", fontWeight: 700 }}>{ab}</TD>
                <TD style={{ color: "#f59e0b", fontWeight: 700 }}>{lt}</TD>
                <TD>
                  <div
                    style={{ display: "flex", alignItems: "center", gap: 8 }}
                  >
                    <ProgBar
                      value={rate}
                      color={
                        rate >= 90
                          ? "#22c55e"
                          : rate >= 75
                            ? "#f59e0b"
                            : "#ef4444"
                      }
                    />
                    <span
                      style={{
                        fontSize: 12,
                        fontWeight: 700,
                        color:
                          rate >= 90
                            ? "#22c55e"
                            : rate >= 75
                              ? "#f59e0b"
                              : "#ef4444",
                        whiteSpace: "nowrap",
                      }}
                    >
                      {rate}%
                    </span>
                  </div>
                </TD>
              </TR>
            );
          })}
        </Table>
      </div>
    </div>
  );
};

// ═══════════════════════════════════════════════════════════════════════════════
// FEES PAGE
// ═══════════════════════════════════════════════════════════════════════════════
const FeesPage = () => {
  const { data, dispatch } = useData();
  const { dark } = useTheme();
  const card = useCard();
  const [q, setQ] = useState("");
  const [statusF, setStatusF] = useState("All");
  const [page, setPage] = useState(1);
  const [modal, setModal] = useState(null);
  const [form, setForm] = useState({
    student: "",
    class: "",
    amount: "",
    term: "Term 1",
    dueDate: "",
    status: "Pending",
    paid: 0,
    due: 0,
  });
  const PER = 7;

  const filtered = data.fees.filter(
    (f) =>
      f.student.toLowerCase().includes(q.toLowerCase()) &&
      (statusF === "All" || f.status === statusF),
  );
  const paged = filtered.slice((page - 1) * PER, page * PER);

  const totalAmt = data.fees.reduce((s, f) => s + f.amount, 0);
  const collected = data.fees.reduce((s, f) => s + f.paid, 0);
  const pending = data.fees.reduce((s, f) => s + f.due, 0);
  const overdue = data.fees
    .filter((f) => f.status === "Overdue")
    .reduce((s, f) => s + f.due, 0);

  const collect = (id) => dispatch({ type: "COLLECT_FEE", payload: id });
  const fld = (k, v) => setForm((f) => ({ ...f, [k]: v }));
  const saveNew = () => {
    if (!form.student || !form.amount) return;
    const amt = parseFloat(form.amount) || 0;
    dispatch({
      type: "ADD_FEE",
      payload: { ...form, amount: amt, paid: 0, due: amt, status: "Pending" },
    });
    setModal(null);
  };

  return (
    <div>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(160px,1fr))",
          gap: 14,
          marginBottom: 20,
        }}
      >
        <StatCard
          label="Total Billed"
          value={`$${totalAmt.toLocaleString()}`}
          icon="fees"
          color="#94a3b8"
        />
        <StatCard
          label="Collected"
          value={`$${collected.toLocaleString()}`}
          icon="fees"
          color="#22c55e"
          trend={8}
        />
        <StatCard
          label="Pending"
          value={`$${pending.toLocaleString()}`}
          icon="fees"
          color="#f59e0b"
        />
        <StatCard
          label="Overdue"
          value={`$${overdue.toLocaleString()}`}
          icon="fees"
          color="#ef4444"
        />
      </div>

      {/* Collection rate */}
      <div style={{ ...card, marginBottom: 16 }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            marginBottom: 8,
          }}
        >
          <span
            style={{
              fontSize: 14,
              fontWeight: 700,
              color: dark ? "#f1f5f9" : "#0f172a",
            }}
          >
            Collection Rate
          </span>
          <span style={{ fontSize: 18, fontWeight: 900, color: "#22c55e" }}>
            {Math.round((collected / totalAmt) * 100)}%
          </span>
        </div>
        <ProgBar value={collected} max={totalAmt} color="#22c55e" />
      </div>

      <div style={{ ...card, padding: 0, overflow: "hidden" }}>
        <div
          style={{
            padding: "16px 20px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: 10,
            borderBottom: dark
              ? "1px solid rgba(255,255,255,0.06)"
              : "1px solid #f1f5f9",
          }}
        >
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
            <SearchBar
              value={q}
              onChange={(v) => {
                setQ(v);
                setPage(1);
              }}
              placeholder="Search student…"
            />
            <Select
              value={statusF}
              onChange={(v) => {
                setStatusF(v);
                setPage(1);
              }}
              options={["All", "Paid", "Pending", "Overdue"]}
            />
          </div>
          <Btn
            label="Add Fee Record"
            icon="plus"
            onClick={() => setModal("add")}
          />
        </div>
        <Table
          cols={[
            "Student",
            "Class",
            "Term",
            "Total",
            "Paid",
            "Balance",
            "Due Date",
            "Status",
            "Action",
          ]}
        >
          {paged.map((f) => (
            <TR key={f.id}>
              <TD>
                <span
                  style={{
                    fontSize: 14,
                    fontWeight: 700,
                    color: dark ? "#f1f5f9" : "#0f172a",
                  }}
                >
                  {f.student}
                </span>
              </TD>
              <TD>
                <Badge label={f.class} color="#3b82f6" />
              </TD>
              <TD style={{ color: dark ? "#64748b" : "#94a3b8" }}>{f.term}</TD>
              <TD
                style={{ fontWeight: 700, color: dark ? "#cbd5e1" : "#475569" }}
              >
                ${f.amount}
              </TD>
              <TD style={{ fontWeight: 700, color: "#22c55e" }}>${f.paid}</TD>
              <TD
                style={{
                  fontWeight: 700,
                  color: f.due > 0 ? "#ef4444" : dark ? "#475569" : "#94a3b8",
                }}
              >
                ${f.due}
              </TD>
              <TD
                style={{
                  color: dark ? "#64748b" : "#94a3b8",
                  whiteSpace: "nowrap",
                }}
              >
                {f.dueDate}
              </TD>
              <TD>
                <Badge
                  label={f.status}
                  color={(statusCfg[f.status] || {}).color || "#94a3b8"}
                />
              </TD>
              <TD>
                {f.status !== "Paid" && (
                  <button
                    onClick={() => collect(f.id)}
                    style={{
                      padding: "5px 14px",
                      borderRadius: 8,
                      border: "none",
                      background: "rgba(34,197,94,0.15)",
                      color: "#22c55e",
                      fontSize: 12,
                      fontWeight: 700,
                      cursor: "pointer",
                      whiteSpace: "nowrap",
                    }}
                  >
                    Collect
                  </button>
                )}
              </TD>
            </TR>
          ))}
        </Table>
        <Pagination
          page={page}
          total={filtered.length}
          perPage={PER}
          onChange={setPage}
        />
      </div>

      {modal === "add" && (
        <Modal title="Add Fee Record" onClose={() => setModal(null)}>
          <Input
            label="Student Name"
            value={form.student}
            onChange={(v) => fld("student", v)}
            options={data.students.map((s) => s.name)}
            required
          />
          <Input
            label="Class"
            value={form.class}
            onChange={(v) => fld("class", v)}
            options={["X-A", "IX-B", "VIII-C", "VII-A", "VII-B"]}
          />
          <Input
            label="Term"
            value={form.term}
            onChange={(v) => fld("term", v)}
            options={["Term 1", "Term 2", "Term 3", "Annual"]}
          />
          <Input
            label="Amount ($)"
            value={form.amount}
            onChange={(v) => fld("amount", v)}
            type="number"
            required
          />
          <Input
            label="Due Date"
            value={form.dueDate}
            onChange={(v) => fld("dueDate", v)}
            type="date"
          />
          <BtnRow
            onCancel={() => setModal(null)}
            onSave={saveNew}
            saveLabel="Add Record"
          />
        </Modal>
      )}
    </div>
  );
};

// ═══════════════════════════════════════════════════════════════════════════════
// RESULTS PAGE
// ═══════════════════════════════════════════════════════════════════════════════
const blankResult = {
  student: "",
  studentId: 0,
  class: "",
  exam: "Mid-Term 2026",
  math: "",
  science: "",
  english: "",
  history: "",
  physics: "",
};

const ResultsPage = () => {
  const { data, dispatch } = useData();
  const { dark } = useTheme();
  const card = useCard();
  const [q, setQ] = useState("");
  const [cls, setCls] = useState("All");
  const [exam, setExam] = useState("Mid-Term 2026");
  const [modal, setModal] = useState(null);
  const [form, setForm] = useState(blankResult);

  const exams = [...new Set(data.results.map((r) => r.exam))];
  const classes = ["All", ...new Set(data.results.map((r) => r.class))];

  const filtered = data.results
    .filter(
      (r) =>
        r.student.toLowerCase().includes(q.toLowerCase()) &&
        (cls === "All" || r.class === cls) &&
        r.exam === exam,
    )
    .map((r) => ({
      ...r,
      total: r.math + r.science + r.english + r.history + r.physics,
      grade: getGrade(r.math + r.science + r.english + r.history + r.physics),
    }))
    .sort((a, b) => b.total - a.total);

  const openAdd = () => {
    setForm({ ...blankResult });
    setModal("add");
  };
  const openEdit = (r) => {
    setForm({ ...r });
    setModal("edit");
  };
  const save = () => {
    const p = {
      ...form,
      math: +form.math || 0,
      science: +form.science || 0,
      english: +form.english || 0,
      history: +form.history || 0,
      physics: +form.physics || 0,
    };
    if (modal === "add") dispatch({ type: "ADD_RESULT", payload: p });
    else dispatch({ type: "UPDATE_RESULT", payload: p });
    setModal(null);
  };
  const del = (id) => {
    if (confirm("Delete this result?"))
      dispatch({ type: "DELETE_RESULT", payload: id });
  };
  const fld = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  const avg = (key) =>
    filtered.length
      ? Math.round(
          filtered.reduce((s, r) => s + (r[key] || 0), 0) / filtered.length,
        )
      : 0;

  return (
    <div>
      {/* Subject averages */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(130px,1fr))",
          gap: 14,
          marginBottom: 20,
        }}
      >
        {["math", "science", "english", "history", "physics"].map((sub) => (
          <StatCard
            key={sub}
            label={sub.charAt(0).toUpperCase() + sub.slice(1)}
            value={avg(sub)}
            icon="results"
            color={avatarColor(
              ["math", "science", "english", "history", "physics"].indexOf(sub),
            )}
          />
        ))}
      </div>

      <div style={{ ...card, padding: 0, overflow: "hidden" }}>
        <div
          style={{
            padding: "16px 20px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: 10,
            borderBottom: dark
              ? "1px solid rgba(255,255,255,0.06)"
              : "1px solid #f1f5f9",
          }}
        >
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
            <SearchBar
              value={q}
              onChange={setQ}
              placeholder="Search student…"
            />
            <Select value={cls} onChange={setCls} options={classes} />
            <Select value={exam} onChange={setExam} options={exams} />
          </div>
          <Btn
            label="Add Result"
            icon="plus"
            onClick={openAdd}
            color="#8b5cf6"
          />
        </div>
        <Table
          cols={[
            "Rank",
            "Student",
            "Class",
            "Math",
            "Science",
            "English",
            "History",
            "Physics",
            "Total",
            "Grade",
            "Actions",
          ]}
        >
          {filtered.map((r, i) => (
            <TR key={r.id}>
              <TD>
                <span
                  style={{
                    width: 28,
                    height: 28,
                    borderRadius: "50%",
                    background:
                      i === 0
                        ? "rgba(245,158,11,0.15)"
                        : dark
                          ? "rgba(255,255,255,0.06)"
                          : "#f8fafc",
                    color: i === 0 ? "#f59e0b" : dark ? "#64748b" : "#94a3b8",
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontWeight: 800,
                    fontSize: 12,
                  }}
                >
                  {i + 1}
                </span>
              </TD>
              <TD>
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <Avatar
                    initials={r.student
                      .split(" ")
                      .map((w) => w[0])
                      .join("")}
                    idx={i}
                    size={30}
                  />
                  <span
                    style={{
                      fontWeight: 700,
                      color: dark ? "#f1f5f9" : "#0f172a",
                      whiteSpace: "nowrap",
                    }}
                  >
                    {r.student}
                  </span>
                </div>
              </TD>
              <TD>
                <Badge label={r.class} color="#3b82f6" />
              </TD>
              {["math", "science", "english", "history", "physics"].map(
                (sub) => (
                  <TD
                    key={sub}
                    style={{
                      fontWeight: 700,
                      color:
                        r[sub] >= 90
                          ? "#22c55e"
                          : r[sub] >= 75
                            ? "#3b82f6"
                            : dark
                              ? "#cbd5e1"
                              : "#475569",
                    }}
                  >
                    {r[sub]}
                  </TD>
                ),
              )}
              <TD
                style={{ fontWeight: 900, color: dark ? "#f1f5f9" : "#0f172a" }}
              >
                {r.total}
              </TD>
              <TD>
                <Badge
                  label={r.grade}
                  color={(statusCfg[r.grade] || {}).color || "#94a3b8"}
                />
              </TD>
              <TD>
                <div style={{ display: "flex", gap: 6 }}>
                  <IconBtn icon="edit" onClick={() => openEdit(r)} />
                  <IconBtn icon="trash" danger onClick={() => del(r.id)} />
                </div>
              </TD>
            </TR>
          ))}
          {!filtered.length && (
            <TR>
              <TD
                style={{
                  textAlign: "center",
                  color: dark ? "#475569" : "#94a3b8",
                  padding: 32,
                }}
                colSpan={11}
              >
                No results found
              </TD>
            </TR>
          )}
        </Table>
      </div>

      {modal && (
        <Modal
          title={modal === "add" ? "Add Result" : "Edit Result"}
          onClose={() => setModal(null)}
          wide
        >
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "0 16px",
            }}
          >
            <div style={{ gridColumn: "1/-1" }}>
              <Input
                label="Student"
                value={form.student}
                onChange={(v) => {
                  fld("student", v);
                  const s = data.students.find((s) => s.name === v);
                  if (s) {
                    fld("class", s.class);
                    fld("studentId", s.id);
                  }
                }}
                options={data.students.map((s) => s.name)}
                required
              />
            </div>
            <Input
              label="Class"
              value={form.class}
              onChange={(v) => fld("class", v)}
              options={["X-A", "IX-B", "VIII-C", "VII-A", "VII-B"]}
            />
            <Input
              label="Exam"
              value={form.exam}
              onChange={(v) => fld("exam", v)}
              options={[
                "Mid-Term 2026",
                "Final 2025",
                "Unit Test 1",
                "Unit Test 2",
              ]}
            />
            {["math", "science", "english", "history", "physics"].map((sub) => (
              <Input
                key={sub}
                label={
                  sub.charAt(0).toUpperCase() + sub.slice(1) + " (out of 100)"
                }
                value={form[sub]}
                onChange={(v) => fld(sub, v)}
                type="number"
              />
            ))}
          </div>
          <BtnRow
            onCancel={() => setModal(null)}
            onSave={save}
            saveLabel={modal === "add" ? "Add Result" : "Save"}
            saveColor="#8b5cf6"
          />
        </Modal>
      )}
    </div>
  );
};

// ═══════════════════════════════════════════════════════════════════════════════
// NOTICES PAGE
// ═══════════════════════════════════════════════════════════════════════════════
const blankNotice = {
  title: "",
  type: "General",
  priority: "Medium",
  content: "",
  audience: "All",
};

const NoticesPage = () => {
  const { data, dispatch } = useData();
  const { dark } = useTheme();
  const [modal, setModal] = useState(null);
  const [form, setForm] = useState(blankNotice);
  const [typeF, setTypeF] = useState("All");
  const [priF, setPriF] = useState("All");
  const fld = (k, v) => setForm((f) => ({ ...f, [k]: v }));

  const typeColor = {
    Event: "#3b82f6",
    Academic: "#8b5cf6",
    Meeting: "#f59e0b",
    Holiday: "#22c55e",
    General: "#64748b",
  };

  const filtered = data.notices.filter(
    (n) =>
      (typeF === "All" || n.type === typeF) &&
      (priF === "All" || n.priority === priF),
  );

  const openAdd = () => {
    setForm({ ...blankNotice });
    setModal("add");
  };
  const openEdit = (n) => {
    setForm({ ...n });
    setModal("edit");
  };
  const save = () => {
    if (!form.title) return;
    if (modal === "add") dispatch({ type: "ADD_NOTICE", payload: form });
    else dispatch({ type: "UPDATE_NOTICE", payload: form });
    setModal(null);
  };
  const del = (id) => {
    if (confirm("Delete this notice?"))
      dispatch({ type: "DELETE_NOTICE", payload: id });
  };

  return (
    <div>
      <div
        style={{
          display: "flex",
          gap: 10,
          marginBottom: 20,
          flexWrap: "wrap",
          alignItems: "center",
        }}
      >
        <Select
          value={typeF}
          onChange={setTypeF}
          options={[
            "All",
            "Event",
            "Academic",
            "Meeting",
            "Holiday",
            "General",
          ]}
        />
        <Select
          value={priF}
          onChange={setPriF}
          options={["All", "High", "Medium", "Low"]}
        />
        <div style={{ marginLeft: "auto" }}>
          <Btn label="Post Notice" icon="plus" onClick={openAdd} />
        </div>
      </div>

      {filtered.length === 0 && (
        <div
          style={{
            textAlign: "center",
            color: dark ? "#475569" : "#94a3b8",
            padding: 40,
          }}
        >
          No notices found
        </div>
      )}

      {filtered.map((n) => {
        const tc = typeColor[n.type] || "#64748b";
        const pc =
          n.priority === "High"
            ? "#ef4444"
            : n.priority === "Medium"
              ? "#f59e0b"
              : "#22c55e";
        return (
          <div
            key={n.id}
            style={{
              background: dark ? "#1e293b" : "#fff",
              borderRadius: 16,
              border: dark
                ? "1px solid rgba(255,255,255,0.07)"
                : "1px solid #f1f5f9",
              padding: "18px 20px",
              display: "flex",
              gap: 16,
              marginBottom: 12,
              boxShadow: dark ? "none" : "0 1px 8px rgba(0,0,0,0.06)",
              borderLeft: `4px solid ${tc}`,
            }}
          >
            <div style={{ flex: 1 }}>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                  marginBottom: 8,
                  flexWrap: "wrap",
                }}
              >
                <Badge label={n.type} color={tc} />
                <Badge label={`${n.priority} Priority`} color={pc} />
                <Badge label={`Audience: ${n.audience}`} color="#64748b" />
                <span
                  style={{
                    fontSize: 11,
                    color: dark ? "#475569" : "#94a3b8",
                    marginLeft: "auto",
                  }}
                >
                  {n.date} · by {n.author}
                </span>
              </div>
              <h3
                style={{
                  margin: "0 0 6px",
                  fontSize: 16,
                  fontWeight: 800,
                  color: dark ? "#f1f5f9" : "#0f172a",
                }}
              >
                {n.title}
              </h3>
              <p
                style={{
                  margin: 0,
                  fontSize: 13,
                  color: dark ? "#64748b" : "#94a3b8",
                  lineHeight: 1.65,
                }}
              >
                {n.content}
              </p>
            </div>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: 6,
                flexShrink: 0,
              }}
            >
              <IconBtn icon="edit" onClick={() => openEdit(n)} />
              <IconBtn icon="trash" danger onClick={() => del(n.id)} />
            </div>
          </div>
        );
      })}

      {modal && (
        <Modal
          title={modal === "add" ? "Post New Notice" : "Edit Notice"}
          onClose={() => setModal(null)}
        >
          <Input
            label="Title"
            value={form.title}
            onChange={(v) => fld("title", v)}
            required
          />
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: "0 14px",
            }}
          >
            <Input
              label="Type"
              value={form.type}
              onChange={(v) => fld("type", v)}
              options={["Event", "Academic", "Meeting", "Holiday", "General"]}
            />
            <Input
              label="Priority"
              value={form.priority}
              onChange={(v) => fld("priority", v)}
              options={["High", "Medium", "Low"]}
            />
            <Input
              label="Audience"
              value={form.audience}
              onChange={(v) => fld("audience", v)}
              options={["All", "Students", "Teachers", "Parents"]}
            />
          </div>
          <Input
            label="Content"
            value={form.content}
            onChange={(v) => fld("content", v)}
            type="textarea"
            required
          />
          <BtnRow
            onCancel={() => setModal(null)}
            onSave={save}
            saveLabel={modal === "add" ? "Publish" : "Save Changes"}
          />
        </Modal>
      )}
    </div>
  );
};

// ═══════════════════════════════════════════════════════════════════════════════
// TIMETABLE PAGE
// ═══════════════════════════════════════════════════════════════════════════════
const SUBJECTS = [
  "Math",
  "Science",
  "English",
  "History",
  "Physics",
  "Art",
  "PE",
  "Biology",
  "—",
];
const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];
const PERIODS = [
  "8:00–9:00",
  "9:00–10:00",
  "10:00–11:00",
  "11:00–12:00",
  "1:00–2:00",
  "2:00–3:00",
  "3:00–4:00",
];
const SUB_COLOR = {
  Math: "#3b82f6",
  Science: "#22c55e",
  English: "#8b5cf6",
  History: "#f59e0b",
  Physics: "#ec4899",
  Art: "#f97316",
  PE: "#06b6d4",
  Biology: "#10b981",
  "—": "transparent",
};

const TimetablePage = () => {
  const { data, dispatch } = useData();
  const { dark } = useTheme();
  const card = useCard();
  const [selClass, setSelClass] = useState("X-A");
  const [editMode, setEditMode] = useState(false);
  const [localSched, setLocalSched] = useState(null);

  const classes = Object.keys(data.timetable);
  const schedule = localSched || data.timetable[selClass] || {};

  useEffect(() => {
    setLocalSched(null);
    setEditMode(false);
  }, [selClass]);

  const startEdit = () => {
    const deep = {};
    DAYS.forEach((d) => {
      deep[d] = [...(data.timetable[selClass]?.[d] || PERIODS.map(() => "—"))];
    });
    setLocalSched(deep);
    setEditMode(true);
  };

  const changeCell = (day, pi, val) =>
    setLocalSched((s) => {
      const n = { ...s, [day]: [...s[day]] };
      n[day][pi] = val;
      return n;
    });

  const saveT = () => {
    dispatch({
      type: "UPDATE_TIMETABLE",
      payload: { class: selClass, schedule: localSched },
    });
    setEditMode(false);
    setLocalSched(null);
  };

  return (
    <div>
      <div
        style={{
          display: "flex",
          gap: 10,
          marginBottom: 20,
          flexWrap: "wrap",
          alignItems: "center",
        }}
      >
        <Select value={selClass} onChange={setSelClass} options={classes} />
        <div style={{ marginLeft: "auto", display: "flex", gap: 8 }}>
          {editMode ? (
            <>
              <Btn
                label="Cancel"
                onClick={() => {
                  setEditMode(false);
                  setLocalSched(null);
                }}
                outline
              />
              <Btn label="Save Timetable" icon="save" onClick={saveT} />
            </>
          ) : (
            <Btn
              label="Edit Timetable"
              icon="edit"
              onClick={startEdit}
              color="#f59e0b"
            />
          )}
        </div>
      </div>

      <div style={{ ...card, padding: 0, overflow: "auto" }}>
        <table
          style={{ width: "100%", borderCollapse: "collapse", minWidth: 650 }}
        >
          <thead>
            <tr
              style={{
                background: dark ? "rgba(255,255,255,0.03)" : "#fafafa",
                borderBottom: dark
                  ? "1px solid rgba(255,255,255,0.06)"
                  : "1px solid #f1f5f9",
              }}
            >
              <th
                style={{
                  padding: "13px 16px",
                  textAlign: "left",
                  fontSize: 11,
                  fontWeight: 700,
                  color: dark ? "#475569" : "#94a3b8",
                  letterSpacing: "0.5px",
                  textTransform: "uppercase",
                  whiteSpace: "nowrap",
                }}
              >
                Period
              </th>
              {DAYS.map((d) => (
                <th
                  key={d}
                  style={{
                    padding: "13px 16px",
                    textAlign: "center",
                    fontSize: 12,
                    fontWeight: 700,
                    color: dark ? "#94a3b8" : "#475569",
                    whiteSpace: "nowrap",
                  }}
                >
                  {d}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {PERIODS.map((p, pi) => (
              <tr
                key={p}
                style={{
                  borderBottom: dark
                    ? "1px solid rgba(255,255,255,0.04)"
                    : "1px solid #f8fafc",
                }}
              >
                <td
                  style={{
                    padding: "10px 16px",
                    fontSize: 12,
                    fontWeight: 600,
                    color: dark ? "#64748b" : "#94a3b8",
                    whiteSpace: "nowrap",
                  }}
                >
                  {p}
                </td>
                {DAYS.map((d) => {
                  const subj = (schedule[d] || [])[pi] || "—";
                  const color = SUB_COLOR[subj] || "#64748b";
                  return (
                    <td
                      key={d}
                      style={{ padding: "8px 6px", textAlign: "center" }}
                    >
                      {editMode ? (
                        <select
                          value={subj}
                          onChange={(e) => changeCell(d, pi, e.target.value)}
                          style={{
                            padding: "5px 8px",
                            borderRadius: 8,
                            border: `1.5px solid ${color}`,
                            background: dark ? "#0f172a" : "#f8fafc",
                            color,
                            fontSize: 12,
                            fontWeight: 700,
                            cursor: "pointer",
                            maxWidth: 90,
                          }}
                        >
                          {SUBJECTS.map((s) => (
                            <option key={s} value={s}>
                              {s}
                            </option>
                          ))}
                        </select>
                      ) : subj !== "—" ? (
                        <div
                          style={{
                            padding: "7px 10px",
                            borderRadius: 9,
                            background: `${color}18`,
                            color,
                            fontSize: 12,
                            fontWeight: 700,
                            border: `1px solid ${color}28`,
                            display: "inline-block",
                          }}
                        >
                          {subj}
                        </div>
                      ) : (
                        <span
                          style={{
                            color: dark ? "#2d3748" : "#e2e8f0",
                            fontSize: 18,
                          }}
                        >
                          ·
                        </span>
                      )}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div
        style={{ display: "flex", flexWrap: "wrap", gap: 10, marginTop: 16 }}
      >
        {Object.entries(SUB_COLOR)
          .filter(([k]) => k !== "—")
          .map(([s, c]) => (
            <div
              key={s}
              style={{ display: "flex", alignItems: "center", gap: 6 }}
            >
              <div
                style={{
                  width: 10,
                  height: 10,
                  borderRadius: "50%",
                  background: c,
                }}
              />
              <span
                style={{ fontSize: 12, color: dark ? "#64748b" : "#94a3b8" }}
              >
                {s}
              </span>
            </div>
          ))}
      </div>
    </div>
  );
};

// ═══════════════════════════════════════════════════════════════════════════════
// NOTIFICATIONS FULL PAGE
// ═══════════════════════════════════════════════════════════════════════════════
const NotificationsPage = () => {
  const { data } = useData();
  const { dark } = useTheme();
  const { readIds, markRead, markAllRead } = useNotif();
  const navigate = useNav();
  const card = useCard();
  const [tab, setTab] = useState("All");
  const [priF, setPriF] = useState("All");

  const allNotifs = useNotifications(data);
  const priColor = { High: "#ef4444", Medium: "#f59e0b", Low: "#22c55e" };

  const filtered = allNotifs.filter((n) => {
    const catMatch =
      tab === "All" ||
      (tab === "Attendance" && n.category === "attendance") ||
      (tab === "Fees" && n.category === "fees") ||
      (tab === "Notices" && n.category === "notice") ||
      (tab === "Staff" && n.category === "staff");
    const priMatch = priF === "All" || n.priority === priF;
    return catMatch && priMatch;
  });

  const unread = allNotifs.filter((n) => !readIds.includes(n.id));

  return (
    <div>
      {/* Summary stats */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(150px,1fr))",
          gap: 14,
          marginBottom: 22,
        }}
      >
        {[
          {
            label: "Total",
            value: allNotifs.length,
            color: "#3b82f6",
            icon: "bell",
          },
          {
            label: "Unread",
            value: unread.length,
            color: "#ef4444",
            icon: "bell",
          },
          {
            label: "High Priority",
            value: allNotifs.filter((n) => n.priority === "High").length,
            color: "#ef4444",
            icon: "notices",
          },
          {
            label: "Attendance",
            value: allNotifs.filter((n) => n.category === "attendance").length,
            color: "#f59e0b",
            icon: "attendance",
          },
          {
            label: "Fee Alerts",
            value: allNotifs.filter((n) => n.category === "fees").length,
            color: "#22c55e",
            icon: "fees",
          },
        ].map((s) => (
          <StatCard
            key={s.label}
            label={s.label}
            value={s.value}
            icon={s.icon}
            color={s.color}
          />
        ))}
      </div>

      <div style={{ ...card, padding: 0, overflow: "hidden" }}>
        {/* Toolbar */}
        <div
          style={{
            padding: "16px 20px",
            borderBottom: dark
              ? "1px solid rgba(255,255,255,0.06)"
              : "1px solid #f1f5f9",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: 10,
          }}
        >
          <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
            {CATS.map((c) => (
              <button
                key={c}
                onClick={() => setTab(c)}
                style={{
                  padding: "6px 14px",
                  borderRadius: 20,
                  border: "none",
                  background:
                    tab === c
                      ? "#22c55e"
                      : dark
                        ? "rgba(255,255,255,0.07)"
                        : "#f1f5f9",
                  color: tab === c ? "#fff" : dark ? "#94a3b8" : "#64748b",
                  fontSize: 12,
                  fontWeight: 700,
                  cursor: "pointer",
                  transition: "all 0.15s",
                }}
              >
                {c}
              </button>
            ))}
          </div>
          <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
            <Select
              value={priF}
              onChange={setPriF}
              options={["All", "High", "Medium", "Low"]}
            />
            {unread.length > 0 && (
              <Btn
                label="Mark all read"
                onClick={() => markAllRead(allNotifs.map((n) => n.id))}
                outline
                color="#22c55e"
              />
            )}
          </div>
        </div>

        {/* Notification rows */}
        {filtered.length === 0 && (
          <div
            style={{
              textAlign: "center",
              padding: 48,
              color: dark ? "#475569" : "#94a3b8",
            }}
          >
            <div style={{ fontSize: 40, marginBottom: 10 }}>🎉</div>
            <div style={{ fontSize: 14, fontWeight: 600 }}>
              No notifications in this category
            </div>
          </div>
        )}
        {filtered.map((n) => {
          const isRead = readIds.includes(n.id);
          const pc = priColor[n.priority] || "#64748b";
          return (
            <div
              key={n.id}
              onClick={() => {
                markRead(n.id);
                navigate(n.destination);
              }}
              style={{
                display: "flex",
                alignItems: "flex-start",
                gap: 14,
                padding: "16px 20px",
                borderBottom: dark
                  ? "1px solid rgba(255,255,255,0.04)"
                  : "1px solid #f8fafc",
                cursor: "pointer",
                borderLeft: `4px solid ${isRead ? "transparent" : pc}`,
                background: isRead
                  ? "transparent"
                  : dark
                    ? "rgba(255,255,255,0.02)"
                    : "rgba(34,197,94,0.02)",
                transition: "all 0.15s",
              }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.background = dark
                  ? "rgba(255,255,255,0.05)"
                  : "#f8fafc")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.background = isRead
                  ? "transparent"
                  : dark
                    ? "rgba(255,255,255,0.02)"
                    : "rgba(34,197,94,0.02)")
              }
            >
              {/* Icon */}
              <div
                style={{
                  width: 44,
                  height: 44,
                  borderRadius: 13,
                  background: `${n.color}18`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: n.color,
                  flexShrink: 0,
                }}
              >
                <Ic n={n.icon} s={20} />
              </div>

              <div style={{ flex: 1, minWidth: 0 }}>
                <div
                  style={{
                    display: "flex",
                    alignItems: "flex-start",
                    gap: 10,
                    marginBottom: 4,
                    flexWrap: "wrap",
                  }}
                >
                  <span
                    style={{
                      fontSize: 14,
                      fontWeight: isRead ? 500 : 700,
                      color: isRead
                        ? dark
                          ? "#475569"
                          : "#94a3b8"
                        : dark
                          ? "#f1f5f9"
                          : "#0f172a",
                      flex: 1,
                    }}
                  >
                    {n.title}
                  </span>
                  <span
                    style={{
                      fontSize: 11,
                      fontWeight: 700,
                      color: pc,
                      background: `${pc}18`,
                      padding: "3px 9px",
                      borderRadius: 20,
                      whiteSpace: "nowrap",
                    }}
                  >
                    {n.priority}
                  </span>
                  {!isRead && (
                    <div
                      style={{
                        width: 8,
                        height: 8,
                        borderRadius: "50%",
                        background: pc,
                        flexShrink: 0,
                        marginTop: 4,
                      }}
                    />
                  )}
                </div>
                <div
                  style={{
                    fontSize: 12,
                    color: dark ? "#475569" : "#94a3b8",
                    marginBottom: 6,
                  }}
                >
                  {n.detail}
                </div>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 12,
                    flexWrap: "wrap",
                  }}
                >
                  <span
                    style={{ fontSize: 12, fontWeight: 700, color: n.color }}
                  >
                    → {n.destinationLabel}
                  </span>
                  <Badge
                    label={
                      n.category.charAt(0).toUpperCase() + n.category.slice(1)
                    }
                    color={n.color}
                  />
                  <span
                    style={{
                      fontSize: 11,
                      color: dark ? "#334155" : "#cbd5e1",
                      marginLeft: "auto",
                    }}
                  >
                    {n.time}
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

// ═══════════════════════════════════════════════════════════════════════════════
// ROOT APP
// ═══════════════════════════════════════════════════════════════════════════════
export default function SchoolApp() {
  const [dark, setDark] = useState(true);
  const [user, setUser] = useState(null);
  const [page, setPage] = useState("dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [data, rawDispatch] = useReducer(dataReducer, INITIAL_DATA);
  const [toasts, setToasts] = useState([]);
  const [readIds, setReadIds] = useState([]);

  // ── Toast helpers ──────────────────────────────────────────────────────────
  const addToast = useCallback((toast) => {
    const id = Date.now() + Math.random();
    setToasts((t) => [...t, { ...toast, id }]);
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 5000);
  }, []);
  const dismissToast = useCallback(
    (id) => setToasts((t) => t.filter((x) => x.id !== id)),
    [],
  );

  // ── Dispatch wrapper — intercepts actions and fires toasts ─────────────────
  const dispatch = useCallback(
    (action) => {
      rawDispatch(action);
      // Generate toast for important actions
      switch (action.type) {
        case "SAVE_ATTENDANCE": {
          const absent = action.payload.records.filter(
            (r) => r.status === "Absent",
          );
          const late = action.payload.records.filter(
            (r) => r.status === "Late",
          );
          if (absent.length > 0)
            addToast({
              icon: "attendance",
              color: "#ef4444",
              title: `${absent.length} student${absent.length > 1 ? "s" : ""} marked Absent`,
              detail: `Class ${action.payload.class} · ${action.payload.date}`,
              destination: "attendance",
            });
          if (late.length > 0)
            addToast({
              icon: "attendance",
              color: "#f59e0b",
              title: `${late.length} student${late.length > 1 ? "s" : ""} arrived Late`,
              detail: `Class ${action.payload.class} · ${action.payload.date}`,
              destination: "attendance",
            });
          if (absent.length === 0 && late.length === 0)
            addToast({
              icon: "check",
              color: "#22c55e",
              title: "Attendance saved",
              detail: `All present · ${action.payload.class}`,
              destination: "attendance",
            });
          break;
        }
        case "ADD_NOTICE":
          addToast({
            icon: "notices",
            color: action.payload.priority === "High" ? "#ef4444" : "#f59e0b",
            title: `Notice posted: ${action.payload.title?.slice(0, 40)}`,
            detail: `Priority: ${action.payload.priority} · ${action.payload.audience}`,
            destination: "notices",
          });
          break;
        case "COLLECT_FEE":
          addToast({
            icon: "fees",
            color: "#22c55e",
            title: "Fee collected successfully",
            detail: "Payment recorded and status updated",
            destination: "fees",
          });
          break;
        case "ADD_FEE":
          addToast({
            icon: "fees",
            color: "#f59e0b",
            title: `New fee record added`,
            detail: `${action.payload.student} · $${action.payload.amount}`,
            destination: "fees",
          });
          break;
        case "ADD_STUDENT":
          addToast({
            icon: "students",
            color: "#22c55e",
            title: `Student added: ${action.payload.name}`,
            detail: `Class ${action.payload.class}`,
            destination: "students",
          });
          break;
        case "DELETE_STUDENT":
          addToast({
            icon: "students",
            color: "#ef4444",
            title: "Student removed",
            detail: "Record deleted from system",
            destination: "students",
          });
          break;
        case "ADD_TEACHER":
          addToast({
            icon: "teachers",
            color: "#3b82f6",
            title: `Teacher added: ${action.payload.name}`,
            detail: action.payload.subject,
            destination: "teachers",
          });
          break;
        case "ADD_RESULT":
          addToast({
            icon: "results",
            color: "#8b5cf6",
            title: `Result added for ${action.payload.student}`,
            detail: `${action.payload.exam} · ${action.payload.class}`,
            destination: "results",
          });
          break;
        case "UPDATE_TIMETABLE":
          addToast({
            icon: "timetable",
            color: "#06b6d4",
            title: "Timetable updated",
            detail: `Class ${action.payload.class} schedule saved`,
            destination: "timetable",
          });
          break;
        default:
          break;
      }
    },
    [rawDispatch, addToast],
  );

  // ── Notification read state ────────────────────────────────────────────────
  const markRead = useCallback(
    (id) => setReadIds((r) => (r.includes(id) ? r : [...r, id])),
    [],
  );
  const markAllRead = useCallback(
    (ids) => setReadIds((r) => [...new Set([...r, ...ids])]),
    [],
  );
  const notifCtx = { readIds, markRead, markAllRead };

  const themeCtx = { dark, toggle: () => setDark((d) => !d) };
  const dataCtx = { data, dispatch };

  const navigate = useCallback((p) => setPage(p), []);

  const PAGES = {
    dashboard: Dashboard,
    students: StudentsPage,
    teachers: TeachersPage,
    classes: ClassesPage,
    attendance: AttendancePage,
    fees: FeesPage,
    results: ResultsPage,
    notices: NoticesPage,
    timetable: TimetablePage,
    notifications: NotificationsPage,
  };
  const PageComp = PAGES[page] || Dashboard;

  // Add "Notifications" to sidebar nav for Admin
  const navItemsWithNotif = {
    Admin: [
      ["dashboard", "Dashboard"],
      ["students", "Students"],
      ["teachers", "Teachers"],
      ["classes", "Classes"],
      ["attendance", "Attendance"],
      ["fees", "Fees"],
      ["results", "Results"],
      ["notices", "Notices"],
      ["timetable", "Timetable"],
      ["notifications", "Notifications"],
    ],
    Teacher: [
      ["dashboard", "Dashboard"],
      ["attendance", "Attendance"],
      ["results", "Results"],
      ["notices", "Notices"],
      ["timetable", "Timetable"],
      ["notifications", "Notifications"],
    ],
    Student: [
      ["dashboard", "Dashboard"],
      ["attendance", "My Attendance"],
      ["results", "My Results"],
      ["notices", "Notices"],
      ["timetable", "Timetable"],
      ["notifications", "Notifications"],
    ],
    Parent: [
      ["dashboard", "Dashboard"],
      ["attendance", "Child Attendance"],
      ["results", "Child Results"],
      ["fees", "Fee Status"],
      ["notices", "Notices"],
      ["notifications", "Notifications"],
    ],
  };

  const css = `
    *{box-sizing:border-box;margin:0;padding:0;}
    body{font-family:'DM Sans','Segoe UI',sans-serif;}
    ::-webkit-scrollbar{width:5px;height:5px;}
    ::-webkit-scrollbar-track{background:transparent;}
    ::-webkit-scrollbar-thumb{background:${dark ? "rgba(255,255,255,0.1)" : "rgba(0,0,0,0.1)"};border-radius:3px;}
    input,select,textarea,button{font-family:inherit;}
    @keyframes ping{0%{transform:scale(1);opacity:0.45;}70%{transform:scale(1.6);opacity:0;}100%{transform:scale(1.6);opacity:0;}}
    @keyframes slideIn{from{transform:translateX(120px);opacity:0;}to{transform:translateX(0);opacity:1;}}
    @media(max-width:768px){
      .sb-menu-btn{display:flex!important;}
      aside{transform:${sidebarOpen ? "translateX(0)" : "translateX(-240px)"}!important;}
      .main-wrap{margin-left:0!important;}
      header{left:0!important;}
    }
  `;

  if (!user)
    return (
      <ThemeCtx.Provider value={themeCtx}>
        <DataCtx.Provider value={dataCtx}>
          <NavCtx.Provider value={navigate}>
            <NotifCtx.Provider value={notifCtx}>
              <style>{css}</style>
              <LoginPage
                onLogin={(u) => {
                  setUser(u);
                  setPage("dashboard");
                }}
              />
            </NotifCtx.Provider>
          </NavCtx.Provider>
        </DataCtx.Provider>
      </ThemeCtx.Provider>
    );

  const bg = dark ? "#070d1a" : "#f1f5f9";

  // Override navItems used by Sidebar to include Notifications
  const SidebarWithNotif = (props) => (
    <Sidebar {...props} navOverride={navItemsWithNotif} />
  );

  return (
    <ThemeCtx.Provider value={themeCtx}>
      <DataCtx.Provider value={dataCtx}>
        <NavCtx.Provider value={navigate}>
          <NotifCtx.Provider value={notifCtx}>
            <style>{css}</style>
            <div
              style={{ display: "flex", minHeight: "100vh", background: bg }}
            >
              <SidebarWithNotif
                user={user}
                page={page}
                setPage={(p) => {
                  setPage(p);
                  setSidebarOpen(false);
                }}
                open={sidebarOpen}
                setOpen={setSidebarOpen}
                onLogout={() => {
                  setUser(null);
                  setPage("dashboard");
                }}
              />
              <div
                className="main-wrap"
                style={{
                  flex: 1,
                  marginLeft: 240,
                  minHeight: "100vh",
                  display: "flex",
                  flexDirection: "column",
                }}
              >
                <TopBar
                  user={user}
                  page={page}
                  onMenu={() => setSidebarOpen((o) => !o)}
                />
                <main
                  style={{
                    flex: 1,
                    padding: "80px 22px 28px",
                    maxWidth: 1400,
                    width: "100%",
                  }}
                >
                  <PageComp user={user} />
                </main>
              </div>
            </div>
            {/* Global toast container */}
            <ToastContainer
              toasts={toasts}
              onDismiss={dismissToast}
              onNavigate={navigate}
            />
          </NotifCtx.Provider>
        </NavCtx.Provider>
      </DataCtx.Provider>
    </ThemeCtx.Provider>
  );
}
