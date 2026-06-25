export type LeaveType = "Casual" | "Sick" | "Personal" | "Maternity" | "Paternity" | "LWP" | "Comp-off";

export type LeaveBalance = {
  type: LeaveType;
  total: number;
  used: number;
  pending: number;
  available: number;
  carriedForward: number;
  encashed: number;
};

export type ApprovalStep = {
  level: number;
  approverName: string;
  approverRole: string;
  status: "pending" | "approved" | "rejected";
  date?: string;
  comment?: string;
};

export type LeaveRequest = {
  id: string;
  employeeId?: string;
  employeeName?: string;
  leaveType: LeaveType;
  startDate: string;
  endDate: string;
  totalDays: number;
  reason: string;
  status: "pending" | "approved" | "rejected" | "cancelled";
  appliedOn: string;
  approvalFlow: ApprovalStep[];
};

export const leaveBalances: LeaveBalance[] = [
  { type: "Casual", total: 12, used: 4, pending: 1, available: 7, carriedForward: 2, encashed: 0 },
  { type: "Sick", total: 10, used: 2, pending: 0, available: 8, carriedForward: 0, encashed: 0 },
  { type: "Personal", total: 6, used: 1, pending: 0, available: 5, carriedForward: 0, encashed: 0 },
  { type: "Maternity", total: 180, used: 0, pending: 0, available: 180, carriedForward: 0, encashed: 0 },
  { type: "Paternity", total: 15, used: 0, pending: 0, available: 15, carriedForward: 0, encashed: 0 },
  { type: "LWP", total: 0, used: 0, pending: 0, available: 0, carriedForward: 0, encashed: 0 },
  { type: "Comp-off", total: 3, used: 1, pending: 0, available: 2, carriedForward: 0, encashed: 0 },
];

export const leaveRequests: LeaveRequest[] = [
  {
    id: "lr-001",
    employeeId: "emp-001",
    employeeName: "Sarah Johnson",
    leaveType: "Casual",
    startDate: "2024-02-10",
    endDate: "2024-02-10",
    totalDays: 1,
    reason: "Personal appointment in the afternoon.",
    status: "pending",
    appliedOn: "2024-02-05",
    approvalFlow: [
      { level: 1, approverName: "Michael Chen", approverRole: "Manager", status: "pending" },
      { level: 2, approverName: "Priya Sharma", approverRole: "HR", status: "pending" },
    ],
  },
  {
    id: "lr-002",
    employeeId: "emp-001",
    employeeName: "Sarah Johnson",
    leaveType: "Sick",
    startDate: "2024-01-18",
    endDate: "2024-01-19",
    totalDays: 2,
    reason: "Down with flu, need rest.",
    status: "approved",
    appliedOn: "2024-01-18",
    approvalFlow: [
      { level: 1, approverName: "Michael Chen", approverRole: "Manager", status: "approved", date: "2024-01-18", comment: "Get well soon!" },
      { level: 2, approverName: "Priya Sharma", approverRole: "HR", status: "approved", date: "2024-01-18" },
    ],
  },
  {
    id: "lr-003",
    employeeId: "emp-001",
    employeeName: "Sarah Johnson",
    leaveType: "Casual",
    startDate: "2023-12-25",
    endDate: "2023-12-29",
    totalDays: 3,
    reason: "Holiday travel with family.",
    status: "approved",
    appliedOn: "2023-12-10",
    approvalFlow: [
      { level: 1, approverName: "Michael Chen", approverRole: "Manager", status: "approved", date: "2023-12-10" },
      { level: 2, approverName: "Priya Sharma", approverRole: "HR", status: "approved", date: "2023-12-11" },
    ],
  },
  {
    id: "lr-004",
    employeeId: "emp-002",
    employeeName: "Ravi Patel",
    leaveType: "Personal",
    startDate: "2024-02-15",
    endDate: "2024-02-16",
    totalDays: 2,
    reason: "Family function in hometown.",
    status: "pending",
    appliedOn: "2024-02-08",
    approvalFlow: [
      { level: 1, approverName: "Michael Chen", approverRole: "Manager", status: "pending" },
      { level: 2, approverName: "Priya Sharma", approverRole: "HR", status: "pending" },
    ],
  },
  {
    id: "lr-005",
    employeeId: "emp-003",
    employeeName: "Emily Watson",
    leaveType: "Sick",
    startDate: "2024-02-12",
    endDate: "2024-02-12",
    totalDays: 1,
    reason: "Doctor's appointment for regular checkup.",
    status: "pending",
    appliedOn: "2024-02-09",
    approvalFlow: [
      { level: 1, approverName: "Michael Chen", approverRole: "Manager", status: "pending" },
      { level: 2, approverName: "Priya Sharma", approverRole: "HR", status: "pending" },
    ],
  },
  {
    id: "lr-006",
    employeeId: "emp-004",
    employeeName: "Arjun Mehta",
    leaveType: "Casual",
    startDate: "2024-01-08",
    endDate: "2024-01-08",
    totalDays: 1,
    reason: "Moving to new apartment.",
    status: "rejected",
    appliedOn: "2024-01-03",
    approvalFlow: [
      { level: 1, approverName: "Michael Chen", approverRole: "Manager", status: "rejected", date: "2024-01-04", comment: "Critical deployment week, please reschedule." },
    ],
  },
];
