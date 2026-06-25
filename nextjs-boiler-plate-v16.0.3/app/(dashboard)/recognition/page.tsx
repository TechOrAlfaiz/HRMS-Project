"use client";
import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { RootState } from "../../../store";
import { likeRecognition, addRecognitionComment, sendRecognition, addToast } from "../../../store/hrmsSlice";
import { Heart, MessageCircle, Send, Trophy, Star, Zap, Users, Target, Award, Plus, X, Filter } from "lucide-react";

const CATEGORY_COLORS: Record<string, string> = {
  "Excellence":      "badge-teal",
  "Team Player":     "badge-blue",
  "Innovation":      "badge-orange",
  "Leadership":      "badge-purple",
  "Customer Focus":  "badge-green",
};
const CATEGORY_ICON: Record<string, React.ReactNode> = {
  "Excellence":     <Star size={12} />,
  "Team Player":    <Users size={12} />,
  "Innovation":     <Zap size={12} />,
  "Leadership":     <Target size={12} />,
  "Customer Focus": <Award size={12} />,
};

function timeSince(ts: string) {
  const d = Math.floor((Date.now() - new Date(ts).getTime()) / 1000);
  if (d < 60) return `${d}s ago`;
  if (d < 3600) return `${Math.floor(d/60)}m ago`;
  if (d < 86400) return `${Math.floor(d/3600)}h ago`;
  return `${Math.floor(d/86400)}d ago`;
}

function Avatar({ gradient, name, size = 40 }: { gradient: string; name: string; size?: number }) {
  return (
    <div style={{ width: size, height: size, borderRadius: 12, background: gradient, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, color: "white", fontSize: size * 0.35, flexShrink: 0 }}>
      {name.charAt(0).toUpperCase()}
    </div>
  );
}

