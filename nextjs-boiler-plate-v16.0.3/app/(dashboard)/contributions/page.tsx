"use client";
import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { RootState } from "../../../store";
import { submitContribution, addToast } from "../../../store/hrmsSlice";
import { contributions as allContributions, leaderboard, catalogItems } from "../../../data/contributions";
import type { ContributionCategory } from "../../../data/contributions";
import { Trophy, Star, Zap, Plus, X, TrendingUp, CheckCircle2, Clock, AlertCircle, Medal, BarChart3 } from "lucide-react";

const STATUS_BADGE: Record<string, string> = {
  "completed": "badge-green",
  "in-progress": "badge-blue",
  "under-review": "badge-yellow",
  "proposal-pending": "badge-orange",
  "approved-to-start": "badge-teal",
  "draft": "badge-slate",
  "rejected": "badge-red",
};
const STATUS_LABEL: Record<string, string> = {
  "completed": "Completed", "in-progress": "In Progress", "under-review": "Under Review",
  "proposal-pending": "Pending", "approved-to-start": "Approved", "draft": "Draft", "rejected": "Rejected",
};
const IMPACT_COLOR: Record<string, string> = {
  "Critical": "var(--danger)", "High": "var(--accent)", "Medium": "var(--warning)", "Low": "var(--text-muted)",
};

const CATEGORIES: ContributionCategory[] = ["Innovation","Process Improvement","Cost Saving","Revenue Generation","Quality","Customer Satisfaction","Team Building","Other"];

