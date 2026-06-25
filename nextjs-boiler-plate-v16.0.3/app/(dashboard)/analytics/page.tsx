"use client";
import { useState } from "react";
import { useSelector } from "react-redux";
import { RootState } from "../../../store";
import { analyticsData } from "../../../data/analytics";
import { Users, TrendingUp, Clock, Target, Activity, BarChart3, PieChart, ArrowUpRight, ArrowDownRight, UserPlus, Briefcase, DollarSign, GraduationCap } from "lucide-react";

function BarChart({ data, max, color = "var(--primary)" }: { data: { label: string; value: number }[]; max: number; color?: string }) {
  return (
    <div style={{ display: "flex", alignItems: "flex-end", gap: 8, height: 140 }}>
      {data.map(d => (
        <div key={d.label} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
          <span style={{ fontSize: "0.7rem", fontWeight: 700, color: "var(--text-primary)" }}>{d.value}</span>
          <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "flex-end" }}>
            <div style={{ width: "100%", height: `${(d.value / max) * 100}%`, background: color, borderRadius: "6px 6px 0 0", minHeight: 4, transition: "height 0.5s" }} />
          </div>
          <span style={{ fontSize: "0.68rem", color: "var(--text-muted)", whiteSpace: "nowrap" }}>{d.label}</span>
        </div>
      ))}
    </div>
  );
}

function DonutChart({ value, total, color = "var(--primary)", size = 80 }: { value: number; total: number; color?: string; size?: number }) {
  const pct = total > 0 ? value / total : 0;
  const r = (size - 10) / 2;
  const circ = 2 * Math.PI * r;
  const dash = pct * circ;
  return (
    <svg width={size} height={size} style={{ transform: "rotate(-90deg)" }}>
      <circle cx={size/2} cy={size/2} r={r} fill="none" stroke="var(--bg-muted)" strokeWidth={8} />
      <circle cx={size/2} cy={size/2} r={r} fill="none" stroke={color} strokeWidth={8} strokeDasharray={`${dash} ${circ - dash}`} strokeLinecap="round" style={{ transition: "stroke-dasharray 0.6s" }} />
    </svg>
  );
}

