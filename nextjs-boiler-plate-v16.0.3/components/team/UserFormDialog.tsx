'use client';

import { FormEvent, useEffect, useState } from "react";
import { X } from "lucide-react";
import type { UserFormValues } from "../../types/user";

type UserFormDialogProps = {
  open: boolean;
  title: string;
  initialValues?: UserFormValues;
  submitLabel: string;
  loading?: boolean;
  onClose: () => void;
  onSubmit: (values: UserFormValues) => Promise<void>;
  isEdit?: boolean;
};

const defaultFormValues: UserFormValues = {
  email: "",
  name: "",
  role: "employee",
  password: "",
  department: "",
  designation: "",
  salary: 0,
  status: "active",
};

export function UserFormDialog({
  open, title, initialValues, submitLabel, loading = false, onClose, onSubmit, isEdit = false,
}: UserFormDialogProps) {
  const [values, setValues] = useState<UserFormValues>(defaultFormValues);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (open) { setValues(initialValues ?? defaultFormValues); setError(null); }
  }, [open, initialValues]);

  if (!open) return null;

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!values.email.trim()) { setError("Email is required"); return; }
    if (!values.name.trim()) { setError("Name is required"); return; }
    if (!isEdit && !values.password?.trim()) { setError("Password is required for new employees"); return; }
    setError(null);
    try {
      await onSubmit({
        ...values,
        email: values.email.trim(),
        name: values.name.trim(),
        password: values.password?.trim() ? values.password.trim() : undefined,
        department: values.department?.trim() || undefined,
        designation: values.designation?.trim() || undefined,
        salary: Number(values.salary) || 0,
      });
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Save failed");
    }
  }

  return (
    <div className="modal-overlay" onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="modal-content" style={{ maxWidth: 520 }}>
        {/* Header */}
        <div
          style={{
            display: "flex", alignItems: "center", justifyContent: "space-between",
            padding: "20px 24px", borderBottom: "1px solid var(--border-light)",
          }}
        >
          <h2 style={{ fontWeight: 700, fontSize: "1.05rem", color: "var(--text-primary)" }}>{title}</h2>
          <button
            type="button"
            onClick={onClose}
            className="btn-ghost"
            style={{ width: 32, height: 32, padding: 0, borderRadius: 8 }}
          >
            <X size={16} />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} style={{ padding: "24px" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>

            {/* Name */}
            <div>
              <label className="form-label">Full Name</label>
              <input
                className="form-input"
                value={values.name}
                onChange={(e) => setValues((v) => ({ ...v, name: e.target.value }))}
                placeholder="John Doe"
                required
              />
            </div>

            {/* Email */}
            <div>
              <label className="form-label">Work Email</label>
              <input
                type="email"
                className="form-input"
                value={values.email}
                onChange={(e) => setValues((v) => ({ ...v, email: e.target.value }))}
                placeholder="john@company.com"
                required
                disabled={isEdit}
                style={isEdit ? { opacity: 0.6, cursor: "not-allowed" } : {}}
              />
            </div>

            {/* Password (create only) */}
            {!isEdit && (
              <div>
                <label className="form-label">Password</label>
                <input
                  type="password"
                  className="form-input"
                  value={values.password || ""}
                  onChange={(e) => setValues((v) => ({ ...v, password: e.target.value }))}
                  placeholder="Temporary password"
                  required
                />
              </div>
            )}

            {/* Role + Status */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
              <div>
                <label className="form-label">Role</label>
                <select
                  className="form-select"
                  value={values.role}
                  onChange={(e) => setValues((v) => ({ ...v, role: e.target.value }))}
                >
                  <option value="employee">Employee</option>
                  <option value="manager">Manager</option>
                  <option value="hr">HR</option>
                  <option value="admin">Admin</option>
                </select>
              </div>
              <div>
                <label className="form-label">Status</label>
                <select
                  className="form-select"
                  value={values.status}
                  onChange={(e) => setValues((v) => ({ ...v, status: e.target.value }))}
                >
                  <option value="active">Active</option>
                  <option value="inactive">Inactive</option>
                </select>
              </div>
            </div>

            {/* Department + Designation */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
              <div>
                <label className="form-label">Department</label>
                <input
                  className="form-input"
                  value={values.department || ""}
                  onChange={(e) => setValues((v) => ({ ...v, department: e.target.value }))}
                  placeholder="Engineering, HR…"
                />
              </div>
              <div>
                <label className="form-label">Designation</label>
                <input
                  className="form-input"
                  value={values.designation || ""}
                  onChange={(e) => setValues((v) => ({ ...v, designation: e.target.value }))}
                  placeholder="Software Engineer…"
                />
              </div>
            </div>

            {/* Salary */}
            <div>
              <label className="form-label">Annual Salary ($)</label>
              <input
                type="number"
                className="form-input"
                value={values.salary}
                onChange={(e) => setValues((v) => ({ ...v, salary: Number(e.target.value) }))}
                placeholder="80000"
                min={0}
              />
            </div>

            {/* Error */}
            {error && (
              <div
                className="rounded-xl p-3"
                style={{ background: "var(--danger-light)", border: "1px solid rgba(239,68,68,0.3)" }}
              >
                <p className="form-error" style={{ margin: 0, fontSize: "0.82rem" }}>⚠ {error}</p>
              </div>
            )}
          </div>

          {/* Footer */}
          <div
            style={{
              display: "flex", justifyContent: "flex-end", gap: 10,
              marginTop: 24, paddingTop: 20, borderTop: "1px solid var(--border-light)",
            }}
          >
            <button type="button" className="btn-ghost" onClick={onClose} disabled={loading}>
              Cancel
            </button>
            <button type="submit" className="btn-primary" disabled={loading}>
              {loading ? "Saving…" : submitLabel}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
