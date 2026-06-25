export type AnalyticsData = {
  headcount: { total: number; active: number; onLeave: number; newJoiners: number };
  departmentHeadcount: { department: string; count: number }[];
  attendanceRate: number;
  attendanceTrend: { date: string; present: number; absent: number; late: number }[];
  leaveUtilization: { type: string; used: number; total: number }[];
  expenseSummary: { totalClaimed: number; approved: number; pending: number; currency: string };
  openRecruitment: number;
  trainingCompletion: number;
  goalsOnTrack: number;
  monthlyAttendance: { month: string; present: number; absent: number; late: number; totalHours: number }[];
};

export const analyticsData: AnalyticsData = {
  headcount: { total: 124, active: 115, onLeave: 6, newJoiners: 3 },
  departmentHeadcount: [
    { department: "Engineering", count: 45 },
    { department: "Product", count: 12 },
    { department: "Design", count: 8 },
    { department: "Sales", count: 18 },
    { department: "Marketing", count: 10 },
    { department: "HR", count: 6 },
    { department: "Finance", count: 9 },
    { department: "Operations", count: 16 },
  ],
  attendanceRate: 94.2,
  attendanceTrend: [
    { date: "Mon", present: 108, absent: 5, late: 7 },
    { date: "Tue", present: 112, absent: 3, late: 5 },
    { date: "Wed", present: 110, absent: 4, late: 6 },
    { date: "Thu", present: 106, absent: 8, late: 6 },
    { date: "Fri", present: 98, absent: 12, late: 10 },
  ],
  leaveUtilization: [
    { type: "Casual", used: 156, total: 480 },
    { type: "Sick", used: 78, total: 400 },
    { type: "Personal", used: 42, total: 240 },
    { type: "Comp-off", used: 18, total: 120 },
  ],
  expenseSummary: { totalClaimed: 850000, approved: 620000, pending: 145000, currency: "INR" },
  openRecruitment: 5,
  trainingCompletion: 72,
  goalsOnTrack: 78,
  monthlyAttendance: [
    { month: "Sep", present: 21, absent: 1, late: 0, totalHours: 168 },
    { month: "Oct", present: 20, absent: 2, late: 1, totalHours: 162 },
    { month: "Nov", present: 19, absent: 2, late: 1, totalHours: 155 },
    { month: "Dec", present: 17, absent: 3, late: 2, totalHours: 140 },
    { month: "Jan", present: 20, absent: 1, late: 1, totalHours: 164 },
    { month: "Feb", present: 6, absent: 0, late: 1, totalHours: 48 },
  ],
};
