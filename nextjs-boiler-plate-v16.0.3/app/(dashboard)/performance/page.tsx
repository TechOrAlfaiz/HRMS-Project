"use client";
import { useState } from "react";
import { goals, performanceReviews, feedbackItems } from "../../../data/performance";
import { Target, Star, ChevronDown, ChevronUp, Plus, MessageSquare, TrendingUp, AlertTriangle } from "lucide-react";

export default function PerformancePage() {
  const [tab, setTab] = useState<"goals" | "reviews" | "feedback">("goals");
  const [expandedGoal, setExpandedGoal] = useState<string | null>(null);

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="animate-fade-up"><h1 style={{ fontSize: "1.5rem", fontWeight: 800, letterSpacing: "-0.02em" }}>Performance & Goals</h1><p style={{ color: "var(--text-muted)", fontSize: "0.85rem", marginTop: 2 }}>Track goals, reviews, and feedback</p></div>

      <div className="tab-bar animate-fade-up">
        <button className={`tab-item ${tab === "goals" ? "active" : ""}`} onClick={() => setTab("goals")}>Goals</button>
        <button className={`tab-item ${tab === "reviews" ? "active" : ""}`} onClick={() => setTab("reviews")}>Reviews</button>
        <button className={`tab-item ${tab === "feedback" ? "active" : ""}`} onClick={() => setTab("feedback")}>Feedback</button>
      </div>

      {tab === "goals" && (
        <div className="space-y-4 animate-fade-up-1">
          {goals.map((g: any) => (
            <div key={g.id} className="card p-5">
              <div className="flex items-start justify-between mb-3" style={{ cursor: "pointer" }} onClick={() => setExpandedGoal(expandedGoal === g.id ? null : g.id)}>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1 flex-wrap">
                    <span className={`badge ${g.category === "Individual" ? "badge-teal" : g.category === "Team" ? "badge-blue" : "badge-purple"}`}>{g.category}</span>
                    <span className="badge badge-slate">{g.type}</span>
                    <span className={`badge ${g.status === "On Track" ? "badge-green" : g.status === "At Risk" ? "badge-red" : g.status === "Completed" ? "badge-green" : "badge-yellow"}`}>{g.status}</span>
                  </div>
                  <p style={{ fontWeight: 700, fontSize: "0.95rem", marginTop: 4 }}>{g.title}</p>
                  <p style={{ fontSize: "0.8rem", color: "var(--text-muted)", marginTop: 4 }}>{g.description}</p>
                </div>
                <div className="text-right ml-3 flex-shrink-0">
                  <p style={{ fontSize: "0.7rem", color: "var(--text-muted)" }}>Weight: {g.weight}%</p>
                  {expandedGoal === g.id ? <ChevronUp size={16} style={{ color: "var(--text-muted)" }} /> : <ChevronDown size={16} style={{ color: "var(--text-muted)" }} />}
                </div>
              </div>

              <div className="flex items-center gap-3 mb-2"><div className="progress-bar flex-1"><div className={`progress-bar-fill ${g.status === "At Risk" ? "orange" : ""}`} style={{ width: `${g.progress}%` }} /></div><span style={{ fontSize: "0.8rem", fontWeight: 700, color: "var(--primary)" }}>{g.progress}%</span></div>
              <p style={{ fontSize: "0.7rem", color: "var(--text-muted)" }}>Due: {g.dueDate}</p>

              {expandedGoal === g.id && (
                <div className="mt-4 pt-4" style={{ borderTop: "1px solid var(--border-light)" }}>
                  <p style={{ fontWeight: 600, fontSize: "0.85rem", marginBottom: 8 }}>Key Results</p>
                  <div className="space-y-3">
                    {g.keyResults.map((kr: any) => (
                      <div key={kr.id} className="flex items-center gap-3 p-3 rounded-lg" style={{ background: "var(--bg-muted)" }}>
                        <input type="checkbox" checked={kr.completed} readOnly style={{ accentColor: "var(--primary)", width: 18, height: 18 }} />
                        <div className="flex-1">
                          <p style={{ fontSize: "0.85rem", fontWeight: 500, textDecoration: kr.completed ? "line-through" : "none", color: kr.completed ? "var(--text-muted)" : "var(--text-primary)" }}>{kr.title}</p>
                          <p style={{ fontSize: "0.7rem", color: "var(--text-muted)", marginTop: 2 }}>{kr.currentValue} / {kr.targetValue} {kr.unit}</p>
                        </div>
                        <div className="progress-bar" style={{ width: 80 }}><div className="progress-bar-fill" style={{ width: `${Math.min(100, (kr.currentValue / kr.targetValue) * 100)}%` }} /></div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {tab === "reviews" && (
        <div className="space-y-4 animate-fade-up-1">
          {performanceReviews.map((r: any) => (
            <div key={r.id} className="card p-5">
              <div className="flex items-center justify-between mb-3">
                <div><span className="badge badge-teal">{r.type}</span><p style={{ fontWeight: 700, marginTop: 6 }}>{r.period}</p><p style={{ fontSize: "0.75rem", color: "var(--text-muted)" }}>Reviewed by {r.reviewerName} • {r.date}</p></div>
                <div className="text-center"><p style={{ fontSize: "2rem", fontWeight: 800, color: "var(--primary)" }}>{r.overallRating}</p><p style={{ fontSize: "0.65rem", color: "var(--text-muted)" }}>/ {r.maxRating}</p></div>
              </div>

              {/* Category Ratings */}
              <div className="space-y-2 mb-4">
                {r.categories.map((c: any) => (
                  <div key={c.name} className="flex items-center gap-3">
                    <span style={{ fontSize: "0.8rem", width: 120, flexShrink: 0 }}>{c.name}</span>
                    <div className="progress-bar flex-1"><div className="progress-bar-fill" style={{ width: `${(c.rating / c.maxRating) * 100}%` }} /></div>
                    <span style={{ fontSize: "0.8rem", fontWeight: 600, width: 24, textAlign: "right" }}>{c.rating}</span>
                  </div>
                ))}
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div><p style={{ fontWeight: 600, fontSize: "0.85rem", color: "var(--success)", marginBottom: 6 }}>💪 Strengths</p>{r.strengths.map((s: string, i: number) => <p key={i} style={{ fontSize: "0.8rem", color: "var(--text-secondary)", marginBottom: 4 }}>• {s}</p>)}</div>
                <div><p style={{ fontWeight: 600, fontSize: "0.85rem", color: "var(--warning)", marginBottom: 6 }}>📈 Areas of Improvement</p>{r.areasOfImprovement.map((s: string, i: number) => <p key={i} style={{ fontSize: "0.8rem", color: "var(--text-secondary)", marginBottom: 4 }}>• {s}</p>)}</div>
              </div>

              <div className="mt-4 p-3 rounded-lg" style={{ background: "var(--bg-muted)" }}>
                <p style={{ fontSize: "0.8rem", fontWeight: 600 }}>Goals: {r.goalsAchieved}/{r.goalsTotal} achieved</p>
                <p style={{ fontSize: "0.8rem", color: "var(--text-muted)", marginTop: 4 }}>Recommendation: {r.recommendations}</p>
              </div>
              {r.employeeComments && <div className="mt-3 p-3 rounded-lg" style={{ background: "var(--primary-50)" }}><p style={{ fontSize: "0.75rem", fontWeight: 600, color: "var(--primary)" }}>My Response</p><p style={{ fontSize: "0.8rem", marginTop: 4 }}>{r.employeeComments}</p></div>}
            </div>
          ))}
        </div>
      )}

      {tab === "feedback" && (
        <div className="space-y-3 animate-fade-up-1">
          {feedbackItems.map((f: any) => (
            <div key={f.id} className="card p-4">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2"><span style={{ fontWeight: 600, fontSize: "0.9rem" }}>{f.from}</span><span className={`badge ${f.type === "Peer" ? "badge-blue" : f.type === "Manager" ? "badge-teal" : f.type === "Self" ? "badge-purple" : "badge-orange"}`}>{f.type}</span></div>
                {f.rating && <div className="flex items-center gap-1">{Array.from({ length: 5 }).map((_, i) => <Star key={i} size={14} fill={i < f.rating ? "var(--accent)" : "none"} color={i < f.rating ? "var(--accent)" : "var(--border-medium)"} />)}</div>}
              </div>
              <p style={{ fontSize: "0.85rem", color: "var(--text-secondary)" }}>{f.message}</p>
              <p style={{ fontSize: "0.7rem", color: "var(--text-muted)", marginTop: 6 }}>{f.date}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}