import { createSlice, PayloadAction, createAsyncThunk } from "@reduxjs/toolkit";
import { fetchWithAuth } from "../lib/auth/authService";
import { attendanceRecords as initialAttendance, type AttendanceRecord } from "../data/attendance";
import { leaveBalances as initialLeaveBalances, leaveRequests as initialLeaveRequests, type LeaveBalance, type LeaveRequest } from "../data/leave";
import { documents as initialDocuments, type Document } from "../data/documents";
import { expenses as initialExpenses, type Expense } from "../data/expenses";
import { contributions as initialContributions, leaderboard as initialLeaderboard, type Contribution, type LeaderboardEntry } from "../data/contributions";
import { trainingModules as initialTraining, type TrainingModule } from "../data/training";
import { candidates as initialCandidates, jobPostings as initialJobPostings, type Candidate, type JobPosting } from "../data/recruitment";
import { recognitions as initialRecognitions, type Recognition } from "../data/recognition";
import { announcements as initialAnnouncements, type Announcement } from "../data/announcements";
import { notifications as initialNotifications, type Notification } from "../data/notifications";
import { onboardingData as initialOnboarding, type OnboardingData } from "../data/onboarding";

export type HrmsState = {
  attendance: AttendanceRecord[];
  leaveBalances: LeaveBalance[];
  leaveRequests: LeaveRequest[];
  documents: Document[];
  expenses: Expense[];
  contributions: Contribution[];
  leaderboard: LeaderboardEntry[];
  training: TrainingModule[];
  candidates: Candidate[];
  jobPostings: JobPosting[];
  recognitions: Recognition[];
  announcements: Announcement[];
  notifications: Notification[];
  onboarding: OnboardingData;
  clockedIn: boolean;
  clockInTime: string | null;
  toasts: { id: string; message: string; type: "success" | "error" | "info" }[];
};

const initialState: HrmsState = {
  attendance: initialAttendance,
  leaveBalances: initialLeaveBalances,
  leaveRequests: initialLeaveRequests,
  documents: initialDocuments,
  expenses: initialExpenses,
  contributions: initialContributions,
  leaderboard: initialLeaderboard,
  training: initialTraining,
  candidates: initialCandidates,
  jobPostings: initialJobPostings,
  recognitions: initialRecognitions,
  announcements: initialAnnouncements,
  notifications: initialNotifications,
  onboarding: initialOnboarding,
  clockedIn: false,
  clockInTime: null,
  toasts: [],
};

export const clockInAsync = createAsyncThunk("hrms/clockInAsync", async (_, { getState, rejectWithValue }) => {
  try {
    const state = getState() as any;
    const userId = state.auth?.user?.id || "";
    const userName = state.auth?.user?.name || "";
    if (!userId) throw new Error("User not logged in");
    const response = await fetchWithAuth("/graphql", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        query: `mutation ClockIn($userId: String!, $userName: String!) { clockIn(request: { requestParam: { userId: $userId, userName: $userName } }) { success message data { attendanceId clockInTime } } }`,
        variables: { userId, userName }
      })
    });
    const result = await response.json();
    if (result.errors) throw new Error(result.errors[0].message);
    if (!result.data?.clockIn?.success) throw new Error(result.data?.clockIn?.message || "Clock in failed on server");
    return result.data.clockIn.data.clockInTime;
  } catch (error: any) {
    return rejectWithValue(error.message);
  }
});

export const clockOutAsync = createAsyncThunk("hrms/clockOutAsync", async (_, { getState, rejectWithValue }) => {
  try {
    const state = getState() as any;
    const userId = state.auth?.user?.id || "";
    if (!userId) throw new Error("User not logged in");
    const response = await fetchWithAuth("/graphql", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        query: `mutation ClockOut($userId: String!) { clockOut(request: { requestParam: { userId: $userId } }) { success message data { attendanceId clockOutTime workingHours } } }`,
        variables: { userId }
      })
    });
    const result = await response.json();
    if (result.errors) throw new Error(result.errors[0].message);
    if (!result.data?.clockOut?.success) throw new Error(result.data?.clockOut?.message || "Clock out failed on server");
    return result.data.clockOut.data;
  } catch (error: any) {
    return rejectWithValue(error.message);
  }
});