export default function ContributionsPage() {
  const dispatch = useDispatch();
  const user = useSelector((s: RootState) => s.auth.user);
  const storeContributions = useSelector((s: RootState) => s.hrms.contributions);
  const [tab, setTab] = useState<"my"|"leaderboard"|"catalog">("my");
  const [showForm, setShowForm] = useState(false);
  const [filterStatus, setFilterStatus] = useState("all");

  // Form
  const [form, setForm] = useState({ title: "", description: "", category: "Innovation" as ContributionCategory, type: "Self-initiated" as any, impactLevel: "Medium" as any, tags: "" });
  const [formError, setFormError] = useState("");

  const myContributions = storeContributions.filter(c => !c.employeeName || c.employeeName === user?.name || c.employeeId === user?.id);
  const filtered = filterStatus === "all" ? myContributions : myContributions.filter(c => c.status === filterStatus);
  const totalPoints = myContributions.filter(c => c.approvalStatus === "approved").reduce((s, c) => s + c.points, 0);
  const completedCount = myContributions.filter(c => c.status === "completed").length;
  const pendingCount = myContributions.filter(c => c.approvalStatus === "pending").length;

  function handleSubmit() {
    setFormError("");
    if (!form.title.trim()) { setFormError("Title is required"); return; }
    if (!form.description.trim()) { setFormError("Description is required"); return; }
    dispatch(submitContribution({
      title: form.title.trim(),
      description: form.description.trim(),
      type: form.type,
      category: form.category,
      points: 0,
      impactLevel: form.impactLevel,
      hasEvidence: false,
      tags: form.tags.split(",").map(t => t.trim()).filter(Boolean),
      employeeId: user?.id,
      employeeName: user?.name,
      submittedDate: new Date().toISOString().slice(0, 10),
    }));
    dispatch(addToast({ message: "Contribution submitted for review! 🚀", type: "success" }));
    setShowForm(false);
    setForm({ title: "", description: "", category: "Innovation", type: "Self-initiated", impactLevel: "Medium", tags: "" });
  }

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 animate-fade-up">
        <div>
          <h1 style={{ fontSize: "1.5rem", fontWeight: 800, color: "var(--text-primary)", letterSpacing: "-0.02em" }}>Contributions</h1>
          <p style={{ color: "var(--text-muted)", fontSize: "0.85rem", marginTop: 2 }}>Track your impact and earn recognition points</p>
        </div>
        <button className="btn-primary" onClick={() => setShowForm(true)}><Plus size={16} /> Submit Contribution</button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 animate-fade-up-1">
        {[
          { label: "Points Earned", value: totalPoints, color: "var(--primary)", icon: <Star size={16} /> },
          { label: "Completed", value: completedCount, color: "var(--success)", icon: <CheckCircle2 size={16} /> },
          { label: "Pending Review", value: pendingCount, color: "var(--warning)", icon: <Clock size={16} /> },
          { label: "Total Submitted", value: myContributions.length, color: "var(--info)", icon: <BarChart3 size={16} /> },
        ].map(s => (
          <div key={s.label} className="card p-4">
            <div className="flex items-center gap-2 mb-2">
              <span style={{ color: s.color }}>{s.icon}</span>
              <span className="section-label" style={{ margin: 0 }}>{s.label}</span>
            </div>
            <p className="stat-number" style={{ fontSize: "1.4rem", color: s.color }}>{s.value}</p>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div className="tab-bar animate-fade-up-2">
        {(["my","leaderboard","catalog"] as const).map(t => (
          <button key={t} className={`tab-item ${tab === t ? "active" : ""}`} onClick={() => setTab(t)} style={{ textTransform: "capitalize" }}>
            {t === "my" ? "My Contributions" : t === "leaderboard" ? "Leaderboard" : "Idea Catalog"}
          </button>
        ))}
      </div>

      {/* ── MY CONTRIBUTIONS TAB ── */}
      {tab === "my" && (
        <div className="space-y-4 animate-fade-up-3">
          {/* Status filter */}
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            {["all","completed","in-progress","under-review","proposal-pending"].map(s => (
              <button key={s} onClick={() => setFilterStatus(s)}
                style={{ padding: "4px 14px", borderRadius: 99, fontSize: "0.78rem", fontWeight: 600, border: "1px solid", cursor: "pointer", transition: "all 0.2s",
                  background: filterStatus === s ? "var(--primary)" : "white",
                  color: filterStatus === s ? "white" : "var(--text-secondary)",
                  borderColor: filterStatus === s ? "var(--primary)" : "var(--border-light)" }}>
                {s === "all" ? "All" : STATUS_LABEL[s]}
              </button>
            ))}
          </div>

          {filtered.map(c => (
            <div key={c.id} className="card p-5">
              <div className="flex items-start justify-between gap-3 flex-wrap mb-3">
                <div>
                  <p style={{ fontWeight: 700, color: "var(--text-primary)", fontSize: "0.95rem" }}>{c.title}</p>
                  <p style={{ fontSize: "0.8rem", color: "var(--text-muted)", marginTop: 2 }}>{c.submittedDate} · {c.type}</p>
                </div>
                <div className="flex items-center gap-2 flex-wrap">
                  <span className={`badge ${STATUS_BADGE[c.status] || "badge-slate"}`}>{STATUS_LABEL[c.status] || c.status}</span>
                  {c.approvalStatus === "approved" && c.points > 0 && (
                    <span className="badge badge-teal"><Star size={10} /> {c.points} pts</span>
                  )}
                  <span style={{ width: 8, height: 8, borderRadius: "50%", background: IMPACT_COLOR[c.impactLevel], display: "inline-block" }} title={`${c.impactLevel} impact`} />
                </div>
              </div>
              <p style={{ fontSize: "0.85rem", color: "var(--text-secondary)", lineHeight: 1.6 }}>{c.description}</p>
              {c.tags.length > 0 && (
                <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginTop: 12 }}>
                  {c.tags.map(tag => <span key={tag} className="badge badge-slate" style={{ fontSize: "0.68rem" }}>{tag}</span>)}
                </div>
              )}
            </div>
          ))}

          {filtered.length === 0 && (
            <div className="card p-10 flex flex-col items-center gap-3">
              <Zap size={36} style={{ color: "var(--text-muted)", opacity: 0.4 }} />
              <p style={{ color: "var(--text-muted)", fontSize: "0.875rem" }}>No contributions yet. Submit your first one!</p>
              <button className="btn-primary" onClick={() => setShowForm(true)}><Plus size={14} /> Submit Contribution</button>
            </div>
          )}
        </div>
      )}

      {/* ── LEADERBOARD TAB ── */}
      {tab === "leaderboard" && (
        <div className="card p-5 animate-fade-up-3">
          <p style={{ fontWeight: 700, color: "var(--text-primary)", marginBottom: 16 }}>🏆 Top Contributors</p>
          <div className="space-y-3">
            {leaderboard.map((entry, i) => (
              <div key={entry.employeeId} className="flex items-center gap-4 p-3 rounded-xl" style={{ background: i < 3 ? "var(--primary-50)" : "var(--bg-muted)" }}>
                <div style={{ width: 32, textAlign: "center", fontWeight: 800, fontSize: "1rem", color: i === 0 ? "#F59E0B" : i === 1 ? "#94A3B8" : i === 2 ? "#CD7C3D" : "var(--text-muted)" }}>
                  {i < 3 ? ["🥇","🥈","🥉"][i] : entry.rank}
                </div>
                <div style={{ width: 40, height: 40, borderRadius: 12, background: entry.avatarColor, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, color: "white", fontSize: "0.9rem", flexShrink: 0 }}>
                  {entry.employeeName.charAt(0)}
                </div>
                <div style={{ flex: 1 }}>
                  <p style={{ fontWeight: 600, fontSize: "0.875rem", color: "var(--text-primary)" }}>{entry.employeeName}</p>
                  <div style={{ display: "flex", gap: 4, flexWrap: "wrap", marginTop: 3 }}>
                    {entry.badgesEarned.map(b => <span key={b} className="badge badge-teal" style={{ fontSize: "0.65rem" }}>{b}</span>)}
                  </div>
                </div>
                <div style={{ textAlign: "right", flexShrink: 0 }}>
                  <p style={{ fontWeight: 800, color: "var(--primary)", fontSize: "1rem" }}>{entry.totalPoints}</p>
                  <p style={{ fontSize: "0.72rem", color: "var(--text-muted)" }}>points</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ── CATALOG TAB ── */}
      {tab === "catalog" && (
        <div className="grid md:grid-cols-2 gap-4 animate-fade-up-3">
          {catalogItems.map(item => (
            <div key={item.id} className="card p-5">
              <div className="flex items-start justify-between mb-3">
                <p style={{ fontWeight: 700, color: "var(--text-primary)", fontSize: "0.9rem", flex: 1 }}>{item.title}</p>
                <span className="badge badge-teal" style={{ flexShrink: 0, marginLeft: 8 }}><Star size={10} /> {item.suggestedPoints} pts</span>
              </div>
              <p style={{ fontSize: "0.82rem", color: "var(--text-secondary)", lineHeight: 1.6, marginBottom: 12 }}>{item.description}</p>
              <div className="flex items-center justify-between">
                <span className="badge badge-slate">{item.category}</span>
                <button
                  className={item.claimed ? "btn-ghost" : "btn-primary"}
                  style={{ height: 32, padding: "0 14px", fontSize: "0.78rem" }}
                  disabled={item.claimed}
                  onClick={() => !item.claimed && dispatch(addToast({ message: `"${item.title}" claimed! Start working on it 💪`, type: "success" }))}
                >
                  {item.claimed ? "✓ Claimed" : "Claim"}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Submit Modal */}
      {showForm && (
        <div className="modal-overlay" onClick={e => { if (e.target === e.currentTarget) setShowForm(false); }}>
          <div className="modal-content" style={{ maxWidth: 520 }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "20px 24px", borderBottom: "1px solid var(--border-light)" }}>
              <h2 style={{ fontWeight: 700, fontSize: "1.05rem", color: "var(--text-primary)" }}>Submit Contribution</h2>
              <button className="btn-ghost" style={{ width: 32, height: 32, padding: 0, borderRadius: 8 }} onClick={() => setShowForm(false)}><X size={16} /></button>
            </div>
            <div style={{ padding: 24, display: "flex", flexDirection: "column", gap: 14 }}>
              <div>
                <label className="form-label">Title</label>
                <input className="form-input" value={form.title} onChange={e => setForm(f => ({ ...f, title: e.target.value }))} placeholder="Contribution title" />
              </div>
              <div>
                <label className="form-label">Description</label>
                <textarea className="form-textarea" value={form.description} onChange={e => setForm(f => ({ ...f, description: e.target.value }))} placeholder="What did you do and what was the impact?" />
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                <div>
                  <label className="form-label">Category</label>
                  <select className="form-select" value={form.category} onChange={e => setForm(f => ({ ...f, category: e.target.value as ContributionCategory }))}>
                    {CATEGORIES.map(c => <option key={c}>{c}</option>)}
                  </select>
                </div>
                <div>
                  <label className="form-label">Impact Level</label>
                  <select className="form-select" value={form.impactLevel} onChange={e => setForm(f => ({ ...f, impactLevel: e.target.value as any }))}>
                    {["Low","Medium","High","Critical"].map(v => <option key={v}>{v}</option>)}
                  </select>
                </div>
              </div>
              <div>
                <label className="form-label">Type</label>
                <select className="form-select" value={form.type} onChange={e => setForm(f => ({ ...f, type: e.target.value as any }))}>
                  {["Self-initiated","Committed","Assigned"].map(v => <option key={v}>{v}</option>)}
                </select>
              </div>
              <div>
                <label className="form-label">Tags (comma-separated)</label>
                <input className="form-input" value={form.tags} onChange={e => setForm(f => ({ ...f, tags: e.target.value }))} placeholder="DevOps, React, Automation" />
              </div>
              {formError && <p className="form-error">{formError}</p>}
              <div style={{ display: "flex", justifyContent: "flex-end", gap: 10, paddingTop: 8, borderTop: "1px solid var(--border-light)" }}>
                <button className="btn-ghost" onClick={() => setShowForm(false)}>Cancel</button>
                <button className="btn-primary" onClick={handleSubmit}><TrendingUp size={14} /> Submit</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
