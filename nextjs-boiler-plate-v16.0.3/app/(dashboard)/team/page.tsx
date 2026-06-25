'use client';

import { useMutation, useQuery } from "@apollo/client/react";
import { ColumnDef } from "@tanstack/react-table";
import { useCallback, useMemo, useState } from "react";
import { useSelector } from "react-redux";
import { UserFormDialog } from "../../../components/team/UserFormDialog";
import { DataTable, FilterConfig } from "../../../components/table/DataTable";
import { CREATE_USER, DELETE_USER, UPDATE_USER } from "../../../graphql/mutation/users";
import { GET_ALL_USERS } from "../../../graphql/query/users";
import type { UserFormValues, UserItem } from "../../../types/user";
import { RootState } from "../../../store";
import { Users, Plus, UserCheck, UserX, Shield, Briefcase } from "lucide-react";

type TableRow = UserItem;

const AVATAR_COLORS = [
  "linear-gradient(135deg,#0D9488,#14B8A6)",
  "linear-gradient(135deg,#F97316,#FB923C)",
  "linear-gradient(135deg,#6366F1,#818CF8)",
  "linear-gradient(135deg,#EC4899,#F472B6)",
  "linear-gradient(135deg,#8B5CF6,#A78BFA)",
  "linear-gradient(135deg,#10B981,#34D399)",
  "linear-gradient(135deg,#F59E0B,#FCD34D)",
  "linear-gradient(135deg,#EF4444,#F87171)",
];

function avatarColor(name: string) {
  let h = 0;
  for (let i = 0; i < name.length; i++) h = name.charCodeAt(i) + ((h << 5) - h);
  return AVATAR_COLORS[Math.abs(h) % AVATAR_COLORS.length];
}

function toFormValues(user: UserItem): UserFormValues {
  return {
    email: user.email ?? "",
    name: user.name ?? "",
    role: user.role ?? "employee",
    department: user.department ?? "",
    designation: user.designation ?? "",
    salary: user.salary ?? 0,
    status: user.status ?? "active",
  };
}

function toRequestPayload(values: UserFormValues) {
  return {
    email: values.email,
    name: values.name,
    role: values.role,
    password: values.password || null,
    department: values.department || null,
    designation: values.designation || null,
    salary: Number(values.salary) || 0,
    status: values.status,
  };
}

const listRequest = {
  pageCriteria: { enablePage: false, pageSize: 1000, skip: 0 },
};

const ROLE_BADGE: Record<string, string> = {
  admin:    "badge badge-red",
  hr:       "badge badge-purple",
  manager:  "badge badge-blue",
  employee: "badge badge-teal",
};