function StatCard({ label, value, sub, trend, color = "var(--primary)", icon }: { label: string; value: string | number; sub?: string; trend?: number; color?: string; icon: React.ReactNode }) {
  return (
    <div className="card p-5">
      <div className="flex items-center justify-between mb-3">
        <div style={{ width: 40, height: 40, borderRadius: 10, background: `${color}15`, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <span style={{ color }}>{icon}</span>
        </div>
        {trend !== undefined && (
          <div className="flex items-center gap-1" style={{ color: trend >= 0 ? "var(--success)" : "var(--danger)", fontSize: "0.78rem", fontWeight: 700 }}>
            {trend >= 0 ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
            {Math.abs(trend)}%
          </div>
        )}
      </div>
      <p style={{ fontSize: "1.6rem", fontWeight: 800, color: "var(--text-primary)", letterSpacing: "-0.03em", lineHeight: 1 }}>{value}</p>
      <p style={{ fontSize: "0.8rem", fontWeight: 600, color: "var(--text-secondary)", marginTop: 4 }}>{label}</p>
      {sub && <p style={{ fontSize: "0.72rem", color: "var(--text-muted)", marginTop: 2 }}>{sub}</p>}
    </div>
  );
}

export default function AnalyticsPage() {
  const user = useSelector((s: RootState) => s.auth.user);
  const [period, setPeriod] = useState("This Week");
  const role = user?.role ?? "employee";

  const { headcount, departmentHeadcount, attendanceRate, attendanceTrend, leaveUtilization, expenseSummary, openRecruitment, trainingCompletion, goalsOnTrack, monthlyAttendance } = analyticsData;

  const attMax = Math.max(...attendanceTrend.map(t => t.present + t.absent + t.late));
  const deptMax = Math.max(...departmentHeadcount.map(d => d.count));
  const moMax = Math.max(...monthlyAttendance.map(m => m.present));

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 animate-fade-up">
        <div>
          <h1 style={{ fontSize: "1.5rem", fontWeight: 800, color: "var(--text-primary)", letterSpacing: "-0.02em" }}>Analytics & Insights</h1>
          <p style={{ color: "var(--text-muted)", fontSize: "0.85rem", marginTop: 2 }}>Organization-wide performance metrics</p>
        </div>
        <select className="form-select" style={{ width: 160 }} value={period} onChange={e => setPeriod(e.target.value)}>
          {["This Week","This Month","This Quarter","This Year"].map(p => <option key={p}>{p}</option>)}
        </select>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 animate-fade-up-1">
        <StatCard label="Total Headcount" value={headcount.total} sub={`${headcount.active} active · ${headcount.onLeave} on leave`} trend={2} color="var(--primary)" icon={<Users size={18} />} />
        <StatCard label="Attendance Rate" value={`${attendanceRate}%`} sub="This week average" trend={1.2} color="var(--success)" icon={<Activity size={18} />} />
        <StatCard label="Training Completion" value={`${trainingCompletion}%`} sub="Across all modules" trend={5} color="var(--info)" icon={<GraduationCap size={18} />} />
        <StatCard label="Goals On Track" value={`${goalsOnTrack}%`} sub="Active Q1 goals" trend={-2} color="var(--warning)" icon={<Target size={18} />} />
      </div>

      {/* Row 2: Attendance Trend + Department Headcount */}
      <div className="grid md:grid-cols-2 gap-4 animate-fade-up-2">
        {/* Weekly Attendance */}
        <div className="card p-5">
          <div className="flex items-center justify-between mb-4">
            <p style={{ fontWeight: 700, color: "var(--text-primary)" }}>Weekly Attendance</p>
            <div className="flex items-center gap-3 text-xs">
              <span className="flex items-center gap-1"><span style={{ width: 8, height: 8, borderRadius: 2, background: "var(--primary)", display: "inline-block" }} />Present</span>
              <span className="flex items-center gap-1"><span style={{ width: 8, height: 8, borderRadius: 2, background: "var(--danger)", display: "inline-block" }} />Absent</span>
              <span className="flex items-center gap-1"><span style={{ width: 8, height: 8, borderRadius: 2, background: "var(--warning)", display: "inline-block" }} />Late</span>
            </div>
          </div>
          <div style={{ display: "flex", alignItems: "flex-end", gap: 10, height: 140 }}>
            {attendanceTrend.map(d => {
              const total = d.present + d.absent + d.late;
              const h = 120;
              return (
                <div key={d.date} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
                  <div style={{ width: "100%", display: "flex", flexDirection: "column", justifyContent: "flex-end", height: h, gap: 2 }}>
                    <div style={{ height: `${(d.late/total)*h}px`, background: "var(--warning)", borderRadius: 3, minHeight: 2 }} />
                    <div style={{ height: `${(d.absent/total)*h}px`, background: "var(--danger)", borderRadius: 3, minHeight: 2 }} />
                    <div style={{ height: `${(d.present/total)*h}px`, background: "var(--primary)", borderRadius: "4px 4px 0 0", minHeight: 4 }} />
                  </div>
                  <span style={{ fontSize: "0.72rem", color: "var(--text-muted)" }}>{d.date}</span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Department Headcount */}
        <div className="card p-5">
          <p style={{ fontWeight: 700, color: "var(--text-primary)", marginBottom: 16 }}>Department Headcount</p>
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {departmentHeadcount.sort((a,b) => b.count - a.count).map((d, i) => (
              <div key={d.department} className="flex items-center gap-3">
                <span style={{ fontSize: "0.78rem", color: "var(--text-secondary)", width: 90, flexShrink: 0 }}>{d.department}</span>
                <div style={{ flex: 1, height: 8, background: "var(--bg-muted)", borderRadius: 99, overflow: "hidden" }}>
                  <div style={{ height: "100%", width: `${(d.count/deptMax)*100}%`, background: `hsl(${173 - i*15}, 70%, ${45+i*3}%)`, borderRadius: 99, transition: "width 0.5s" }} />
                </div>
                <span style={{ fontSize: "0.78rem", fontWeight: 700, color: "var(--text-primary)", width: 24, textAlign: "right", flexShrink: 0 }}>{d.count}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Row 3: Circular metrics + Leave + Monthly trend */}
      <div className="grid md:grid-cols-3 gap-4 animate-fade-up-3">
        {/* Circular KPIs */}
        <div className="card p-5">
          <p style={{ fontWeight: 700, color: "var(--text-primary)", marginBottom: 16 }}>Key Rates</p>
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            {[
              { label: "Attendance", value: attendanceRate, total: 100, color: "var(--success)" },
              { label: "Training Done", value: trainingCompletion, total: 100, color: "var(--primary)" },
              { label: "Goals On Track", value: goalsOnTrack, total: 100, color: "var(--accent)" },
            ].map(m => (
              <div key={m.label} className="flex items-center gap-4">
                <div style={{ position: "relative", flexShrink: 0 }}>
                  <DonutChart value={m.value} total={m.total} color={m.color} size={64} />
                  <span style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)", fontSize: "0.7rem", fontWeight: 800, color: m.color }}>{m.value}%</span>
                </div>
                <div>
                  <p style={{ fontWeight: 600, fontSize: "0.875rem", color: "var(--text-primary)" }}>{m.label}</p>
                  <p style={{ fontSize: "0.72rem", color: "var(--text-muted)" }}>{m.value} / {m.total}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Leave Utilization */}
        <div className="card p-5">
          <p style={{ fontWeight: 700, color: "var(--text-primary)", marginBottom: 16 }}>Leave Utilization</p>
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            {leaveUtilization.map((l, i) => {
              const pct = Math.round((l.used / l.total) * 100);
              const colors = ["var(--primary)", "var(--danger)", "var(--warning)", "var(--success)"];
              return (
                <div key={l.type}>
                  <div className="flex items-center justify-between mb-1">
                    <span style={{ fontSize: "0.8rem", fontWeight: 600, color: "var(--text-primary)" }}>{l.type}</span>
                    <span style={{ fontSize: "0.75rem", color: "var(--text-muted)" }}>{l.used}/{l.total} days</span>
                  </div>
                  <div className="progress-bar">
                    <div style={{ height: "100%", width: `${pct}%`, background: colors[i % colors.length], borderRadius: 99, transition: "width 0.5s" }} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Expense Summary */}
        <div className="card p-5">
          <p style={{ fontWeight: 700, color: "var(--text-primary)", marginBottom: 16 }}>Expense Overview</p>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {[
              { label: "Total Claimed", value: expenseSummary.totalClaimed, color: "var(--text-primary)", bg: "var(--bg-muted)" },
              { label: "Approved", value: expenseSummary.approved, color: "var(--success)", bg: "var(--success-light)" },
              { label: "Pending", value: expenseSummary.pending, color: "var(--warning)", bg: "var(--warning-light)" },
            ].map(e => (
              <div key={e.label} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "10px 14px", borderRadius: 10, background: e.bg }}>
                <span style={{ fontSize: "0.82rem", fontWeight: 600, color: "var(--text-secondary)" }}>{e.label}</span>
                <span style={{ fontSize: "0.9rem", fontWeight: 800, color: e.color }}>
                  ₹{(e.value / 1000).toFixed(0)}K
                </span>
              </div>
            ))}
          </div>
          <div style={{ marginTop: 16, paddingTop: 12, borderTop: "1px solid var(--border-light)", display: "flex", justifyContent: "space-between" }}>
            <span style={{ fontSize: "0.8rem", color: "var(--text-muted)" }}>Open Positions</span>
            <span style={{ fontWeight: 700, color: "var(--accent)" }}>{openRecruitment} roles</span>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", marginTop: 8 }}>
            <span style={{ fontSize: "0.8rem", color: "var(--text-muted)" }}>New Joiners</span>
            <span style={{ fontWeight: 700, color: "var(--primary)" }}>{headcount.newJoiners} this month</span>
          </div>
        </div>
      </div>

      {/* Monthly Attendance Trend */}
      <div className="card p-5 animate-fade-up-4">
        <p style={{ fontWeight: 700, color: "var(--text-primary)", marginBottom: 16 }}>Monthly Attendance Trend</p>
        <BarChart
          data={monthlyAttendance.map(m => ({ label: m.month, value: m.present }))}
          max={moMax || 1}
          color="var(--primary)"
        />
        <div style={{ display: "flex", gap: 20, marginTop: 12, flexWrap: "wrap" }}>
          {monthlyAttendance.map(m => (
            <div key={m.month} style={{ textAlign: "center" }}>
              <p style={{ fontSize: "0.75rem", fontWeight: 700, color: "var(--text-primary)" }}>{m.month}</p>
              <p style={{ fontSize: "0.68rem", color: "var(--text-muted)" }}>{m.totalHours}h</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}