export const submitLeaveRequestAsync = createAsyncThunk("hrms/submitLeaveRequestAsync", async (payload: { startDate: string, endDate: string, leaveType: string, reason: string }, { getState, rejectWithValue }) => {
  try {
    const state = getState() as any;
    const userId = state.auth?.user?.id || "";
    const userName = state.auth?.user?.name || "Employee";
    if (!userId) throw new Error("User not logged in");

    const response = await fetchWithAuth("/graphql", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        query: `mutation ApplyLeave($userId: String!, $userName: String!, $startDate: DateTime!, $endDate: DateTime!, $leaveType: String!, $reason: String!) {
          applyLeave(request: { requestParam: { userId: $userId, userName: $userName, startDate: $startDate, endDate: $endDate, leaveType: $leaveType, reason: $reason } }) {
            success
            message
            data { requestId }
          }
        }`,
        variables: {
          userId,
          userName,
          startDate: new Date(payload.startDate).toISOString(),
          endDate: new Date(payload.endDate).toISOString(),
          leaveType: payload.leaveType,
          reason: payload.reason,
        }
      })
    });
    const result = await response.json();
    if (result.errors) throw new Error(result.errors[0].message);
    if (!result.data?.applyLeave?.success) throw new Error(result.data?.applyLeave?.message || "Leave submission failed");
    return { ...payload, id: result.data.applyLeave.data.requestId, status: "pending" };
  } catch (error: any) {
    return rejectWithValue(error.message);
  }
});

export const updateLeaveStatusAsync = createAsyncThunk("hrms/updateLeaveStatusAsync", async (payload: { requestId: string, status: string, comment?: string }, { rejectWithValue }) => {
  try {
    const response = await fetchWithAuth("/graphql", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        query: `mutation UpdateLeaveStatus($requestId: String!, $status: String!) {
          updateLeaveStatus(request: { requestParam: { requestId: $requestId, status: $status } }) {
            success
            message
            data { requestId }
          }
        }`,
        variables: { requestId: payload.requestId, status: payload.status }
      })
    });
    const result = await response.json();
    if (result.errors) throw new Error(result.errors[0].message);
    if (!result.data?.updateLeaveStatus?.success) throw new Error(result.data?.updateLeaveStatus?.message || "Failed to update leave status");
    return payload;
  } catch (error: any) {
    return rejectWithValue(error.message);
  }
});

export const processPayrollAsync = createAsyncThunk("hrms/processPayrollAsync", async (payload: { month: number, year: number }, { rejectWithValue }) => {
  try {
    const response = await fetchWithAuth(process.env.NEXT_PUBLIC_GRAPHQL_URL!, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        query: `mutation($month: Int!, $year: Int!) {
          processPayroll(request: { requestParam: { userId: "current", month: $month, year: $year } }) {
            success
            data { payrollId }
          }
        }`,
        variables: { month: payload.month, year: payload.year }
      })
    });
    const result = await response.json();
    if (!result.data?.processPayroll?.success) throw new Error("Failed to process payroll");
    return payload;
  } catch (error: any) {
    return rejectWithValue(error.message);
  }
});

