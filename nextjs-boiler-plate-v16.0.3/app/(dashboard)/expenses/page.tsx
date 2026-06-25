"use client";
import { useSelector, useDispatch } from "react-redux";
import { useState } from "react";
import { RootState } from "../../../store";
import { submitExpense, approveExpense, rejectExpense, addToast } from "../../../store/hrmsSlice";
import { formatCurrency } from "../../../lib/utils";
import { Receipt, Plus, Check, X, AlertCircle, FileText, DollarSign, TrendingUp, Clock } from "lucide-react";

export default function ExpensesPage() {
  const dispatch = useDispatch();
  const user = useSelector((s: RootState) => s.auth.user);
  const { expenses } = useSelector((s: RootState) => s.hrms);
  const role = user?.role ?? "employee";
  const [tab, setTab] = useState<"my" | "approvals">("my");
  const [showForm, setShowForm] = useState(false);
  const [formCat, setFormCat] = useState("Travel");
  const [formAmt, setFormAmt] = useState("");
  const [formCur, setFormCur] = useState<"INR" | "USD">("INR");
  const [formDesc, setFormDesc] = useState("");
  const [formDate, setFormDate] = useState("");
  const [formError, setFormError] = useState("");

  const myExpenses = expenses.filter((e) => e.employeeId === user?.id || e.employeeName === user?.name);
  const pendingApprovals = expenses.filter((e) => (e.status === "pending-approval" || e.status === "submitted") && e.employeeName !== user?.name);
  const totalClaimed = myExpenses.reduce((a, e) => a + e.amount, 0);
  const totalApproved = myExpenses.filter(e => e.status === "approved" || e.status === "paid").reduce((a, e) => a + e.amount, 0);
  const totalPending = myExpenses.filter(e => e.status === "pending-approval" || e.status === "submitted").reduce((a, e) => a + e.amount, 0);

  function handleSubmit() {
    setFormError("");
    if (!formAmt || !formDesc.trim() || !formDate) { setFormError("All fields are required"); return; }
    dispatch(submitExpense({ category: formCat as any, amount: Number(formAmt), currency: formCur, description: formDesc, date: formDate, hasReceipt: true, employeeId: user?.id, employeeName: user?.name, isTaxable: false, policyCompliant: Number(formAmt) < 50000, submittedDate: new Date().toISOString().split("T")[0] } as any));
    dispatch(addToast({ message: "Expense submitted!", type: "success" }));
    setShowForm(false); setFormAmt(""); setFormDesc(""); setFormDate("");
  }

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between animate-fade-up">
        <div><h1 style={{ fontSize: "1.5rem", fontWeight: 800, letterSpacing: "-0.02em" }}>Expenses</h1><p style={{ color: "var(--text-muted)", fontSize: "0.85rem", marginTop: 2 }}>Track expense claims and reimbursements</p></div>
        <button className="btn-primary" onClick={() => setShowForm(true)}><Plus size={16} /> New Expense</button>
      </div>

      {(role === "manager" || role === "hr" || role === "admin") && (
        <div className="tab-bar"><button className={`tab-item ${tab === "my" ? "active" : ""}`} onClick={() => setTab("my")}>My Claims</button><button className={`tab-item ${tab === "approvals" ? "active" : ""}`} onClick={() => setTab("approvals")}>Approvals ({pendingApprovals.length})</button></div>
      )}

      {tab === "my" ? (
        <>
          {/* Reimbursement Tracker */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 animate-fade-up-1">
            <div className="card p-4"><DollarSign size={16} style={{ color: "var(--primary)", marginBottom: 6 }} /><p className="section-label" style={{ margin: 0 }}>Claimed</p><p className="stat-number teal" style={{ fontSize: "1rem", marginTop: 4 }}>{formatCurrency(totalClaimed, "INR")}</p></div>
            <div className="card p-4"><Check size={16} style={{ color: "var(--success)", marginBottom: 6 }} /><p className="section-label" style={{ margin: 0 }}>Approved</p><p className="stat-number" style={{ fontSize: "1rem", marginTop: 4, color: "var(--success)" }}>{formatCurrency(totalApproved, "INR")}</p></div>
            <div className="card p-4"><Clock size={16} style={{ color: "var(--warning)", marginBottom: 6 }} /><p className="section-label" style={{ margin: 0 }}>Pending</p><p className="stat-number" style={{ fontSize: "1rem", marginTop: 4, color: "var(--warning)" }}>{formatCurrency(totalPending, "INR")}</p></div>
            <div className="card p-4"><TrendingUp size={16} style={{ color: "var(--accent)", marginBottom: 6 }} /><p className="section-label" style={{ margin: 0 }}>Paid</p><p className="stat-number orange" style={{ fontSize: "1rem", marginTop: 4 }}>{formatCurrency(myExpenses.filter(e => e.status === "paid").reduce((a, e) => a + e.amount, 0), "INR")}</p></div>
          </div>

          {/* Claims List */}
          <div className="space-y-3 animate-fade-up-2">
            {myExpenses.map((e) => (
              <div key={e.id} className="card p-4">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2"><span className="badge badge-teal">{e.category}</span><span className={`badge ${e.status === "paid" ? "badge-green" : e.status === "approved" ? "badge-blue" : e.status === "rejected" ? "badge-red" : e.status === "draft" ? "badge-slate" : "badge-yellow"}`}>{e.status}</span></div>
                  <span style={{ fontWeight: 700, fontSize: "0.9rem" }}>{formatCurrency(e.amount, e.currency)}</span>
                </div>
                <p style={{ fontSize: "0.85rem" }}>{e.description}</p>
                <div className="flex items-center gap-3 mt-2"><span style={{ fontSize: "0.75rem", color: "var(--text-muted)" }}>{e.date}</span>{e.hasReceipt && <span style={{ fontSize: "0.7rem", color: "var(--success)" }}>📎 Receipt</span>}{!e.policyCompliant && <span style={{ fontSize: "0.7rem", color: "var(--warning)" }}>⚠️ Exceeds policy</span>}</div>
                {e.rejectionComment && <p style={{ fontSize: "0.75rem", color: "var(--danger)", marginTop: 4 }}>Rejection: {e.rejectionComment}</p>}
              </div>
            ))}
          </div>
        </>
      ) : (
        <div className="space-y-3 animate-fade-up-1">
          {pendingApprovals.length === 0 ? <div className="card p-8 text-center"><Check size={40} style={{ color: "var(--success)", margin: "0 auto 12px" }} /><p style={{ color: "var(--text-muted)" }}>No pending approvals</p></div> :
          pendingApprovals.map((e) => (
            <div key={e.id} className="card p-4">
              <div className="flex items-center justify-between mb-2"><span style={{ fontWeight: 600 }}>{e.employeeName}</span><span style={{ fontWeight: 700 }}>{formatCurrency(e.amount, e.currency)}</span></div>
              <p style={{ fontSize: "0.85rem" }}>{e.description}</p><div className="flex items-center gap-2 mt-2"><span className="badge badge-teal">{e.category}</span><span style={{ fontSize: "0.75rem", color: "var(--text-muted)" }}>{e.date}</span></div>
              <div className="flex gap-2 mt-3">
                <button className="btn-primary" style={{ height: 34, fontSize: "0.8rem" }} onClick={() => { dispatch(approveExpense({ id: e.id })); dispatch(addToast({ message: "Expense approved", type: "success" })); }}><Check size={14} /> Approve</button>
                <button className="btn-ghost" style={{ height: 34, fontSize: "0.8rem", color: "var(--danger)" }} onClick={() => { dispatch(rejectExpense({ id: e.id, comment: "Policy violation" })); dispatch(addToast({ message: "Expense rejected", type: "info" })); }}><X size={14} /> Reject</button>
              </div>
            </div>
          ))}
        </div>
      )}

      {showForm && (
        <div className="modal-overlay" onClick={() => setShowForm(false)}>
          <div className="modal-content p-6" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-5"><h2 style={{ fontWeight: 700 }}>New Expense</h2><button onClick={() => setShowForm(false)} style={{ background: "none", border: "none", cursor: "pointer" }}><X size={20} /></button></div>
            <div className="space-y-4">
              <div><label className="form-label">Category</label><select className="form-select" value={formCat} onChange={(e) => setFormCat(e.target.value)}>{["Travel", "Food", "Accommodation", "Communication", "Medical", "Office Supplies", "Other"].map(c => <option key={c}>{c}</option>)}</select></div>
              <div className="grid grid-cols-2 gap-3">
                <div><label className="form-label">Amount</label><input className="form-input" type="number" value={formAmt} onChange={(e) => setFormAmt(e.target.value)} placeholder="0" /></div>
                <div><label className="form-label">Currency</label><select className="form-select" value={formCur} onChange={(e) => setFormCur(e.target.value as any)}><option>INR</option><option>USD</option></select></div>
              </div>
              <div><label className="form-label">Description</label><textarea className="form-textarea" rows={2} value={formDesc} onChange={(e) => setFormDesc(e.target.value)} placeholder="Describe the expense..." /></div>
              <div><label className="form-label">Date</label><input type="date" className="form-input" value={formDate} onChange={(e) => setFormDate(e.target.value)} /></div>
              {Number(formAmt) > 50000 && <p style={{ fontSize: "0.8rem", color: "var(--warning)", display: "flex", alignItems: "center", gap: 6 }}><AlertCircle size={14} /> Exceeds policy limit ⚠️</p>}
              {Number(formAmt) > 0 && Number(formAmt) <= 50000 && <p style={{ fontSize: "0.8rem", color: "var(--success)", display: "flex", alignItems: "center", gap: 6 }}><Check size={14} /> Within limit ✅</p>}
              {formError && <p className="form-error"><AlertCircle size={14} /> {formError}</p>}
              <button className="btn-primary w-full" onClick={handleSubmit}>Submit Expense</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
