"use client";
import { useSelector, useDispatch } from "react-redux";
import { useState } from "react";
import { RootState } from "../../../store";
import { submitLeaveRequestAsync, updateLeaveStatusAsync, addToast } from "../../../store/hrmsSlice";
import { formatDate } from "../../../lib/utils";
import { CalendarDays, Plus, X, Check, ChevronRight, AlertCircle } from "lucide-react";

export default function LeavePage() {
  const dispatch = useDispatch();
  const user = useSelector((s: RootState) => s.auth.user);
  const { leaveBalances, leaveRequests } = useSelector((s: RootState) => s.hrms);
  const role = user?.role ?? "employee";
  const [tab, setTab] = useState<"my" | "approvals">("my");
  const [showForm, setShowForm] = useState(false);
  const [rejectId, setRejectId] = useState<string | null>(null);
  const [rejectComment, setRejectComment] = useState("");

  // Form state
  const [formType, setFormType] = useState("Casual");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [reason, setReason] = useState("");
  const [formError, setFormError] = useState("");

  const myRequests = leaveRequests.filter((r) => r.employeeId === user?.id || r.employeeName === user?.name);
  const pendingApprovals = leaveRequests.filter((r) => r.status === "pending" && r.employeeName !== user?.name);
  const selectedBalance = leaveBalances.find((b) => b.type === formType);

  function calcDays(): number {
    if (!startDate || !endDate) return 0;
    const diff = (new Date(endDate).getTime() - new Date(startDate).getTime()) / 86400000;
    return Math.max(1, Math.floor(diff) + 1);
  }

  async function handleSubmit() {
    setFormError("");
    if (!startDate || !endDate) { setFormError("Please select dates"); return; }
    if (!reason.trim()) { setFormError("Please provide a reason"); return; }
    const days = calcDays();
    if (selectedBalance && days > selectedBalance.available) { setFormError(`Insufficient balance. Available: ${selectedBalance.available} days`); return; }
    try {
      await dispatch(submitLeaveRequestAsync({ startDate, endDate, leaveType: formType as any, reason }) as any).unwrap();
      dispatch(addToast({ message: "Leave request submitted!", type: "success" }));
      setShowForm(false); setStartDate(""); setEndDate(""); setReason(""); setFormType("Casual");
    } catch (e: any) {
      const msg = typeof e === "string" ? e : e?.message;
      setFormError(msg || "Failed to submit request");
    }
  }

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between animate-fade-up">
        <div>
          <h1 style={{ fontSize: "1.5rem", fontWeight: 800, letterSpacing: "-0.02em" }}>Leave Management</h1>
          <p style={{ color: "var(--text-muted)", fontSize: "0.85rem", marginTop: 2 }}>Manage your leave requests and balances</p>
        </div>
        <button className="btn-primary" onClick={() => setShowForm(true)}><Plus size={16} /> New Request</button>
      </div>

      {(role === "manager" || role === "hr" || role === "admin") && (
        <div className="tab-bar">
          <button className={`tab-item ${tab === "my" ? "active" : ""}`} onClick={() => setTab("my")}>My Leaves</button>
          <button className={`tab-item ${tab === "approvals" ? "active" : ""}`} onClick={() => setTab("approvals")}>Approvals ({pendingApprovals.length})</button>
        </div>
      )}

      {tab === "my" ? (
        <>
          {/* Balance Cards */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 animate-fade-up-1">
            {leaveBalances.filter(b => b.total > 0 || b.type === "LWP").slice(0, 4).map((b) => (
              <div key={b.type} className="card p-4">
                <p style={{ fontSize: "0.7rem", fontWeight: 600, color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.05em" }}>{b.type}</p>
                <p className="stat-number teal" style={{ fontSize: "1.3rem", margin: "6px 0 4px" }}>{b.available}</p>
                <div className="progress-bar" style={{ marginTop: 6 }}>
                  <div className="progress-bar-fill" style={{ width: `${b.total > 0 ? (b.used / b.total) * 100 : 0}%` }} />
                </div>
                <p style={{ fontSize: "0.65rem", color: "var(--text-muted)", marginTop: 4 }}>{b.used} used / {b.total} total</p>
              </div>
            ))}
          </div>

          {/* All Balances Detail */}
          <div className="card p-5 animate-fade-up-2">
            <p style={{ fontWeight: 700, marginBottom: 12 }}>Leave Balances</p>
            <div className="overflow-x-auto">
              <table>
                <thead><tr><th>Type</th><th>Total</th><th>Used</th><th>Pending</th><th>Available</th><th>Carried</th></tr></thead>
                <tbody>
                  {leaveBalances.map((b) => (
                    <tr key={b.type}>
                      <td style={{ fontWeight: 600 }}>{b.type}</td>
                      <td>{b.total}</td><td>{b.used}</td><td>{b.pending}</td>
                      <td style={{ fontWeight: 700, color: "var(--primary)" }}>{b.available}</td>
                      <td>{b.carriedForward}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* My Requests */}
          <div className="card p-5 animate-fade-up-3">
            <p style={{ fontWeight: 700, marginBottom: 12 }}>My Leave Requests</p>
            {myRequests.length === 0 ? (
              <div className="text-center py-8">
                <CalendarDays size={40} style={{ color: "var(--text-muted)", margin: "0 auto 12px" }} />
                <p style={{ color: "var(--text-muted)" }}>No leave requests yet</p>
              </div>
            ) : (
              <div className="space-y-3">
                {myRequests.map((r) => (
                  <div key={r.id} className="p-4 rounded-xl" style={{ background: "var(--bg-muted)", border: "1px solid var(--border-light)" }}>
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <span className="badge badge-teal">{r.leaveType}</span>
                        <span className={`badge ${r.status === "approved" ? "badge-green" : r.status === "rejected" ? "badge-red" : r.status === "cancelled" ? "badge-slate" : "badge-yellow"}`}>{r.status}</span>
                      </div>
                      <span style={{ fontSize: "0.75rem", color: "var(--text-muted)" }}>{r.totalDays} day(s)</span>
                    </div>
                    <p style={{ fontSize: "0.85rem", fontWeight: 500 }}>{formatDate(r.startDate)} — {formatDate(r.endDate)}</p>
                    <p style={{ fontSize: "0.8rem", color: "var(--text-muted)", marginTop: 4 }}>{r.reason}</p>
                    {/* Approval Flow */}
                    <div className="flex items-center gap-2 mt-3 flex-wrap">
                      {r.approvalFlow.map((a, i) => (
                        <div key={i} className="flex items-center gap-1">
                          <div className="w-5 h-5 rounded-full flex items-center justify-center" style={{ background: a.status === "approved" ? "var(--success)" : a.status === "rejected" ? "var(--danger)" : "var(--border-medium)", color: "white" }}>
                            {a.status === "approved" ? <Check size={10} /> : a.status === "rejected" ? <X size={10} /> : <span style={{ fontSize: "0.5rem" }}>{a.level}</span>}
                          </div>
                          <span style={{ fontSize: "0.65rem", color: "var(--text-muted)" }}>{a.approverRole}</span>
                          {i < r.approvalFlow.length - 1 && <ChevronRight size={12} style={{ color: "var(--text-muted)" }} />}
                        </div>
                      ))}
                    </div>
                    {r.status === "pending" && (
                      <button className="btn-ghost mt-3" style={{ height: 32, fontSize: "0.75rem" }}
                        onClick={async () => { 
                          try {
                            await dispatch(updateLeaveStatusAsync({ requestId: r.id, status: "Cancelled" }) as any).unwrap();
                            dispatch(addToast({ message: "Leave request cancelled", type: "info" })); 
                          } catch (e) {
                            dispatch(addToast({ message: "Cancellation failed", type: "error" }));
                          }
                        }}>
                        Cancel Request
                      </button>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </>
      ) : (
        /* Approvals Tab */
        <div className="card p-5 animate-fade-up-1">
          <p style={{ fontWeight: 700, marginBottom: 12 }}>Pending Approvals</p>
          {pendingApprovals.length === 0 ? (
            <div className="text-center py-8"><Check size={40} style={{ color: "var(--success)", margin: "0 auto 12px" }} /><p style={{ color: "var(--text-muted)" }}>No pending approvals</p></div>
          ) : (
            <div className="space-y-3">
              {pendingApprovals.map((r) => (
                <div key={r.id} className="p-4 rounded-xl" style={{ background: "var(--bg-muted)", border: "1px solid var(--border-light)" }}>
                  <div className="flex items-center justify-between mb-2">
                    <span style={{ fontWeight: 600, fontSize: "0.9rem" }}>{r.employeeName}</span>
                    <span className="badge badge-teal">{r.leaveType}</span>
                  </div>
                  <p style={{ fontSize: "0.85rem" }}>{formatDate(r.startDate)} — {formatDate(r.endDate)} ({r.totalDays} days)</p>
                  <p style={{ fontSize: "0.8rem", color: "var(--text-muted)", marginTop: 4 }}>{r.reason}</p>
                  <div className="flex items-center gap-2 mt-4">
                    <button className="btn-primary" style={{ height: 34, fontSize: "0.8rem" }}
                      onClick={async () => { 
                        try {
                          await dispatch(updateLeaveStatusAsync({ requestId: r.id, status: "Approved" }) as any).unwrap(); 
                          dispatch(addToast({ message: `Leave approved for ${r.employeeName}`, type: "success" })); 
                        } catch (e: any) {
                          dispatch(addToast({ message: "Approval failed", type: "error" }));
                        }
                      }}>
                      <Check size={14} /> Approve
                    </button>
                    {rejectId === r.id ? (
                      <div className="flex items-center gap-2 flex-1">
                        <input className="form-input" style={{ height: 34, fontSize: "0.8rem" }} placeholder="Rejection reason..." value={rejectComment} onChange={(e) => setRejectComment(e.target.value)} />
                        <button className="btn-danger" style={{ height: 34, fontSize: "0.8rem" }}
                          onClick={async () => {
                            if (!rejectComment.trim()) return;
                            try {
                              await dispatch(updateLeaveStatusAsync({ requestId: r.id, status: "Rejected", comment: rejectComment }) as any).unwrap();
                              dispatch(addToast({ message: `Leave rejected for ${r.employeeName}`, type: "info" }));
                              setRejectId(null); setRejectComment("");
                            } catch (e: any) {
                              dispatch(addToast({ message: "Rejection failed", type: "error" }));
                            }
                          }}>Confirm</button>
                      </div>
                    ) : (
                      <button className="btn-ghost" style={{ height: 34, fontSize: "0.8rem", color: "var(--danger)" }} onClick={() => setRejectId(r.id)}>
                        <X size={14} /> Reject
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* New Leave Request Modal */}
      {showForm && (
        <div className="modal-overlay" onClick={() => setShowForm(false)}>
          <div className="modal-content p-6" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-5">
              <h2 style={{ fontWeight: 700, fontSize: "1.1rem" }}>New Leave Request</h2>
              <button onClick={() => setShowForm(false)} style={{ background: "none", border: "none", cursor: "pointer" }}><X size={20} /></button>
            </div>
            <div className="space-y-4">
              <div>
                <label className="form-label">Leave Type</label>
                <select className="form-select" value={formType} onChange={(e) => setFormType(e.target.value)}>
                  {leaveBalances.map((b) => <option key={b.type} value={b.type}>{b.type} (Available: {b.available})</option>)}
                </select>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div><label className="form-label">Start Date</label><input type="date" className="form-input" value={startDate} onChange={(e) => setStartDate(e.target.value)} /></div>
                <div><label className="form-label">End Date</label><input type="date" className="form-input" value={endDate} onChange={(e) => setEndDate(e.target.value)} /></div>
              </div>
              {startDate && endDate && <p style={{ fontSize: "0.85rem", fontWeight: 600, color: "var(--primary)" }}>Total: {calcDays()} day(s)</p>}
              <div><label className="form-label">Reason</label><textarea className="form-textarea" rows={3} value={reason} onChange={(e) => setReason(e.target.value)} placeholder="Enter your reason..." /></div>
              {formError && <p className="form-error flex items-center gap-1"><AlertCircle size={14} /> {formError}</p>}
              <button className="btn-primary w-full" style={{ height: 44 }} onClick={handleSubmit}>Submit Request</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}