const hrmsSlice = createSlice({
  name: "hrms",
  initialState,
  reducers: {
    // ── Toast ──
    addToast: (state, action: PayloadAction<{ message: string; type: "success" | "error" | "info" }>) => {
      state.toasts.push({ id: Date.now().toString(), ...action.payload });
    },
    removeToast: (state, action: PayloadAction<string>) => {
      state.toasts = state.toasts.filter((t) => t.id !== action.payload);
    },

    // ── Attendance ──
    clockIn: (state) => {
      state.clockedIn = true;
      state.clockInTime = new Date().toISOString();
      const today = new Date().toISOString().split("T")[0];
      const existing = state.attendance.find((a) => a.date === today);
      if (existing) {
        existing.clockIn = state.clockInTime;
        existing.status = "Present";
      } else {
        state.attendance.unshift({
          id: `att-${Date.now()}`,
          date: today,
          clockIn: state.clockInTime,
          clockOut: null,
          status: "Present",
          totalHours: 0,
          productiveHours: 0,
          breakHours: 0,
          overtimeHours: 0,
          hasException: false,
        });
      }
    },
    clockOut: (state) => {
      if (!state.clockInTime) return;
      state.clockedIn = false;
      const now = new Date().toISOString();
      const today = new Date().toISOString().split("T")[0];
      const record = state.attendance.find((a) => a.date === today);
      if (record) {
        record.clockOut = now;
        const diff = (new Date(now).getTime() - new Date(state.clockInTime).getTime()) / 3600000;
        record.totalHours = Math.round(diff * 100) / 100;
        record.productiveHours = Math.round((diff * 0.85) * 100) / 100;
        record.breakHours = Math.round((diff * 0.15) * 100) / 100;
        record.overtimeHours = diff > 8 ? Math.round((diff - 8) * 100) / 100 : 0;
      }
      state.clockInTime = null;
    },

    // Leave actions are now handled by extraReducers

    // ── Documents ──
    uploadDocument: (state, action: PayloadAction<{ name: string; category: string; type: string }>) => {
      state.documents.push({
        id: `doc-${Date.now()}`,
        name: action.payload.name,
        category: action.payload.category as Document["category"],
        type: action.payload.type,
        fileSize: "256 KB",
        uploadDate: new Date().toISOString().split("T")[0],
        status: "Uploaded",
      });
    },
    verifyDocument: (state, action: PayloadAction<string>) => {
      const doc = state.documents.find((d) => d.id === action.payload);
      if (doc) doc.status = "Verified";
    },
    rejectDocument: (state, action: PayloadAction<{ id: string; reason: string }>) => {
      const doc = state.documents.find((d) => d.id === action.payload.id);
      if (doc) {
        doc.status = "Rejected";
        doc.rejectionReason = action.payload.reason;
      }
    },

    // ── Expenses ──
    submitExpense: (state, action: PayloadAction<Omit<Expense, "id" | "status">>) => {
      state.expenses.unshift({
        ...action.payload,
        id: `exp-${Date.now()}`,
        status: "submitted",
      });
    },
    approveExpense: (state, action: PayloadAction<{ id: string; comment?: string }>) => {
      const expense = state.expenses.find((e) => e.id === action.payload.id);
      if (expense) expense.status = "approved";
    },
    rejectExpense: (state, action: PayloadAction<{ id: string; comment: string }>) => {
      const expense = state.expenses.find((e) => e.id === action.payload.id);
      if (expense) expense.status = "rejected";
    },

    // ── Contributions ──
    submitContribution: (state, action: PayloadAction<Omit<Contribution, "id" | "status" | "approvalStatus">>) => {
      state.contributions.unshift({
        ...action.payload,
        id: `cont-${Date.now()}`,
        status: "proposal-pending",
        approvalStatus: "pending",
      });
    },
    approveContribution: (state, action: PayloadAction<{ id: string; finalPoints: number; comment?: string }>) => {
      const contrib = state.contributions.find((c) => c.id === action.payload.id);
      if (contrib) {
        contrib.status = "completed";
        contrib.approvalStatus = "approved";
        contrib.points = action.payload.finalPoints;
        // Update leaderboard
        const entry = state.leaderboard.find((e) => e.employeeId === "emp-001");
        if (entry) {
          entry.totalPoints += action.payload.finalPoints;
        }
      }
    },

    // ── Training ──
    completeContentItem: (state, action: PayloadAction<{ moduleId: string; contentId: string }>) => {
      const mod = state.training.find((m) => m.id === action.payload.moduleId);
      if (!mod) return;
      const item = mod.contentItems.find((c) => c.id === action.payload.contentId);
      if (item) {
        item.completed = true;
        const totalItems = mod.contentItems.length;
        const completedItems = mod.contentItems.filter((c) => c.completed).length;
        mod.progress = Math.round((completedItems / totalItems) * 100);
        if (mod.progress === 100) {
          mod.status = "Completed";
          if (mod.certificateEligible) {
            mod.certificateEarned = true;
            mod.certificateDate = new Date().toISOString().split("T")[0];
          }
        } else {
          mod.status = "In Progress";
        }
      }
    },
    updateTrainingProgress: (state, action: PayloadAction<{ id: string; progress: number; status: TrainingModule["status"] }>) => {
      const mod = state.training.find((m) => m.id === action.payload.id);
      if (!mod) return;
      mod.progress = action.payload.progress;
      mod.status = action.payload.status;
      if (action.payload.progress === 100 && mod.certificateEligible) {
        mod.certificateEarned = true;
        mod.certificateDate = new Date().toISOString().split("T")[0];
      }
    },

    // ── Recruitment ──
    updateCandidateStatus: (state, action: PayloadAction<{ id: string; status: Candidate["status"] }>) => {
      const candidate = state.candidates.find((c) => c.id === action.payload.id);
      if (candidate) candidate.status = action.payload.status;
    },
    rateCandidate: (state, action: PayloadAction<{ id: string; rating: number; notes?: string }>) => {
      const candidate = state.candidates.find((c) => c.id === action.payload.id);
      if (candidate) {
        candidate.rating = action.payload.rating;
        if (action.payload.notes) candidate.notes = action.payload.notes;
      }
    },
    addJobPosting: (state, action: PayloadAction<Omit<JobPosting, "id" | "applicantCount" | "shortlistedCount" | "interviewingCount">>) => {
      state.jobPostings.unshift({
        ...action.payload,
        id: `job-${Date.now()}`,
        applicantCount: 0,
        shortlistedCount: 0,
        interviewingCount: 0,
      });
    },

    // ── Recognition ──
    sendRecognition: (state, action: PayloadAction<Omit<Recognition, "id" | "timestamp" | "likes" | "likedByMe" | "comments">>) => {
      state.recognitions.unshift({
        ...action.payload,
        id: `rec-${Date.now()}`,
        timestamp: new Date().toISOString(),
        likes: 0,
        likedByMe: false,
        comments: [],
      });
    },
    likeRecognition: (state, action: PayloadAction<string>) => {
      const rec = state.recognitions.find((r) => r.id === action.payload);
      if (rec) {
        if (rec.likedByMe) {
          rec.likes--;
          rec.likedByMe = false;
        } else {
          rec.likes++;
          rec.likedByMe = true;
        }
      }
    },
    addRecognitionComment: (state, action: PayloadAction<{ id: string; comment: string; author: string }>) => {
      const rec = state.recognitions.find((r) => r.id === action.payload.id);
      if (rec) {
        rec.comments.push({
          id: `cmt-${Date.now()}`,
          author: action.payload.author,
          text: action.payload.comment,
          timestamp: new Date().toISOString(),
        });
      }
    },

    // ── Announcements ──
    createAnnouncement: (state, action: PayloadAction<Omit<Announcement, "id" | "datePosted" | "views" | "likes" | "acknowledgments" | "comments" | "likedByMe" | "acknowledgedByMe">>) => {
      state.announcements.unshift({
        ...action.payload,
        id: `ann-${Date.now()}`,
        datePosted: new Date().toISOString().split("T")[0],
        views: 0,
        likes: 0,
        acknowledgments: 0,
        comments: [],
        likedByMe: false,
        acknowledgedByMe: false,
      });
    },
    likeAnnouncement: (state, action: PayloadAction<string>) => {
      const ann = state.announcements.find((a) => a.id === action.payload);
      if (ann) {
        if (ann.likedByMe) { ann.likes--; ann.likedByMe = false; }
        else { ann.likes++; ann.likedByMe = true; }
      }
    },
    acknowledgeAnnouncement: (state, action: PayloadAction<string>) => {
      const ann = state.announcements.find((a) => a.id === action.payload);
      if (ann && !ann.acknowledgedByMe) {
        ann.acknowledgments++;
        ann.acknowledgedByMe = true;
      }
    },

    // ── Notifications ──
    markNotificationRead: (state, action: PayloadAction<string>) => {
      const notif = state.notifications.find((n) => n.id === action.payload);
      if (notif) notif.read = true;
    },
    markAllNotificationsRead: (state) => {
      state.notifications.forEach((n) => (n.read = true));
    },

    // ── Onboarding ──
    completeOnboardingTask: (state, action: PayloadAction<string>) => {
      for (const phase of state.onboarding.phases) {
        const task = phase.tasks.find((t) => t.id === action.payload);
        if (task) {
          task.status = "completed";
          task.completionDate = new Date().toISOString().split("T")[0];
          break;
        }
      }
      // Recalculate progress
      const allTasks = state.onboarding.phases.flatMap((p) => p.tasks);
      const completed = allTasks.filter((t) => t.status === "completed").length;
      state.onboarding.overallProgress = Math.round((completed / allTasks.length) * 100);
    },
  },
  extraReducers: (builder) => {
    builder.addCase(clockInAsync.fulfilled, (state, action) => {
      state.clockedIn = true;
      state.clockInTime = action.payload; // from server
      const today = new Date().toISOString().split("T")[0];
      const existing = state.attendance.find((a) => a.date === today);
      if (existing) {
        existing.clockIn = state.clockInTime;
        existing.status = "Present";
      } else {
        state.attendance.unshift({
          id: `att-${Date.now()}`,
          date: today,
          clockIn: state.clockInTime,
          clockOut: null,
          status: "Present",
          totalHours: 0,
          productiveHours: 0,
          breakHours: 0,
          overtimeHours: 0,
          hasException: false,
        });
      }
    });
    builder.addCase(clockOutAsync.fulfilled, (state, action) => {
      state.clockedIn = false;
      const now = action.payload.clockOutTime;
      const today = new Date().toISOString().split("T")[0];
      const record = state.attendance.find((a) => a.date === today);
      if (record && state.clockInTime) {
        record.clockOut = now;
        const diff = (new Date(now).getTime() - new Date(state.clockInTime).getTime()) / 3600000;
        record.totalHours = Math.round(diff * 100) / 100;
        record.productiveHours = Math.round((diff * 0.85) * 100) / 100;
        record.breakHours = Math.round((diff * 0.15) * 100) / 100;
        record.overtimeHours = diff > 8 ? Math.round((diff - 8) * 100) / 100 : 0;
      }
      state.clockInTime = null;
    });
    builder.addCase(submitLeaveRequestAsync.fulfilled, (state, action) => {
      const request: LeaveRequest = {
        ...action.payload,
        leaveType: action.payload.leaveType as any,
        totalDays: (new Date(action.payload.endDate).getTime() - new Date(action.payload.startDate).getTime()) / (1000 * 3600 * 24) + 1,
        appliedOn: new Date().toISOString().split("T")[0],
        approvalFlow: [
          { level: 1, approverName: "System", approverRole: "Admin", status: "pending" },
        ],
      };
      state.leaveRequests.unshift(request);
    });
    builder.addCase(updateLeaveStatusAsync.fulfilled, (state, action) => {
      const request = state.leaveRequests.find((r) => r.id === action.payload.requestId);
      if (request) {
        request.status = action.payload.status.toLowerCase() as any;
        const pendingApproval = request.approvalFlow.find((a) => a.status === "pending");
        if (pendingApproval) {
          pendingApproval.status = request.status as any;
          pendingApproval.date = new Date().toISOString().split("T")[0];
          pendingApproval.comment = action.payload.comment;
        }
        if (request.status === "approved") {
          const balance = state.leaveBalances.find((b) => b.type === request.leaveType);
          if (balance) {
            balance.used += request.totalDays;
            balance.available = balance.total - balance.used - balance.pending;
          }
        }
      }
    });
  }
});

export const {
  addToast,
  removeToast,
  clockIn,
  clockOut,
  uploadDocument,
  verifyDocument,
  rejectDocument,
  submitExpense,
  approveExpense,
  rejectExpense,
  submitContribution,
  approveContribution,
  completeContentItem,
  updateTrainingProgress,
  updateCandidateStatus,
  rateCandidate,
  addJobPosting,
  sendRecognition,
  likeRecognition,
  addRecognitionComment,
  createAnnouncement,
  likeAnnouncement,
  acknowledgeAnnouncement,
  markNotificationRead,
  markAllNotificationsRead,
  completeOnboardingTask,
} = hrmsSlice.actions;

export const hrmsReducer = hrmsSlice.reducer;
