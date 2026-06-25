"use client";
import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { RootState } from "../../../store";
import { updateTrainingProgress, addToast } from "../../../store/hrmsSlice";
import { GraduationCap, Award, Play, FileText, CheckSquare, Zap, Clock, ChevronDown, ChevronUp, AlertCircle, CheckCircle2, BookOpen, Filter } from "lucide-react";

const CATEGORY_COLOR: Record<string, string> = {
  "Compliance":   "badge-red",
  "Technical":    "badge-blue",
  "Orientation":  "badge-teal",
  "Soft Skills":  "badge-purple",
  "Product":      "badge-orange",
};
const CONTENT_ICON: Record<string, React.ReactNode> = {
  "Video":       <Play size={12} />,
  "Document":    <FileText size={12} />,
  "Quiz":        <CheckSquare size={12} />,
  "Interactive": <Zap size={12} />,
};

export default function TrainingPage() {
  const dispatch = useDispatch();
  const training = useSelector((s: RootState) => s.hrms.training);
  const [tab, setTab] = useState<"all"|"inprogress"|"completed"|"mandatory">("all");
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});
  const [search, setSearch] = useState("");

  const completedCount = training.filter(t => t.status === "Completed").length;
  const inProgress = training.filter(t => t.status === "In Progress").length;
  const mandatory = training.filter(t => t.mandatory && t.status !== "Completed").length;
  const certificates = training.filter(t => t.certificateEarned).length;
  const overallProgress = Math.round(training.reduce((s, t) => s + t.progress, 0) / (training.length || 1));

  const filtered = training.filter(t => {
    const matchSearch = !search || t.title.toLowerCase().includes(search.toLowerCase()) || t.category.toLowerCase().includes(search.toLowerCase());
    if (!matchSearch) return false;
    if (tab === "inprogress") return t.status === "In Progress";
    if (tab === "completed") return t.status === "Completed";
    if (tab === "mandatory") return t.mandatory;
    return true;
  });

  function handleMarkComplete(id: string) {
    dispatch(updateTrainingProgress({ id, progress: 100, status: "Completed" }));
    dispatch(addToast({ message: "Module marked complete! 🎓", type: "success" }));
  }
  function handleProgress(id: string, p: number) {
    dispatch(updateTrainingProgress({ id, progress: p, status: p === 100 ? "Completed" : "In Progress" }));
  }

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 animate-fade-up">
        <div>
          <h1 style={{ fontSize: "1.5rem", fontWeight: 800, color: "var(--text-primary)", letterSpacing: "-0.02em" }}>Training & Learning</h1>
          <p style={{ color: "var(--text-muted)", fontSize: "0.85rem", marginTop: 2 }}>Your learning journey and certifications</p>
        </div>
        {mandatory > 0 && (
          <div className="flex items-center gap-2 px-4 py-2 rounded-xl" style={{ background: "var(--danger-light)", border: "1px solid rgba(239,68,68,0.2)" }}>
            <AlertCircle size={16} style={{ color: "var(--danger)" }} />
            <span style={{ fontSize: "0.82rem", fontWeight: 600, color: "#991B1B" }}>{mandatory} mandatory due</span>
          </div>
        )}
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 animate-fade-up-1">
        {[
          { label: "Total Modules", value: training.length, color: "var(--primary)", icon: <BookOpen size={16} /> },
          { label: "Completed", value: completedCount, color: "var(--success)", icon: <CheckCircle2 size={16} /> },
          { label: "In Progress", value: inProgress, color: "var(--accent)", icon: <Clock size={16} /> },
          { label: "Certificates", value: certificates, color: "var(--warning)", icon: <Award size={16} /> },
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

      {/* Overall Progress */}
      <div className="card p-5 animate-fade-up-2">
        <div className="flex items-center justify-between mb-3">
          <p style={{ fontWeight: 700, color: "var(--text-primary)" }}>Overall Completion</p>
          <span style={{ fontWeight: 800, fontSize: "1.1rem", color: "var(--primary)" }}>{overallProgress}%</span>
        </div>
        <div className="progress-bar">
          <div className="progress-bar-fill" style={{ width: `${overallProgress}%` }} />
        </div>
        <p style={{ fontSize: "0.78rem", color: "var(--text-muted)", marginTop: 8 }}>
          {completedCount} of {training.length} modules completed
        </p>
      </div>

      {/* Search + Tabs */}
      <div className="flex flex-wrap items-center gap-3 animate-fade-up-3">
        <div style={{ position: "relative", flex: 1, minWidth: 200 }}>
          <Filter size={14} style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)", color: "var(--text-muted)" }} />
          <input
            className="form-input"
            style={{ paddingLeft: 36 }}
            placeholder="Search modules…"
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>
        <div className="tab-bar" style={{ flex: "none" }}>
          {[["all","All"],["inprogress","In Progress"],["completed","Completed"],["mandatory","Mandatory"]].map(([v,l]) => (
            <button key={v} className={`tab-item ${tab === v ? "active" : ""}`} onClick={() => setTab(v as any)}>{l}</button>
          ))}
        </div>
      </div>

      {/* Module List */}
      <div className="space-y-4">
        {filtered.map(mod => (
          <div key={mod.id} className="card animate-fade-up">
            <div className="p-5">
              <div className="flex items-start gap-4">
                {/* Icon */}
                <div style={{ width: 48, height: 48, borderRadius: 12, background: mod.status === "Completed" ? "var(--success-light)" : "var(--primary-50)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  <GraduationCap size={22} style={{ color: mod.status === "Completed" ? "var(--success)" : "var(--primary)" }} />
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div className="flex items-start justify-between gap-2 flex-wrap mb-1">
                    <div>
                      <p style={{ fontWeight: 700, color: "var(--text-primary)", fontSize: "0.95rem" }}>{mod.title}</p>
                      <div style={{ display: "flex", gap: 6, alignItems: "center", flexWrap: "wrap", marginTop: 4 }}>
                        <span className={`badge ${CATEGORY_COLOR[mod.category] || "badge-slate"}`}>{mod.category}</span>
                        <span style={{ fontSize: "0.75rem", color: "var(--text-muted)" }}><Clock size={11} style={{ display: "inline", verticalAlign: "middle", marginRight: 3 }} />{mod.duration}</span>
                        {mod.mandatory && <span className="badge badge-red">Mandatory</span>}
                        {mod.dueDate && <span style={{ fontSize: "0.75rem", color: "var(--danger)" }}>Due {mod.dueDate}</span>}
                      </div>
                    </div>
                    <div className="flex items-center gap-2 flex-shrink-0">
                      {mod.certificateEarned && <span className="badge badge-yellow"><Award size={10} /> Certified</span>}
                      <span className={`badge ${mod.status === "Completed" ? "badge-green" : mod.status === "In Progress" ? "badge-blue" : "badge-slate"}`}>
                        {mod.status}
                      </span>
                    </div>
                  </div>
                  <p style={{ fontSize: "0.82rem", color: "var(--text-secondary)", lineHeight: 1.5, marginTop: 8 }}>{mod.description}</p>

                  {/* Progress bar */}
                  <div style={{ marginTop: 12 }}>
                    <div className="flex items-center justify-between mb-1">
                      <span style={{ fontSize: "0.75rem", color: "var(--text-muted)" }}>Progress</span>
                      <span style={{ fontSize: "0.75rem", fontWeight: 700, color: "var(--primary)" }}>{mod.progress}%</span>
                    </div>
                    <div className="progress-bar">
                      <div className="progress-bar-fill" style={{ width: `${mod.progress}%` }} />
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-2 mt-4 flex-wrap">
                    {mod.status !== "Completed" && (
                      <>
                        {[25,50,75,100].filter(v => v > mod.progress).slice(0,2).map(v => (
                          <button key={v} className="btn-ghost" style={{ height: 30, padding: "0 12px", fontSize: "0.75rem" }} onClick={() => handleProgress(mod.id, v)}>
                            Set {v}%
                          </button>
                        ))}
                        <button className="btn-primary" style={{ height: 30, padding: "0 14px", fontSize: "0.78rem" }} onClick={() => handleMarkComplete(mod.id)}>
                          <CheckCircle2 size={13} /> Mark Complete
                        </button>
                      </>
                    )}
                    {mod.status === "Completed" && (
                      <div className="flex items-center gap-2">
                        <CheckCircle2 size={16} style={{ color: "var(--success)" }} />
                        <span style={{ fontSize: "0.82rem", color: "var(--success)", fontWeight: 600 }}>Completed!</span>
                        {mod.certificateEarned && <span style={{ fontSize: "0.78rem", color: "var(--primary)", fontWeight: 600, textDecoration: "underline", cursor: "pointer" }}>Download Certificate</span>}
                      </div>
                    )}
                    <button
                      className="btn-ghost"
                      style={{ height: 30, padding: "0 10px", fontSize: "0.75rem", marginLeft: "auto" }}
                      onClick={() => setExpanded(p => ({ ...p, [mod.id]: !p[mod.id] }))}
                    >
                      {expanded[mod.id] ? <><ChevronUp size={13} /> Hide</> : <><ChevronDown size={13} /> Content ({mod.contentItems.length})</>}
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Content items */}
            {expanded[mod.id] && (
              <div style={{ borderTop: "1px solid var(--border-light)", padding: "12px 20px", background: "var(--bg-muted)", borderRadius: "0 0 12px 12px" }}>
                <p style={{ fontSize: "0.78rem", fontWeight: 700, color: "var(--text-muted)", marginBottom: 10, textTransform: "uppercase", letterSpacing: "0.05em" }}>Course Content</p>
                <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                  {mod.contentItems.map(item => (
                    <div key={item.id} className="flex items-center gap-3 p-2.5 rounded-lg" style={{ background: "white" }}>
                      <div style={{ width: 28, height: 28, borderRadius: 8, background: item.completed ? "var(--success-light)" : "var(--primary-50)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                        <span style={{ color: item.completed ? "var(--success)" : "var(--primary)" }}>{CONTENT_ICON[item.type]}</span>
                      </div>
                      <span style={{ fontSize: "0.83rem", color: "var(--text-primary)", flex: 1, textDecoration: item.completed ? "line-through" : "none", opacity: item.completed ? 0.6 : 1 }}>{item.title}</span>
                      <span style={{ fontSize: "0.72rem", color: "var(--text-muted)" }}>{item.duration}</span>
                      {item.completed && <CheckCircle2 size={14} style={{ color: "var(--success)", flexShrink: 0 }} />}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        ))}

        {filtered.length === 0 && (
          <div className="card p-12 flex flex-col items-center gap-3">
            <GraduationCap size={40} style={{ color: "var(--text-muted)", opacity: 0.4 }} />
            <p style={{ color: "var(--text-muted)", fontSize: "0.875rem" }}>No modules found</p>
          </div>
        )}
      </div>
    </div>
  );
}