"use client";
import { useSelector, useDispatch } from "react-redux";
import { useState } from "react";
import { RootState } from "../../../store";
import { clockInAsync, clockOutAsync, addToast } from "../../../store/hrmsSlice";
import { formatDate, formatTime } from "../../../lib/utils";
import { Clock, MapPin, Wifi, Camera, Fingerprint, Edit3, Check, AlertTriangle, Timer, Coffee, TrendingUp, Users } from "lucide-react";

type ClockMethod = "Selfie" | "Geolocation" | "IP" | "Biometric" | "Manual";

export default function AttendancePage() {
  const dispatch = useDispatch();
  const user = useSelector((s: RootState) => s.auth.user);
  const { attendance, clockedIn, clockInTime } = useSelector((s: RootState) => s.hrms);
  const { shiftSchedule, teamAttendance } = require("../../../data/attendance");
  const role = user?.role ?? "employee";
  const [showClockModal, setShowClockModal] = useState(false);
  const [clockMethod, setClockMethod] = useState<ClockMethod>("Geolocation");
  const [tab, setTab] = useState<"my" | "team">("my");

  const today = attendance[0];
  const monthOT = attendance.reduce((a: number, r: any) => a + (r.overtimeHours || 0), 0);
  const presentDays = attendance.filter((a: any) => a.status === "Present").length;

  async function handleClockIn() {
    try {
      await dispatch(clockInAsync() as any).unwrap();
      dispatch(addToast({ message: "Clocked in successfully! ✅", type: "success" }));
    } catch (e: any) {
      dispatch(addToast({ message: e.message || "Failed to clock in", type: "error" }));
    }
    setShowClockModal(false);
  }
  async function handleClockOut() {
    try {
      await dispatch(clockOutAsync() as any).unwrap();
      dispatch(addToast({ message: "Clocked out! Your hours have been logged.", type: "success" }));
    } catch (e: any) {
      dispatch(addToast({ message: e.message || "Failed to clock out", type: "error" }));
    }
  }

  const methods: { name: ClockMethod; icon: React.ReactNode }[] = [
    { name: "Selfie", icon: <Camera size={18} /> },
    { name: "Geolocation", icon: <MapPin size={18} /> },
    { name: "IP", icon: <Wifi size={18} /> },
    { name: "Biometric", icon: <Fingerprint size={18} /> },
    { name: "Manual", icon: <Edit3 size={18} /> },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="animate-fade-up">
        <h1 style={{ fontSize: "1.5rem", fontWeight: 800, color: "var(--text-primary)", letterSpacing: "-0.02em" }}>Attendance</h1>
        <p style={{ color: "var(--text-muted)", fontSize: "0.85rem", marginTop: 2 }}>Track your working hours and shifts</p>
      </div>

      {(role === "manager" || role === "hr" || role === "admin") && (
        <div className="tab-bar animate-fade-up">
          <button className={`tab-item ${tab === "my" ? "active" : ""}`} onClick={() => setTab("my")}>My Attendance</button>
          <button className={`tab-item ${tab === "team" ? "active" : ""}`} onClick={() => setTab("team")}>Team</button>
        </div>
      )}

      {tab === "my" ? (
        <>
          {/* Today's Summary */}
          <div className="card p-5 animate-fade-up-1" style={{ background: clockedIn ? "linear-gradient(135deg, var(--primary-50), var(--bg-card))" : undefined, borderColor: clockedIn ? "var(--primary-200)" : undefined }}>
            <div className="flex items-center justify-between mb-4">
              <div>
                <p className="section-label" style={{ margin: 0 }}>Today's Status</p>
                <div className="flex items-center gap-2 mt-1">
                  {clockedIn && <div className="live-dot" />}
                  <span style={{ fontWeight: 700, fontSize: "1.1rem", color: clockedIn ? "var(--primary)" : "var(--text-secondary)" }}>
                    {clockedIn ? "Clocked In" : "Not Clocked In"}
                  </span>
                </div>
                {clockedIn && clockInTime && (
                  <p style={{ fontSize: "0.8rem", color: "var(--text-muted)", marginTop: 4 }}>Since {formatTime(clockInTime)}</p>
                )}
              </div>
              {clockedIn ? (
                <button className="btn-danger" onClick={handleClockOut}>
                  <Clock size={16} /> Clock Out
                </button>
              ) : (
                <button className="btn-primary" onClick={() => setShowClockModal(true)}>
                  <Clock size={16} /> Clock In
                </button>
              )}
            </div>
          </div>

          {/* Stats Row */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 animate-fade-up-2">
            <div className="card p-4 text-center">
              <Timer size={18} style={{ color: "var(--primary)", margin: "0 auto 8px" }} />
              <p style={{ fontSize: "0.65rem", fontWeight: 600, color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.05em" }}>Present Days</p>
              <p className="stat-number teal" style={{ fontSize: "1.2rem", marginTop: 4 }}>{presentDays}</p>
            </div>
            <div className="card p-4 text-center">
              <Coffee size={18} style={{ color: "var(--accent)", margin: "0 auto 8px" }} />
              <p style={{ fontSize: "0.65rem", fontWeight: 600, color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.05em" }}>Break Hours</p>
              <p className="stat-number orange" style={{ fontSize: "1.2rem", marginTop: 4 }}>{attendance.reduce((a: number, r: any) => a + (r.breakHours || 0), 0).toFixed(1)}h</p>
            </div>
            <div className="card p-4 text-center">
              <TrendingUp size={18} style={{ color: "var(--success)", margin: "0 auto 8px" }} />
              <p style={{ fontSize: "0.65rem", fontWeight: 600, color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.05em" }}>Productive</p>
              <p className="stat-number" style={{ fontSize: "1.2rem", marginTop: 4, color: "var(--success)" }}>{attendance.reduce((a: number, r: any) => a + (r.productiveHours || 0), 0).toFixed(1)}h</p>
            </div>
            <div className="card p-4 text-center">
              <Clock size={18} style={{ color: "var(--info)", margin: "0 auto 8px" }} />
              <p style={{ fontSize: "0.65rem", fontWeight: 600, color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.05em" }}>Overtime</p>
              <p className="stat-number" style={{ fontSize: "1.2rem", marginTop: 4, color: "var(--info)" }}>{monthOT.toFixed(1)}h</p>
            </div>
          </div>

          {/* Shift Calendar */}
          <div className="card p-5 animate-fade-up-3">
            <p style={{ fontWeight: 700, marginBottom: 12 }}>Weekly Shift Schedule</p>
            <div className="grid grid-cols-7 gap-2">
              {shiftSchedule.map((s: any) => (
                <div key={s.day} className="text-center p-2 rounded-lg" style={{ background: s.shiftName === "Off" ? "var(--bg-muted)" : "var(--primary-50)" }}>
                  <p style={{ fontSize: "0.65rem", fontWeight: 600, color: "var(--text-muted)" }}>{s.day.slice(0, 3)}</p>
                  <p style={{ fontSize: "0.7rem", fontWeight: 600, color: s.shiftName === "Off" ? "var(--text-muted)" : "var(--primary)", marginTop: 4 }}>{s.shiftName === "Off" ? "Off" : s.startTime}</p>
                  {s.shiftName !== "Off" && <p style={{ fontSize: "0.6rem", color: "var(--text-muted)" }}>{s.endTime}</p>}
                </div>
              ))}
            </div>
          </div>

          {/* History */}
          <div className="card p-5 animate-fade-up-4">
            <p style={{ fontWeight: 700, marginBottom: 12 }}>Attendance History (Last 30 Days)</p>
            <div className="overflow-x-auto">
              <table>
                <thead>
                  <tr><th>Date</th><th>Status</th><th>Clock In</th><th>Clock Out</th><th>Hours</th></tr>
                </thead>
                <tbody>
                  {attendance.slice(0, 20).map((r: any) => (
                    <tr key={r.id}>
                      <td style={{ fontWeight: 500 }}>{formatDate(r.date)}</td>
                      <td>
                        <span className={`badge ${r.status === "Present" ? "badge-green" : r.status === "Late" ? "badge-yellow" : r.status === "Half-day" ? "badge-orange" : r.status === "On Leave" ? "badge-blue" : "badge-red"}`}>
                          {r.status} {r.hasException && "⚠️"}
                        </span>
                      </td>
                      <td>{r.clockIn ? formatTime(r.clockIn) : "—"}</td>
                      <td>{r.clockOut ? formatTime(r.clockOut) : r.clockIn ? <span className="flex items-center gap-1"><span className="live-dot" style={{ width: 6, height: 6 }} /> Active</span> : "—"}</td>
                      <td style={{ fontWeight: 600, fontFamily: "monospace" }}>{r.totalHours > 0 ? `${r.totalHours.toFixed(1)}h` : "—"}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </>
      ) : (
        /* Team Tab */
        <div className="card p-5 animate-fade-up-1">
          <p style={{ fontWeight: 700, marginBottom: 12 }}>Team Attendance Today</p>
          <div className="space-y-2">
            {teamAttendance.map((m: any) => (
              <div key={m.employeeId} className="flex items-center justify-between p-3 rounded-lg" style={{ background: m.hasException ? "var(--warning-light)" : "var(--bg-muted)" }}>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full" style={{ background: m.status === "Present" || m.status === "Remote" ? "var(--success)" : m.status === "Late" ? "var(--warning)" : "var(--text-muted)" }} />
                  <div>
                    <p style={{ fontWeight: 600, fontSize: "0.85rem" }}>{m.employeeName}</p>
                    {m.clockIn && <p style={{ fontSize: "0.75rem", color: "var(--text-muted)" }}>In at {m.clockIn}</p>}
                  </div>
                </div>
                <span className={`badge ${m.status === "Present" ? "badge-green" : m.status === "Remote" ? "badge-blue" : m.status === "Late" ? "badge-yellow" : m.status === "On Leave" ? "badge-slate" : "badge-red"}`}>
                  {m.status} {m.hasException && "⚠️"}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Clock In Modal */}
      {showClockModal && (
        <div className="modal-overlay" onClick={() => setShowClockModal(false)}>
          <div className="modal-content p-6" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-6">
              <h2 style={{ fontWeight: 700, fontSize: "1.1rem" }}>Clock In</h2>
              <button onClick={() => setShowClockModal(false)} style={{ background: "none", border: "none", cursor: "pointer", color: "var(--text-muted)" }}><span style={{ fontSize: "1.2rem" }}>×</span></button>
            </div>

            <p className="form-label">Select Verification Method</p>
            <div className="grid grid-cols-5 gap-2 mb-6">
              {methods.map((m) => (
                <button key={m.name} onClick={() => setClockMethod(m.name)}
                  className="flex flex-col items-center gap-1 p-3 rounded-xl transition-all"
                  style={{ background: clockMethod === m.name ? "var(--primary-50)" : "var(--bg-muted)", border: `2px solid ${clockMethod === m.name ? "var(--primary)" : "transparent"}`, cursor: "pointer", color: clockMethod === m.name ? "var(--primary)" : "var(--text-muted)" }}>
                  {m.icon}
                  <span style={{ fontSize: "0.6rem", fontWeight: 600 }}>{m.name}</span>
                </button>
              ))}
            </div>

            <div className="space-y-3 mb-6">
              <div className="flex items-center gap-2 p-3 rounded-lg" style={{ background: "var(--success-light)" }}>
                <Check size={16} style={{ color: "#065F46" }} />
                <span style={{ fontSize: "0.85rem", fontWeight: 500, color: "#065F46" }}>Location Verified ✅</span>
              </div>
              <div className="flex items-center gap-2 p-3 rounded-lg" style={{ background: "var(--success-light)" }}>
                <Check size={16} style={{ color: "#065F46" }} />
                <span style={{ fontSize: "0.85rem", fontWeight: 500, color: "#065F46" }}>IP Validated ✅</span>
              </div>
            </div>

            <button className="btn-primary w-full" style={{ height: 48 }} onClick={handleClockIn}>
              <Clock size={18} /> Confirm Clock In
            </button>
          </div>
        </div>
      )}
    </div>
  );
}