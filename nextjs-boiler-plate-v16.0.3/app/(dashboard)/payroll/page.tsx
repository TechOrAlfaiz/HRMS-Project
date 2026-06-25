"use client";
import { useSelector, useDispatch } from "react-redux";
import { useState } from "react";
import { RootState } from "../../../store";
import { formatCurrency } from "../../../lib/utils";
import { payslips, taxDocuments, complianceItems } from "../../../data/payroll";
import { processPayrollAsync, addToast } from "../../../store/hrmsSlice";
import { DollarSign, Download, FileText, Shield, ChevronDown, AlertTriangle, CheckCircle2, Clock as ClockIcon } from "lucide-react";

export default function PayrollPage() {
  const user = useSelector((s: RootState) => s.auth.user);
  const role = user?.role ?? "employee";
  const country = role === "hr" ? "IN" : "US";
  const [tab, setTab] = useState<"payslip" | "tax" | "compliance">("payslip");
  const [selectedMonth, setSelectedMonth] = useState(1);
  const [selectedYear, setSelectedYear] = useState(2024);
  const dispatch = useDispatch();

  const filteredPayslips = payslips.filter((p) => p.country === country);
  const currentPayslip = filteredPayslips.find((p) => p.month === selectedMonth && p.year === selectedYear) || filteredPayslips[0];
  const currency = country === "IN" ? "INR" : "USD";

  return (
    <div className="space-y-6 animate-fade-in print:space-y-0">
      <style>{`
        @media print {
          body * { visibility: hidden; }
          .payslip-print-section, .payslip-print-section * { visibility: visible; }
          .payslip-print-section { position: absolute; left: 0; top: 0; width: 100%; margin: 0; padding: 20px; box-shadow: none; border: none; }
          header, nav, .tab-bar, .print-hide { display: none !important; }
        }
      `}</style>
      <div className="animate-fade-up print-hide">
        <h1 style={{ fontSize: "1.5rem", fontWeight: 800, letterSpacing: "-0.02em" }}>Payroll & Compliance</h1>
        <p style={{ color: "var(--text-muted)", fontSize: "0.85rem", marginTop: 2 }}>View payslips, tax documents, and compliance status</p>
      </div>

      <div className="tab-bar animate-fade-up">
        <button className={`tab-item ${tab === "payslip" ? "active" : ""}`} onClick={() => setTab("payslip")}>Payslips</button>
        <button className={`tab-item ${tab === "tax" ? "active" : ""}`} onClick={() => setTab("tax")}>Tax Docs</button>
        {(role === "hr" || role === "admin") && <button className={`tab-item ${tab === "compliance" ? "active" : ""}`} onClick={() => setTab("compliance")}>Compliance</button>}
      </div>

      {tab === "payslip" && currentPayslip && (
        <>
          {/* Month Selector */}
          <div className="flex items-center gap-3 animate-fade-up-1">
            <select className="form-select" style={{ width: "auto" }} value={selectedMonth} onChange={(e) => setSelectedMonth(Number(e.target.value))}>
              {[1,2,3,4,5,6,7,8,9,10,11,12].map(m => <option key={m} value={m}>{new Date(2024, m-1).toLocaleString("default", { month: "long" })}</option>)}
            </select>
            <select className="form-select" style={{ width: "auto" }} value={selectedYear} onChange={(e) => setSelectedYear(Number(e.target.value))}>
              <option value={2024}>2024</option><option value={2023}>2023</option>
            </select>
            <span className={`badge ${currentPayslip.status === "paid" ? "badge-green" : currentPayslip.status === "approved" ? "badge-blue" : "badge-yellow"}`} style={{ marginLeft: "auto" }}>{currentPayslip.status}</span>
          </div>

          {/* Payslip Card */}
          <div className="card p-6 animate-fade-up-2 payslip-print-section">
            <div className="flex items-center justify-between mb-6" style={{ borderBottom: "2px solid var(--primary)", paddingBottom: 16 }}>
              <div>
                <p style={{ fontWeight: 800, fontSize: "1.1rem", color: "var(--primary)" }}>WorkFlow HRMS</p>
                <p style={{ fontSize: "0.8rem", color: "var(--text-muted)" }}>Pay Period: {currentPayslip.payPeriod}</p>
              </div>
              <div className="text-right">
                <p style={{ fontSize: "0.75rem", color: "var(--text-muted)" }}>Pay Date</p>
                <p style={{ fontWeight: 600, fontSize: "0.85rem" }}>{currentPayslip.payDate}</p>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-3 mb-4" style={{ fontSize: "0.8rem" }}>
              <div><span style={{ color: "var(--text-muted)" }}>Employee: </span><span style={{ fontWeight: 600 }}>{user?.name}</span></div>
              <div><span style={{ color: "var(--text-muted)" }}>ID: </span><span style={{ fontWeight: 600 }}>{user?.id}</span></div>
              <div><span style={{ color: "var(--text-muted)" }}>Designation: </span><span style={{ fontWeight: 600 }}>{user?.designation}</span></div>
              <div><span style={{ color: "var(--text-muted)" }}>Country: </span><span style={{ fontWeight: 600 }}>{currentPayslip.country}</span></div>
            </div>

            {/* Earnings */}
            <div className="mb-6">
              <p style={{ fontWeight: 700, fontSize: "0.9rem", color: "var(--primary)", marginBottom: 8 }}>Earnings</p>
              <div className="space-y-2">
                {currentPayslip.earnings.map((e, i) => (
                  <div key={i} className="flex justify-between py-1" style={{ borderBottom: "1px solid var(--border-light)" }}>
                    <span style={{ fontSize: "0.85rem" }}>{e.label}</span>
                    <span style={{ fontWeight: 600, fontSize: "0.85rem" }}>{formatCurrency(e.amount, currency)}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Deductions */}
            <div className="mb-6">
              <p style={{ fontWeight: 700, fontSize: "0.9rem", color: "var(--danger)", marginBottom: 8 }}>Deductions</p>
              <div className="space-y-2">
                {currentPayslip.deductions.map((d, i) => (
                  <div key={i} className="flex justify-between py-1" style={{ borderBottom: "1px solid var(--border-light)" }}>
                    <span style={{ fontSize: "0.85rem" }}>{d.label}</span>
                    <span style={{ fontWeight: 600, fontSize: "0.85rem", color: "var(--danger)" }}>-{formatCurrency(d.amount, currency)}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Employer Contributions */}
            <div className="mb-6">
              <p style={{ fontWeight: 700, fontSize: "0.9rem", color: "var(--info)", marginBottom: 8 }}>Employer Contributions</p>
              <div className="space-y-2">
                {currentPayslip.employerContributions.map((c, i) => (
                  <div key={i} className="flex justify-between py-1" style={{ borderBottom: "1px solid var(--border-light)" }}>
                    <span style={{ fontSize: "0.85rem" }}>{c.label}</span>
                    <span style={{ fontWeight: 600, fontSize: "0.85rem", color: "var(--info)" }}>{formatCurrency(c.amount, currency)}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Summary */}
            <div className="p-4 rounded-xl" style={{ background: "var(--primary-50)", border: "1px solid var(--primary-200)" }}>
              <div className="flex justify-between mb-2"><span style={{ fontWeight: 500 }}>Gross Pay</span><span style={{ fontWeight: 700 }}>{formatCurrency(currentPayslip.grossPay, currency)}</span></div>
              <div className="flex justify-between mb-2"><span style={{ fontWeight: 500, color: "var(--danger)" }}>Total Deductions</span><span style={{ fontWeight: 700, color: "var(--danger)" }}>-{formatCurrency(currentPayslip.totalDeductions, currency)}</span></div>
              <div className="divider" />
              <div className="flex justify-between"><span style={{ fontWeight: 800, fontSize: "1.1rem" }}>Net Pay</span><span style={{ fontWeight: 800, fontSize: "1.1rem", color: "var(--primary)" }}>{formatCurrency(currentPayslip.netPay, currency)}</span></div>
            </div>

            <button className="btn-primary w-full mt-4 print-hide" onClick={() => window.print()}><Download size={16} /> Download Payslip</button>
            {(role === "hr" || role === "admin") && (
              <button className="btn-ghost w-full mt-2 print-hide" style={{ color: "var(--primary)" }} onClick={async () => {
                try {
                  await dispatch(processPayrollAsync({ month: selectedMonth, year: selectedYear }) as any).unwrap();
                  dispatch(addToast({ message: "Payroll processed via .NET GraphQL", type: "success" }));
                } catch (e) {
                  dispatch(addToast({ message: "Error processing payroll", type: "error" }));
                }
              }}>Run Payroll Processor</button>
            )}
          </div>
        </>
      )}

      {tab === "tax" && (
        <div className="card p-5 animate-fade-up-1">
          <p style={{ fontWeight: 700, marginBottom: 12 }}>Tax Documents</p>
          <div className="space-y-3">
            {taxDocuments.map((d) => (
              <div key={d.id} className="flex items-center justify-between p-3 rounded-lg" style={{ background: "var(--bg-muted)" }}>
                <div className="flex items-center gap-3">
                  <FileText size={18} style={{ color: "var(--primary)" }} />
                  <div>
                    <p style={{ fontWeight: 600, fontSize: "0.85rem" }}>{d.name}</p>
                    <p style={{ fontSize: "0.75rem", color: "var(--text-muted)" }}>{d.type} • {d.year}</p>
                  </div>
                </div>
                <button className="btn-ghost" style={{ height: 32, fontSize: "0.75rem" }}><Download size={14} /></button>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === "compliance" && (
        <div className="card p-5 animate-fade-up-1">
          <p style={{ fontWeight: 700, marginBottom: 12 }}>Compliance Dashboard</p>
          <div className="space-y-3">
            {complianceItems.map((c) => (
              <div key={c.id} className="flex items-center justify-between p-3 rounded-lg" style={{ background: "var(--bg-muted)" }}>
                <div className="flex items-center gap-3">
                  {c.status === "Compliant" ? <CheckCircle2 size={18} style={{ color: "var(--success)" }} /> :
                   c.status === "Overdue" ? <AlertTriangle size={18} style={{ color: "var(--danger)" }} /> :
                   <ClockIcon size={18} style={{ color: "var(--warning)" }} />}
                  <div>
                    <p style={{ fontWeight: 600, fontSize: "0.85rem" }}>{c.obligation}</p>
                    <p style={{ fontSize: "0.75rem", color: "var(--text-muted)" }}>{c.description}</p>
                  </div>
                </div>
                <div className="text-right">
                  <span className={`badge ${c.status === "Compliant" ? "badge-green" : c.status === "Overdue" ? "badge-red" : "badge-yellow"}`}>{c.status}</span>
                  <p style={{ fontSize: "0.65rem", color: "var(--text-muted)", marginTop: 4 }}>Due: {c.dueDate}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}