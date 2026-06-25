export type AttendanceRecord = {
  id: string;
  date: string;
  clockIn: string | null;
  clockOut: string | null;
  status: "Present" | "Absent" | "Late" | "Half-day" | "On Leave";
  totalHours: number;
  productiveHours: number;
  breakHours: number;
  overtimeHours: number;
  hasException: boolean;
};

export type ShiftSchedule = {
  day: string;
  shiftName: string;
  startTime: string;
  endTime: string;
};

export type TeamAttendance = {
  employeeId: string;
  employeeName: string;
  status: "Present" | "Absent" | "Late" | "On Leave" | "Remote";
  clockIn: string | null;
  hasException: boolean;
};

function generateAttendanceRecords(): AttendanceRecord[] {
  const records: AttendanceRecord[] = [];
  const statuses: AttendanceRecord["status"][] = ["Present", "Present", "Present", "Present", "Late", "Half-day", "On Leave", "Present", "Present", "Absent"];

  for (let i = 0; i < 30; i++) {
    const date = new Date();
    date.setDate(date.getDate() - i);
    if (date.getDay() === 0 || date.getDay() === 6) continue; // Skip weekends

    const status = i === 0 ? "Present" : statuses[Math.floor(Math.random() * statuses.length)];
    const clockInHour = status === "Late" ? 10 : 9;
    const clockInMinute = Math.floor(Math.random() * 30);
    const clockOutHour = status === "Half-day" ? 13 : 18;
    const clockOutMinute = Math.floor(Math.random() * 30);
    const totalHours = status === "Absent" || status === "On Leave" ? 0 :
      status === "Half-day" ? 4 : clockOutHour - clockInHour + (clockOutMinute - clockInMinute) / 60;

    records.push({
      id: `att-${i}`,
      date: date.toISOString().split("T")[0],
      clockIn: status === "Absent" || status === "On Leave" ? null :
        `${date.toISOString().split("T")[0]}T${String(clockInHour).padStart(2, "0")}:${String(clockInMinute).padStart(2, "0")}:00`,
      clockOut: status === "Absent" || status === "On Leave" || i === 0 ? null :
        `${date.toISOString().split("T")[0]}T${String(clockOutHour).padStart(2, "0")}:${String(clockOutMinute).padStart(2, "0")}:00`,
      status,
      totalHours: i === 0 ? 0 : Math.round(totalHours * 100) / 100,
      productiveHours: i === 0 ? 0 : Math.round(totalHours * 0.85 * 100) / 100,
      breakHours: i === 0 ? 0 : Math.round(totalHours * 0.15 * 100) / 100,
      overtimeHours: totalHours > 8 ? Math.round((totalHours - 8) * 100) / 100 : 0,
      hasException: status === "Late" || status === "Half-day",
    });
  }
  return records;
}

export const attendanceRecords: AttendanceRecord[] = generateAttendanceRecords();

export const shiftSchedule: ShiftSchedule[] = [
  { day: "Monday", shiftName: "General Shift", startTime: "09:00", endTime: "18:00" },
  { day: "Tuesday", shiftName: "General Shift", startTime: "09:00", endTime: "18:00" },
  { day: "Wednesday", shiftName: "General Shift", startTime: "09:00", endTime: "18:00" },
  { day: "Thursday", shiftName: "General Shift", startTime: "09:00", endTime: "18:00" },
  { day: "Friday", shiftName: "Flex Friday", startTime: "09:00", endTime: "16:00" },
  { day: "Saturday", shiftName: "Off", startTime: "-", endTime: "-" },
  { day: "Sunday", shiftName: "Off", startTime: "-", endTime: "-" },
];

export const teamAttendance: TeamAttendance[] = [
  { employeeId: "emp-001", employeeName: "Sarah Johnson", status: "Present", clockIn: "09:02 AM", hasException: false },
  { employeeId: "emp-002", employeeName: "Ravi Patel", status: "Remote", clockIn: "09:15 AM", hasException: false },
  { employeeId: "emp-003", employeeName: "Emily Watson", status: "Present", clockIn: "09:08 AM", hasException: false },
  { employeeId: "emp-004", employeeName: "Arjun Mehta", status: "Late", clockIn: "10:22 AM", hasException: true },
  { employeeId: "emp-005", employeeName: "Lisa Zhang", status: "On Leave", clockIn: null, hasException: false },
  { employeeId: "emp-007", employeeName: "Ananya Gupta", status: "Present", clockIn: "08:55 AM", hasException: false },
  { employeeId: "new-001", employeeName: "Alex Rivera", status: "Present", clockIn: "09:00 AM", hasException: false },
];