export default function TeamPage() {
  const currentUser = useSelector((state: RootState) => state.auth.user);
  const userRole = currentUser?.role ?? "employee";
  const isPrivileged = ["admin", "hr", "manager"].includes(userRole);
  const canDelete = ["admin", "hr"].includes(userRole);

  const { data, loading, error, refetch } = useQuery(GET_ALL_USERS, {
    variables: { request: listRequest },
    fetchPolicy: "network-only",
  });

  const [createUser, { loading: creating }] = useMutation(CREATE_USER);
  const [updateUser, { loading: updating }] = useMutation(UPDATE_USER);
  const [deleteUser, { loading: deleting }] = useMutation(DELETE_USER);

  const [dialogMode, setDialogMode] = useState<"create" | "edit" | null>(null);
  const [selected, setSelected] = useState<UserItem | null>(null);
  const [actionError, setActionError] = useState<string | null>(null);

  const users: UserItem[] = (data as any)?.getAllUsers?.data?.users ?? [];
  const activeCount = users.filter(u => (u.status ?? "active") === "active").length;
  const inactiveCount = users.length - activeCount;

  const handleCreate = useCallback(async (values: UserFormValues) => {
    setActionError(null);
    const result = await createUser({ variables: { request: { requestParam: toRequestPayload(values) } } });
    if (!(result.data as any)?.createUser?.success)
      throw new Error((result.data as any)?.createUser?.message ?? "Failed to create employee");
    setDialogMode(null);
    await refetch();
  }, [createUser, refetch]);

  const handleUpdate = useCallback(async (values: UserFormValues) => {
    if (!selected?.userId) return;
    setActionError(null);
    const result = await updateUser({
      variables: { request: { requestParam: { userId: selected.userId, ...toRequestPayload(values) } } },
    });
    if (!(result.data as any)?.updateUser?.success)
      throw new Error((result.data as any)?.updateUser?.message ?? "Failed to update employee");
    setDialogMode(null);
    setSelected(null);
    await refetch();
  }, [refetch, selected?.userId, updateUser]);

  const handleDelete = useCallback(async (user: UserItem) => {
    if (!confirm(`Delete employee "${user.name}"? This action cannot be undone.`)) return;
    setActionError(null);
    const result = await deleteUser({ variables: { request: { requestParam: { userId: user.userId } } } });
    if (!(result.data as any)?.deleteUser?.success) {
      setActionError((result.data as any)?.deleteUser?.message ?? "Failed to delete employee");
      return;
    }
    await refetch();
  }, [deleteUser, refetch]);

  const columns = useMemo<ColumnDef<TableRow>[]>(() => [
    {
      accessorKey: "name",
      header: "Employee",
      cell: ({ row }) => {
        const name = row.original.name || "?";
        return (
          <div className="flex items-center gap-3">
            <div
              className="avatar avatar-md flex-shrink-0"
              style={{ background: avatarColor(name) }}
            >
              {name.charAt(0).toUpperCase()}
            </div>
            <div>
              <div style={{ fontWeight: 600, fontSize: "0.875rem", color: "var(--text-primary)" }}>
                {name}
              </div>
              <div style={{ fontSize: "0.75rem", color: "var(--text-muted)" }}>
                {row.original.email}
              </div>
            </div>
          </div>
        );
      },
    },
    {
      accessorKey: "role",
      header: "Role",
      cell: ({ getValue }) => {
        const r = getValue<string>() || "employee";
        return (
          <span className={ROLE_BADGE[r] ?? "badge badge-slate"} style={{ textTransform: "capitalize" }}>
            {r}
          </span>
        );
      },
    },
    {
      accessorKey: "department",
      header: "Department",
      cell: ({ row }) => (
        <div>
          <div style={{ fontWeight: 500, fontSize: "0.875rem", color: "var(--text-primary)" }}>
            {row.original.department || "—"}
          </div>
          <div style={{ fontSize: "0.75rem", color: "var(--text-muted)" }}>
            {row.original.designation || "—"}
          </div>
        </div>
      ),
    },
    {
      accessorKey: "salary",
      header: "Salary / yr",
      cell: ({ getValue }) => {
        const val = getValue<number>();
        return (
          <span style={{ fontWeight: 600, fontSize: "0.875rem", color: "var(--primary)", fontVariantNumeric: "tabular-nums" }}>
            ${val ? val.toLocaleString() : "0"}
          </span>
        );
      },
    },
    {
      accessorKey: "status",
      header: "Status",
      cell: ({ getValue }) => {
        const s = getValue<string>() || "active";
        return (
          <span className={s === "active" ? "badge badge-green" : "badge badge-slate"} style={{ textTransform: "capitalize" }}>
            {s}
          </span>
        );
      },
    },
    {
      id: "actions",
      header: "Actions",
      enableSorting: false,
      cell: ({ row }) => {
        if (!isPrivileged) return <span style={{ fontSize: "0.75rem", color: "var(--text-muted)" }}>View only</span>;
        return (
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => { setSelected(row.original); setDialogMode("edit"); }}
              className="btn-ghost"
              style={{ height: 30, padding: "0 12px", fontSize: "0.78rem" }}
            >
              Edit
            </button>
            {canDelete && (
              <button
                type="button"
                onClick={() => handleDelete(row.original)}
                className="btn-danger"
                style={{ height: 30, padding: "0 12px", fontSize: "0.78rem" }}
                disabled={deleting}
              >
                Delete
              </button>
            )}
          </div>
        );
      },
    },
  ], [isPrivileged, canDelete, deleting, handleDelete]);

  const filters: FilterConfig = [
    { type: "search", placeholder: "Search by name, email, department…" },
    {
      type: "select",
      columnId: "role",
      label: "Role",
      options: [
        { label: "Admin", value: "admin" },
        { label: "HR", value: "hr" },
        { label: "Manager", value: "manager" },
        { label: "Employee", value: "employee" },
      ],
    },
    {
      type: "select",
      columnId: "status",
      label: "Status",
      options: [
        { label: "Active", value: "active" },
        { label: "Inactive", value: "inactive" },
      ],
    },
  ];

  return (
    <div className="space-y-6 animate-fade-in">

      {/* ── Page Header ── */}
      <div className="flex flex-wrap items-center justify-between gap-4 animate-fade-up">
        <div>
          <h1 style={{ fontSize: "1.5rem", fontWeight: 800, color: "var(--text-primary)", letterSpacing: "-0.02em" }}>
            Employee Directory
          </h1>
          <p style={{ color: "var(--text-muted)", fontSize: "0.85rem", marginTop: 2 }}>
            Manage personnel, roles, departments, and payroll details.
          </p>
        </div>
        {isPrivileged && (
          <button
            type="button"
            className="btn-primary"
            onClick={() => { setSelected(null); setDialogMode("create"); }}
          >
            <Plus size={16} />
            Add Employee
          </button>
        )}
      </div>

      {/* ── Stats Row ── */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 animate-fade-up-1">
        <div className="card p-4">
          <div className="flex items-center gap-2 mb-2">
            <Users size={16} style={{ color: "var(--primary)" }} />
            <span className="section-label" style={{ margin: 0 }}>Total</span>
          </div>
          <p className="stat-number teal" style={{ fontSize: "1.4rem" }}>{users.length}</p>
        </div>
        <div className="card p-4">
          <div className="flex items-center gap-2 mb-2">
            <UserCheck size={16} style={{ color: "var(--success)" }} />
            <span className="section-label" style={{ margin: 0 }}>Active</span>
          </div>
          <p className="stat-number" style={{ fontSize: "1.4rem", color: "var(--success)" }}>{activeCount}</p>
        </div>
        <div className="card p-4">
          <div className="flex items-center gap-2 mb-2">
            <UserX size={16} style={{ color: "var(--text-muted)" }} />
            <span className="section-label" style={{ margin: 0 }}>Inactive</span>
          </div>
          <p className="stat-number" style={{ fontSize: "1.4rem", color: "var(--text-muted)" }}>{inactiveCount}</p>
        </div>
        <div className="card p-4">
          <div className="flex items-center gap-2 mb-2">
            <Shield size={16} style={{ color: "var(--accent)" }} />
            <span className="section-label" style={{ margin: 0 }}>Admins</span>
          </div>
          <p className="stat-number orange" style={{ fontSize: "1.4rem" }}>
            {users.filter(u => u.role === "admin" || u.role === "hr").length}
          </p>
        </div>
      </div>

      {/* ── Error Banners ── */}
      {error && (
        <div className="animate-fade-up-2 rounded-xl p-3.5 flex items-start gap-3"
          style={{ background: "var(--danger-light)", border: "1px solid rgba(239,68,68,0.3)" }}>
          <p style={{ fontSize: "0.85rem", color: "#991B1B" }}>⚠ {error.message}</p>
        </div>
      )}
      {actionError && (
        <div className="rounded-xl p-3.5"
          style={{ background: "var(--danger-light)", border: "1px solid rgba(239,68,68,0.3)" }}>
          <p style={{ fontSize: "0.85rem", color: "#991B1B" }}>⚠ {actionError}</p>
        </div>
      )}

      {/* ── Loading State ── */}
      {loading && (
        <div className="card p-8 flex items-center justify-center animate-fade-up-2">
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 12 }}>
            <Briefcase size={32} style={{ color: "var(--primary)", opacity: 0.5 }} />
            <p style={{ color: "var(--text-muted)", fontSize: "0.875rem" }}>Loading employee data…</p>
          </div>
        </div>
      )}

      {/* ── DataTable ── */}
      {!loading && (
        <div className="card p-5 animate-fade-up-3">
          <DataTable<TableRow>
            data={users}
            columns={columns}
            pageSizeOptions={[10, 20, 50]}
            initialPageSize={10}
            filters={filters}
          />
        </div>
      )}

      {/* ── Dialogs ── */}
      <UserFormDialog
        open={dialogMode === "create"}
        title="Add New Employee"
        submitLabel="Create Employee"
        loading={creating}
        onClose={() => setDialogMode(null)}
        onSubmit={handleCreate}
      />
      <UserFormDialog
        open={dialogMode === "edit" && selected != null}
        title="Edit Employee Details"
        submitLabel="Save Changes"
        initialValues={selected ? toFormValues(selected) : undefined}
        loading={updating}
        isEdit={true}
        onClose={() => { setDialogMode(null); setSelected(null); }}
        onSubmit={handleUpdate}
      />
    </div>
  );
}