export default function RecognitionPage() {
  const dispatch = useDispatch();
  const user = useSelector((s: RootState) => s.auth.user);
  const recognitions = useSelector((s: RootState) => s.hrms.recognitions);

  const [filter, setFilter] = useState("All");
  const [expandedComments, setExpandedComments] = useState<Record<string, boolean>>({});
  const [commentInputs, setCommentInputs] = useState<Record<string, string>>({});
  const [showForm, setShowForm] = useState(false);

  // Give Recognition form state
  const [recipient, setRecipient] = useState("");
  const [category, setCategory] = useState("Excellence");
  const [message, setMessage] = useState("");
  const [formError, setFormError] = useState("");

  const categories = ["All", "Excellence", "Team Player", "Innovation", "Leadership", "Customer Focus"];
  const filtered = filter === "All" ? recognitions : recognitions.filter(r => r.category === filter);

  const totalLikes = recognitions.reduce((s, r) => s + r.likes, 0);
  const myRecognitions = recognitions.filter(r => r.recipientName === user?.name).length;

  function handleLike(id: string) {
    dispatch(likeRecognition(id));
  }
  function handleComment(id: string) {
    const text = commentInputs[id]?.trim();
    if (!text) return;
    dispatch(addRecognitionComment({ id, comment: text, author: user?.name || "You" }));
    setCommentInputs(p => ({ ...p, [id]: "" }));
  }
  function handleGive() {
    setFormError("");
    if (!recipient.trim()) { setFormError("Recipient name is required"); return; }
    if (!message.trim()) { setFormError("Message is required"); return; }
    dispatch(sendRecognition({
      senderName: user?.name || "You",
      senderAvatar: "linear-gradient(135deg,#0D9488,#14B8A6)",
      recipientName: recipient.trim(),
      recipientAvatar: "linear-gradient(135deg,#6366F1,#818CF8)",
      category: category as any,
      message: message.trim(),
      visibility: "Public",
    }));
    dispatch(addToast({ message: `Recognition sent to ${recipient}! 🏆`, type: "success" }));
    setShowForm(false);
    setRecipient(""); setMessage(""); setCategory("Excellence");
  }

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 animate-fade-up">
        <div>
          <h1 style={{ fontSize: "1.5rem", fontWeight: 800, color: "var(--text-primary)", letterSpacing: "-0.02em" }}>Recognition Wall 🏆</h1>
          <p style={{ color: "var(--text-muted)", fontSize: "0.85rem", marginTop: 2 }}>Celebrate achievements and milestones</p>
        </div>
        <button className="btn-primary" onClick={() => setShowForm(true)}>
          <Plus size={16} /> Give Recognition
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 animate-fade-up-1">
        {[
          { label: "Total Posts", value: recognitions.length, color: "var(--primary)", icon: <Trophy size={16} /> },
          { label: "Total Likes", value: totalLikes, color: "var(--danger)", icon: <Heart size={16} /> },
          { label: "My Kudos", value: myRecognitions, color: "var(--accent)", icon: <Star size={16} /> },
          { label: "Categories", value: 5, color: "var(--info)", icon: <Award size={16} /> },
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

      {/* Category Filter */}
      <div className="tab-bar animate-fade-up-2" style={{ overflowX: "auto" }}>
        {categories.map(c => (
          <button key={c} className={`tab-item ${filter === c ? "active" : ""}`} onClick={() => setFilter(c)} style={{ whiteSpace: "nowrap" }}>{c}</button>
        ))}
      </div>

      {/* Feed */}
      <div className="space-y-4 animate-fade-up-3">
        {filtered.map(rec => (
          <div key={rec.id} className="card p-5">
            {/* Card header */}
            <div className="flex items-start justify-between gap-3 mb-4">
              <div className="flex items-center gap-3 flex-1 flex-wrap">
                <Avatar gradient={rec.senderAvatar} name={rec.senderName} />
                <div style={{ fontSize: "0.875rem" }}>
                  <span style={{ fontWeight: 700, color: "var(--text-primary)" }}>{rec.senderName}</span>
                  <span style={{ color: "var(--text-muted)" }}> gave kudos to </span>
                  <span style={{ fontWeight: 700, color: "var(--primary)" }}>{rec.recipientName}</span>
                </div>
                <Avatar gradient={rec.recipientAvatar} name={rec.recipientName} size={32} />
              </div>
              <div className="flex flex-col items-end gap-1 flex-shrink-0">
                <span className={`badge ${CATEGORY_COLORS[rec.category] || "badge-slate"}`}>
                  {CATEGORY_ICON[rec.category]} {rec.category}
                </span>
                <span style={{ fontSize: "0.72rem", color: "var(--text-muted)" }}>{timeSince(rec.timestamp)}</span>
              </div>
            </div>

            {/* Message */}
            <p style={{ fontSize: "0.9rem", color: "var(--text-secondary)", lineHeight: 1.6, padding: "12px 16px", background: "var(--bg-muted)", borderRadius: 10, borderLeft: "3px solid var(--primary)" }}>
              {rec.message}
            </p>

            {/* Actions */}
            <div className="flex items-center gap-4 mt-4">
              <button
                onClick={() => handleLike(rec.id)}
                style={{ display: "flex", alignItems: "center", gap: 6, fontSize: "0.8rem", fontWeight: 600, color: rec.likedByMe ? "var(--danger)" : "var(--text-muted)", background: "none", border: "none", cursor: "pointer", padding: "6px 10px", borderRadius: 8, transition: "all 0.2s" }}
              >
                <Heart size={16} fill={rec.likedByMe ? "currentColor" : "none"} />
                {rec.likes}
              </button>
              <button
                onClick={() => setExpandedComments(p => ({ ...p, [rec.id]: !p[rec.id] }))}
                style={{ display: "flex", alignItems: "center", gap: 6, fontSize: "0.8rem", fontWeight: 600, color: "var(--text-muted)", background: "none", border: "none", cursor: "pointer", padding: "6px 10px", borderRadius: 8, transition: "all 0.2s" }}
              >
                <MessageCircle size={16} />
                {rec.comments.length}
              </button>
              {rec.visibility === "Private" && <span className="badge badge-slate" style={{ fontSize: "0.65rem" }}>Private</span>}
            </div>

            {/* Comments */}
            {expandedComments[rec.id] && (
              <div style={{ marginTop: 12, paddingTop: 12, borderTop: "1px solid var(--border-light)" }}>
                {rec.comments.map(cmt => (
                  <div key={cmt.id} className="flex items-start gap-2 mb-3">
                    <div style={{ width: 28, height: 28, borderRadius: 8, background: "var(--primary-100)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "0.65rem", fontWeight: 700, color: "var(--primary)", flexShrink: 0 }}>
                      {cmt.author.charAt(0)}
                    </div>
                    <div style={{ background: "var(--bg-muted)", borderRadius: 10, padding: "8px 12px", flex: 1 }}>
                      <p style={{ fontSize: "0.78rem", fontWeight: 600, color: "var(--text-primary)" }}>{cmt.author}</p>
                      <p style={{ fontSize: "0.8rem", color: "var(--text-secondary)", marginTop: 2 }}>{cmt.text}</p>
                    </div>
                  </div>
                ))}
                <div className="flex gap-2 mt-2">
                  <input
                    className="form-input"
                    style={{ height: 36, flex: 1 }}
                    placeholder="Add a comment…"
                    value={commentInputs[rec.id] || ""}
                    onChange={e => setCommentInputs(p => ({ ...p, [rec.id]: e.target.value }))}
                    onKeyDown={e => { if (e.key === "Enter") handleComment(rec.id); }}
                  />
                  <button className="btn-primary" style={{ height: 36, width: 36, padding: 0 }} onClick={() => handleComment(rec.id)}>
                    <Send size={14} />
                  </button>
                </div>
              </div>
            )}
          </div>
        ))}

        {filtered.length === 0 && (
          <div className="card p-12 flex flex-col items-center gap-3">
            <Trophy size={40} style={{ color: "var(--text-muted)", opacity: 0.4 }} />
            <p style={{ color: "var(--text-muted)", fontSize: "0.875rem" }}>No recognitions for this category yet</p>
            <button className="btn-primary" onClick={() => setShowForm(true)}><Plus size={14} /> Be the first!</button>
          </div>
        )}
      </div>

      {/* Give Recognition Modal */}
      {showForm && (
        <div className="modal-overlay" onClick={e => { if (e.target === e.currentTarget) setShowForm(false); }}>
          <div className="modal-content" style={{ maxWidth: 480 }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "20px 24px", borderBottom: "1px solid var(--border-light)" }}>
              <h2 style={{ fontWeight: 700, fontSize: "1.05rem", color: "var(--text-primary)" }}>🏆 Give Recognition</h2>
              <button className="btn-ghost" style={{ width: 32, height: 32, padding: 0, borderRadius: 8 }} onClick={() => setShowForm(false)}><X size={16} /></button>
            </div>
            <div style={{ padding: 24, display: "flex", flexDirection: "column", gap: 16 }}>
              <div>
                <label className="form-label">Recipient Name</label>
                <input className="form-input" value={recipient} onChange={e => setRecipient(e.target.value)} placeholder="Who deserves recognition?" />
              </div>
              <div>
                <label className="form-label">Category</label>
                <select className="form-select" value={category} onChange={e => setCategory(e.target.value)}>
                  {["Excellence","Team Player","Innovation","Leadership","Customer Focus"].map(c => <option key={c}>{c}</option>)}
                </select>
              </div>
              <div>
                <label className="form-label">Message</label>
                <textarea className="form-textarea" value={message} onChange={e => setMessage(e.target.value)} placeholder="What did they do that deserves recognition?" style={{ minHeight: 100 }} />
              </div>
              {formError && <p className="form-error">{formError}</p>}
              <div style={{ display: "flex", justifyContent: "flex-end", gap: 10, paddingTop: 8, borderTop: "1px solid var(--border-light)" }}>
                <button className="btn-ghost" onClick={() => setShowForm(false)}>Cancel</button>
                <button className="btn-primary" onClick={handleGive}><Send size={14} /> Send Kudos</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
