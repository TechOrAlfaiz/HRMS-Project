"use client";
import { useSelector, useDispatch } from "react-redux";
import { useState } from "react";
import { RootState } from "../../../store";
import { uploadDocument, verifyDocument, rejectDocument, addToast } from "../../../store/hrmsSlice";
import { FileText, Upload, CheckCircle2, XCircle, AlertCircle, Clock, Plus, X, Search } from "lucide-react";

export default function DocumentsPage() {
  const dispatch = useDispatch();
  const user = useSelector((s: RootState) => s.auth.user);
  const { documents } = useSelector((s: RootState) => s.hrms);
  const role = user?.role ?? "employee";
  const [showUpload, setShowUpload] = useState(false);
  const [filter, setFilter] = useState("All");
  const [rejectingId, setRejectingId] = useState<string | null>(null);
  const [rejectReason, setRejectReason] = useState("");
  const [uploadName, setUploadName] = useState("");
  const [uploadCategory, setUploadCategory] = useState("Identity");
  const [uploadType, setUploadType] = useState("PDF");

  const categories = ["All", "Identity", "Employment", "Work Authorization", "Tax", "Education", "Other"];
  const filtered = filter === "All" ? documents : documents.filter((d) => d.category === filter);
  const statusIcon = { Missing: <AlertCircle size={16} style={{ color: "var(--warning)" }} />, Uploaded: <Clock size={16} style={{ color: "var(--info)" }} />, Verified: <CheckCircle2 size={16} style={{ color: "var(--success)" }} />, Rejected: <XCircle size={16} style={{ color: "var(--danger)" }} /> };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between animate-fade-up">
        <div><h1 style={{ fontSize: "1.5rem", fontWeight: 800, letterSpacing: "-0.02em" }}>Documents</h1><p style={{ color: "var(--text-muted)", fontSize: "0.85rem", marginTop: 2 }}>Manage your identity and employment documents</p></div>
        <button className="btn-primary" onClick={() => setShowUpload(true)}><Upload size={16} /> Upload</button>
      </div>

      {/* Category Filter */}
      <div className="flex gap-2 overflow-x-auto pb-1 animate-fade-up-1">
        {categories.map((c) => (
          <button key={c} className={`badge ${filter === c ? "badge-teal" : "badge-slate"}`} style={{ cursor: "pointer", whiteSpace: "nowrap" }} onClick={() => setFilter(c)}>{c}</button>
        ))}
      </div>

      {/* Document List */}
      <div className="space-y-3 animate-fade-up-2">
        {filtered.map((doc) => (
          <div key={doc.id} className="card p-4">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0" style={{ background: "var(--primary-50)" }}>
                <FileText size={20} style={{ color: "var(--primary)" }} />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <p style={{ fontWeight: 600, fontSize: "0.9rem" }}>{doc.name}</p>
                  <span className={`badge ${doc.status === "Verified" ? "badge-green" : doc.status === "Rejected" ? "badge-red" : doc.status === "Missing" ? "badge-yellow" : "badge-blue"}`}>{doc.status}</span>
                </div>
                <p style={{ fontSize: "0.75rem", color: "var(--text-muted)", marginTop: 2 }}>{doc.category} • {doc.type} {doc.fileSize && `• ${doc.fileSize}`}</p>
                {doc.uploadDate && <p style={{ fontSize: "0.7rem", color: "var(--text-muted)", marginTop: 2 }}>Uploaded: {doc.uploadDate}</p>}
                {doc.expiryDate && <p style={{ fontSize: "0.7rem", color: "var(--warning)", marginTop: 2 }}>Expires: {doc.expiryDate}</p>}
                {doc.rejectionReason && <p style={{ fontSize: "0.75rem", color: "var(--danger)", marginTop: 4, padding: "4px 8px", background: "var(--danger-light)", borderRadius: 6 }}>⚠ {doc.rejectionReason}</p>}

                {/* HR Actions */}
                {role === "hr" && doc.status === "Uploaded" && (
                  <div className="flex gap-2 mt-3">
                    <button className="btn-primary" style={{ height: 30, fontSize: "0.75rem" }} onClick={() => { dispatch(verifyDocument(doc.id)); dispatch(addToast({ message: `${doc.name} verified`, type: "success" })); }}><CheckCircle2 size={12} /> Verify</button>
                    {rejectingId === doc.id ? (
                      <div className="flex gap-2 flex-1">
                        <input className="form-input" style={{ height: 30, fontSize: "0.75rem" }} placeholder="Reason..." value={rejectReason} onChange={(e) => setRejectReason(e.target.value)} />
                        <button className="btn-danger" style={{ height: 30, fontSize: "0.75rem" }} onClick={() => { if (rejectReason.trim()) { dispatch(rejectDocument({ id: doc.id, reason: rejectReason })); dispatch(addToast({ message: `${doc.name} rejected`, type: "error" })); setRejectingId(null); setRejectReason(""); } }}>Reject</button>
                      </div>
                    ) : (
                      <button className="btn-ghost" style={{ height: 30, fontSize: "0.75rem", color: "var(--danger)" }} onClick={() => setRejectingId(doc.id)}><XCircle size={12} /> Reject</button>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Upload Modal */}
      {showUpload && (
        <div className="modal-overlay" onClick={() => setShowUpload(false)}>
          <div className="modal-content p-6" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-5"><h2 style={{ fontWeight: 700 }}>Upload Document</h2><button onClick={() => setShowUpload(false)} style={{ background: "none", border: "none", cursor: "pointer" }}><X size={20} /></button></div>
            <div className="space-y-4">
              <div><label className="form-label">Category</label><select className="form-select" value={uploadCategory} onChange={(e) => setUploadCategory(e.target.value)}>{categories.filter(c => c !== "All").map(c => <option key={c} value={c}>{c}</option>)}</select></div>
              <div><label className="form-label">Document Name</label><input className="form-input" value={uploadName} onChange={(e) => setUploadName(e.target.value)} placeholder="e.g. Passport Copy" /></div>
              <div className="p-8 border-2 border-dashed rounded-xl text-center" style={{ borderColor: "var(--border-medium)" }}>
                <Upload size={32} style={{ color: "var(--text-muted)", margin: "0 auto 8px" }} />
                <p style={{ fontSize: "0.85rem", color: "var(--text-muted)" }}>Click to upload or drag & drop</p>
                <p style={{ fontSize: "0.7rem", color: "var(--text-muted)" }}>PDF, JPG, PNG up to 10MB</p>
              </div>
              <button className="btn-primary w-full" onClick={() => { if (!uploadName.trim()) return; dispatch(uploadDocument({ name: uploadName, category: uploadCategory, type: uploadType })); dispatch(addToast({ message: "Document uploaded!", type: "success" })); setShowUpload(false); setUploadName(""); }}>Upload Document</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}