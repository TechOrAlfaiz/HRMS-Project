"use client";
import { useSelector, useDispatch } from "react-redux";
import { RootState } from "../../../store";
import { clockIn, clockOut, addToast } from "../../../store/hrmsSlice";
import { getGreeting, formatDate, formatCurrency } from "../../../lib/utils";
import { Clock, CalendarDays, Target, Trophy, GraduationCap, Receipt, ArrowRight, TrendingUp, Users, FileCheck, Megaphone, Activity, CheckCircle2, AlertTriangle, BarChart3 } from "lucide-react";
import Link from "next/link";

export default function DashboardPage() {
  const dispatch = useDispatch();
  const user = useSelector((s: RootState) => s.auth.user);
  const { attendance, leaveBalances, leaveRequests, clockedIn, clockInTime, training, recognitions, expenses, notifications: notifs, announcements, contributions } = useSelector((s: RootState) => s.hrms);
  const { goals } = require("../../../data/performance");
  const { analyticsData } = require("../../../data/analytics");
  const { teamAttendance } = require("../../../data/attendance");
  const { employees } = require("../../../data/employees");
  const role = user?.role ?? "employee";
  const greeting = getGreeting();

  const pendingLeaves = leaveRequests.filter((r: any) => r.status === "pending" && r.employeeId !== user?.id).length;
  const pendingExpenses = expenses.filter((e: any) => (e.status === "pending-approval" || e.status === "submitted") && e.employeeId !== user?.id).length;
  const atRiskGoals = goals.filter((g: any) => g.status === "At Risk").length;
  const upcomingTrainings = training.filter((t: any) => t.mandatory && t.status !== "Completed");
  const totalLeaveAvailable = leaveBalances.reduce((a: number, b: any) => a + b.available, 0);
  const unreadNotifs = notifs.filter((n: any) => !n.read).length;
  const recentRecognitions = recognitions.filter((r: any) => r.recipientName === user?.name).slice(0, 2);

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Welcome Banner */}
      <div className="card p-6 animate-fade-up" style={{ background: "linear-gradient(135deg, var(--primary-50) 0%, var(--accent-50) 100%)", border: "1px solid var(--primary-200)" }}>
        <h1 style={{ fontSize: "1.5rem", fontWeight: 800, color: "var(--text-primary)", letterSpacing: "-0.02em" }}>
          {greeting}, {user?.name?.split(" ")[0]} 👋
        </h1>
        <p style={{ color: "var(--text-secondary)", fontSize: "0.875rem", marginTop: 4 }}>
          {role === "employee" ? "Here's your day at a glance." :
           role === "manager" ? "Here's your team overview." :
           role === "hr" ? "Here's the organization pulse." :
           "Full system overview."}
        </p>
      </div>

      {/* ── EMPLOYEE VIEW ── */}
      {role === "employee" && (
        <>
          {/* Quick Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 animate-fade-up-1">
            <div className="card p-4">
              <div className="flex items-center gap-2 mb-2"><Clock size={16} style={{ color: "var(--primary)" }} /><span className="section-label" style={{ margin: 0 }}>Status</span></div>
              <p className="stat-number teal" style={{ fontSize: "1.1rem" }}>{clockedIn ? "Clocked In" : "Not In"}</p>
            </div>
            <div className="card p-4">
              <div className="flex items-center gap-2 mb-2"><CalendarDays size={16} style={{ color: "var(--accent)" }} /><span className="section-label" style={{ margin: 0 }}>Leave</span></div>
              <p className="stat-number orange" style={{ fontSize: "1.1rem" }}>{totalLeaveAvailable} days</p>
            </div>
            <div className="card p-4">
              <div className="flex items-center gap-2 mb-2"><Target size={16} style={{ color: "var(--danger)" }} /><span className="section-label" style={{ margin: 0 }}>At Risk</span></div>
              <p className="stat-number" style={{ fontSize: "1.1rem", color: atRiskGoals > 0 ? "var(--danger)" : "var(--success)" }}>{atRiskGoals} goals</p>
            </div>
            <div className="card p-4">
              <div className="flex items-center gap-2 mb-2"><GraduationCap size={16} style={{ color: "var(--info)" }} /><span className="section-label" style={{ margin: 0 }}>Training</span></div>
              <p className="stat-number" style={{ fontSize: "1.1rem", color: "var(--info)" }}>{upcomingTrainings.length} due</p>
            </div>
          </div>

          {/* Attendance Quick Action */}
          <div className="card p-5 animate-fade-up-2">
            <div className="flex items-center justify-between">
              <div>
                <p style={{ fontWeight: 700, color: "var(--text-primary)" }}>Today's Attendance</p>
                <p style={{ fontSize: "0.8rem", color: "var(--text-muted)", marginTop: 2 }}>
                  {clockedIn ? `Clocked in at ${new Date(clockInTime!).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}` : "You haven't clocked in yet"}
                </p>
              </div>
              <button
                className={clockedIn ? "btn-danger" : "btn-primary"}
                onClick={() => {
                  if (clockedIn) { dispatch(clockOut()); dispatch(addToast({ message: "Clocked out successfully!", type: "success" })); }
                  else { dispatch(clockIn()); dispatch(addToast({ message: "Clocked in successfully!", type: "success" })); }
                }}
              >
                {clockedIn ? "Clock Out" : "Clock In"}
              </button>
            </div>
          </div>

          {/* Recent Recognitions */}
          {recentRecognitions.length > 0 && (
            <div className="card p-5 animate-fade-up-3">
              <div className="flex items-center justify-between mb-3">
                <p style={{ fontWeight: 700, color: "var(--text-primary)" }}>🏆 Recent Recognitions</p>
                <Link href="/recognition" style={{ fontSize: "0.8rem", color: "var(--primary)", fontWeight: 600, textDecoration: "none" }}>View all →</Link>
              </div>
              {recentRecognitions.map((r: any) => (
                <div key={r.id} className="flex items-start gap-3 p-3 rounded-lg mb-2" style={{ background: "var(--bg-muted)" }}>
                  <Trophy size={16} style={{ color: "var(--accent)", marginTop: 2 }} />
                  <div>
                    <p style={{ fontSize: "0.8rem", fontWeight: 600, color: "var(--text-primary)" }}>{r.senderName}</p>
                    <p style={{ fontSize: "0.75rem", color: "var(--text-muted)", marginTop: 1 }}>{r.message.slice(0, 80)}...</p>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Quick Links */}
          <div className="grid grid-cols-2 gap-3 animate-fade-up-4">
            {[
              { label: "Leave Requests", href: "/leave", icon: <CalendarDays size={18} />, color: "var(--primary)" },
              { label: "My Expenses", href: "/expenses", icon: <Receipt size={18} />, color: "var(--accent)" },
              { label: "Payslips", href: "/payroll", icon: <Receipt size={18} />, color: "var(--success)" },
              { label: "My Goals", href: "/performance", icon: <Target size={18} />, color: "var(--info)" },
            ].map((link) => (
              <Link key={link.href} href={link.href} className="card card-interactive p-4 flex items-center gap-3" style={{ textDecoration: "none" }}>
                <div className="w-9 h-9 rounded-lg flex items-center justify-center" style={{ background: `${link.color}15`, color: link.color }}>{link.icon}</div>
                <span style={{ fontWeight: 600, fontSize: "0.85rem", color: "var(--text-primary)" }}>{link.label}</span>
              </Link>
            ))}
          </div>
        </>
      )}

      {/* ── MANAGER VIEW ── */}
      {role === "manager" && (
        <>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 animate-fade-up-1">
            <div className="card p-4"><div className="flex items-center gap-2 mb-2"><Users size={16} style={{ color: "var(--primary)" }} /><span className="section-label" style={{ margin: 0 }}>Team</span></div><p className="stat-number teal" style={{ fontSize: "1.1rem" }}>{teamAttendance.length}</p></div>
            <div className="card p-4"><div className="flex items-center gap-2 mb-2"><CalendarDays size={16} style={{ color: "var(--accent)" }} /><span className="section-label" style={{ margin: 0 }}>Leave Pending</span></div><p className="stat-number orange" style={{ fontSize: "1.1rem" }}>{pendingLeaves}</p></div>
            <div className="card p-4"><div className="flex items-center gap-2 mb-2"><Receipt size={16} style={{ color: "var(--warning)" }} /><span className="section-label" style={{ margin: 0 }}>Expense Pending</span></div><p className="stat-number" style={{ fontSize: "1.1rem", color: "var(--warning)" }}>{pendingExpenses}</p></div>
            <div className="card p-4"><div className="flex items-center gap-2 mb-2"><AlertTriangle size={16} style={{ color: "var(--danger)" }} /><span className="section-label" style={{ margin: 0 }}>At Risk Goals</span></div><p className="stat-number" style={{ fontSize: "1.1rem", color: "var(--danger)" }}>{atRiskGoals}</p></div>
          </div>

          <div className="card p-5 animate-fade-up-2">
            <p style={{ fontWeight: 700, color: "var(--text-primary)", marginBottom: 12 }}>Team Attendance Today</p>
            <div className="space-y-2">
              {teamAttendance.slice(0, 5).map((m: any) => (
                <div key={m.employeeId} className="flex items-center justify-between py-2" style={{ borderBottom: "1px solid var(--border-light)" }}>
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full" style={{ background: m.status === "Present" || m.status === "Remote" ? "var(--success)" : m.status === "Late" ? "var(--warning)" : "var(--text-muted)" }} />
                    <span style={{ fontSize: "0.85rem", fontWeight: 500 }}>{m.employeeName}</span>
                  </div>
                  <span className={`badge ${m.status === "Present" ? "badge-green" : m.status === "Remote" ? "badge-blue" : m.status === "Late" ? "badge-yellow" : m.status === "On Leave" ? "badge-slate" : "badge-red"}`}>{m.status}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 animate-fade-up-3">
            <Link href="/leave" className="card card-interactive p-4 flex items-center gap-3" style={{ textDecoration: "none" }}>
              <div className="w-9 h-9 rounded-lg flex items-center justify-center" style={{ background: "var(--primary-50)", color: "var(--primary)" }}><CalendarDays size={18} /></div>
              <span style={{ fontWeight: 600, fontSize: "0.85rem", color: "var(--text-primary)" }}>Approve Leaves</span>
            </Link>
            <Link href="/expenses" className="card card-interactive p-4 flex items-center gap-3" style={{ textDecoration: "none" }}>
              <div className="w-9 h-9 rounded-lg flex items-center justify-center" style={{ background: "var(--accent-50)", color: "var(--accent)" }}><Receipt size={18} /></div>
              <span style={{ fontWeight: 600, fontSize: "0.85rem", color: "var(--text-primary)" }}>Approve Expenses</span>
            </Link>
          </div>
        </>
      )}

      {/* ── HR VIEW ── */}
      {role === "hr" && (
        <>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 animate-fade-up-1">
            <div className="card p-4"><div className="flex items-center gap-2 mb-2"><Users size={16} style={{ color: "var(--primary)" }} /><span className="section-label" style={{ margin: 0 }}>Headcount</span></div><p className="stat-number teal" style={{ fontSize: "1.1rem" }}>{analyticsData.headcount.total}</p></div>
            <div className="card p-4"><div className="flex items-center gap-2 mb-2"><Activity size={16} style={{ color: "var(--success)" }} /><span className="section-label" style={{ margin: 0 }}>Active</span></div><p className="stat-number" style={{ fontSize: "1.1rem", color: "var(--success)" }}>{analyticsData.headcount.active}</p></div>
            <div className="card p-4"><div className="flex items-center gap-2 mb-2"><FileCheck size={16} style={{ color: "var(--accent)" }} /><span className="section-label" style={{ margin: 0 }}>Open Positions</span></div><p className="stat-number orange" style={{ fontSize: "1.1rem" }}>{analyticsData.openRecruitment}</p></div>
            <div className="card p-4"><div className="flex items-center gap-2 mb-2"><GraduationCap size={16} style={{ color: "var(--info)" }} /><span className="section-label" style={{ margin: 0 }}>Training</span></div><p className="stat-number" style={{ fontSize: "1.1rem", color: "var(--info)" }}>{analyticsData.trainingCompletion}%</p></div>
          </div>

          <div className="card p-5 animate-fade-up-2">
            <div className="flex items-center justify-between mb-3">
              <p style={{ fontWeight: 700 }}>Recent Announcements</p>
              <Link href="/announcements" style={{ fontSize: "0.8rem", color: "var(--primary)", fontWeight: 600, textDecoration: "none" }}>View all →</Link>
            </div>
            {announcements.slice(0, 3).map((a: any) => (
              <div key={a.id} className="flex items-center gap-3 py-2" style={{ borderBottom: "1px solid var(--border-light)" }}>
                <Megaphone size={14} style={{ color: "var(--accent)" }} />
                <span style={{ fontSize: "0.85rem", fontWeight: 500, flex: 1 }}>{a.title}</span>
                <span className={`badge ${a.priority === "High" ? "badge-red" : a.priority === "Medium" ? "badge-yellow" : "badge-slate"}`}>{a.priority}</span>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-2 gap-3 animate-fade-up-3">
            <Link href="/recruitment" className="card card-interactive p-4 flex items-center gap-3" style={{ textDecoration: "none" }}>
              <div className="w-9 h-9 rounded-lg flex items-center justify-center" style={{ background: "var(--primary-50)", color: "var(--primary)" }}><Users size={18} /></div>
              <span style={{ fontWeight: 600, fontSize: "0.85rem", color: "var(--text-primary)" }}>Recruitment</span>
            </Link>
            <Link href="/analytics" className="card card-interactive p-4 flex items-center gap-3" style={{ textDecoration: "none" }}>
              <div className="w-9 h-9 rounded-lg flex items-center justify-center" style={{ background: "var(--accent-50)", color: "var(--accent)" }}><TrendingUp size={18} /></div>
              <span style={{ fontWeight: 600, fontSize: "0.85rem", color: "var(--text-primary)" }}>Analytics</span>
            </Link>
          </div>
        </>
      )}

      {/* ── ADMIN VIEW ── */}
      {role === "admin" && (
        <>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 animate-fade-up-1">
            <div className="card p-4"><div className="flex items-center gap-2 mb-2"><Users size={16} style={{ color: "var(--primary)" }} /><span className="section-label" style={{ margin: 0 }}>Total Users</span></div><p className="stat-number teal" style={{ fontSize: "1.1rem" }}>{analyticsData.headcount.total}</p></div>
            <div className="card p-4"><div className="flex items-center gap-2 mb-2"><Activity size={16} style={{ color: "var(--success)" }} /><span className="section-label" style={{ margin: 0 }}>Uptime</span></div><p className="stat-number" style={{ fontSize: "1.1rem", color: "var(--success)" }}>99.9%</p></div>
            <div className="card p-4"><div className="flex items-center gap-2 mb-2"><CheckCircle2 size={16} style={{ color: "var(--accent)" }} /><span className="section-label" style={{ margin: 0 }}>Attendance</span></div><p className="stat-number orange" style={{ fontSize: "1.1rem" }}>{analyticsData.attendanceRate}%</p></div>
            <div className="card p-4"><div className="flex items-center gap-2 mb-2"><Target size={16} style={{ color: "var(--info)" }} /><span className="section-label" style={{ margin: 0 }}>Goals On-Track</span></div><p className="stat-number" style={{ fontSize: "1.1rem", color: "var(--info)" }}>{analyticsData.goalsOnTrack}%</p></div>
          </div>

          <div className="card p-5 animate-fade-up-2">
            <p style={{ fontWeight: 700, marginBottom: 12 }}>System Health</p>
            <div className="space-y-3">
              {[
                { label: "API Gateway", status: "Operational", color: "var(--success)" },
                { label: "Database Cluster", status: "Operational", color: "var(--success)" },
                { label: "Auth Service", status: "Operational", color: "var(--success)" },
                { label: "Email Service", status: "Degraded", color: "var(--warning)" },
                { label: "File Storage", status: "Operational", color: "var(--success)" },
              ].map((s) => (
                <div key={s.label} className="flex items-center justify-between py-1">
                  <span style={{ fontSize: "0.85rem" }}>{s.label}</span>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full" style={{ background: s.color }} />
                    <span style={{ fontSize: "0.75rem", color: s.color, fontWeight: 600 }}>{s.status}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 animate-fade-up-3">
            <Link href="/analytics" className="card card-interactive p-4 flex items-center gap-3" style={{ textDecoration: "none" }}>
              <div className="w-9 h-9 rounded-lg flex items-center justify-center" style={{ background: "var(--primary-50)", color: "var(--primary)" }}><BarChart3 size={18} /></div>
              <span style={{ fontWeight: 600, fontSize: "0.85rem", color: "var(--text-primary)" }}>Full Analytics</span>
            </Link>
            <Link href="/team" className="card card-interactive p-4 flex items-center gap-3" style={{ textDecoration: "none" }}>
              <div className="w-9 h-9 rounded-lg flex items-center justify-center" style={{ background: "var(--accent-50)", color: "var(--accent)" }}><Users size={18} /></div>
              <span style={{ fontWeight: 600, fontSize: "0.85rem", color: "var(--text-primary)" }}>Manage Team</span>
            </Link>
          </div>
        </>
      )}
    </div>
  );
}