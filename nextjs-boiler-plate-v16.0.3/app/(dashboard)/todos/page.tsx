'use client';

import { useMutation, useQuery } from "@apollo/client/react";
import { ColumnDef } from "@tanstack/react-table";
import Link from "next/link";
import { useCallback, useMemo, useState } from "react";
import { TodoFormDialog } from "../../../components/todos/TodoFormDialog";
import { DataTable, FilterConfig } from "../../../components/table/DataTable";
import { CREATE_TODO, DELETE_TODO, UPDATE_TODO } from "../../../graphql/mutation/todos";
import { GET_ALL_TODOS } from "../../../graphql/query/todos";
import type { TodoFormValues, TodoItem } from "../../../types/todo";

type TableRow = TodoItem & {
	status: "completed" | "pending";
};

function toFormValues(todo: TodoItem): TodoFormValues {
	return {
		title: todo.title ?? "",
		description: todo.description ?? "",
		dueDate: todo.dueDate ? new Date(todo.dueDate).toISOString().slice(0, 10) : "",
		isCompleted: todo.isCompleted,
	};
}

function toRequestPayload(values: TodoFormValues) {
	return {
		title: values.title,
		description: values.description || null,
		dueDate: values.dueDate ? new Date(values.dueDate).toISOString() : null,
		isCompleted: values.isCompleted,
	};
}

const listRequest = {
	pageCriteria: { enablePage: false, pageSize: 1000, skip: 0 },
};

export default function TodosPage() {
	const { data, loading, error, refetch } = useQuery(GET_ALL_TODOS, {
		variables: { request: listRequest },
		fetchPolicy: "network-only",
	});

	const [createTodo, { loading: creating }] = useMutation(CREATE_TODO);
	const [updateTodo, { loading: updating }] = useMutation(UPDATE_TODO);
	const [deleteTodo, { loading: deleting }] = useMutation(DELETE_TODO);

	const [dialogMode, setDialogMode] = useState<"create" | "edit" | null>(null);
	const [selected, setSelected] = useState<TodoItem | null>(null);
	const [actionError, setActionError] = useState<string | null>(null);

	const todos = (data as any)?.getAllTodos?.data?.todos ?? [];

	const rows: TableRow[] = useMemo(
		() =>
			todos.map((todo: any) => ({
				...todo,
				status: todo.isCompleted ? "completed" : "pending",
			})),
		[todos],
	);

	const handleCreate = useCallback(
		async (values: TodoFormValues) => {
			setActionError(null);
			const result = await createTodo({
				variables: { request: { requestParam: toRequestPayload(values) } },
			});
			if (!(result.data as any)?.createTodo?.success) {
				throw new Error((result.data as any)?.createTodo?.message ?? "Failed to create todo");
			}
			setDialogMode(null);
			await refetch();
		},
		[createTodo, refetch],
	);

	const handleUpdate = useCallback(
		async (values: TodoFormValues) => {
			if (!selected?.todoId) return;
			setActionError(null);
			const result = await updateTodo({
				variables: {
					request: {
						requestParam: {
							todoId: selected.todoId,
							...toRequestPayload(values),
						},
					},
				},
			});
			if (!(result.data as any)?.updateTodo?.success) {
				throw new Error((result.data as any)?.updateTodo?.message ?? "Failed to update todo");
			}
			setDialogMode(null);
			setSelected(null);
			await refetch();
		},
		[refetch, selected?.todoId, updateTodo],
	);

	const handleDelete = useCallback(
		async (todo: TodoItem) => {
			if (!confirm(`Delete "${todo.title}"?`)) return;
			setActionError(null);
			const result = await deleteTodo({
				variables: { request: { requestParam: { todoId: todo.todoId } } },
			});
			if (!(result.data as any)?.deleteTodo?.success) {
				setActionError((result.data as any)?.deleteTodo?.message ?? "Failed to delete todo");
				return;
			}
			await refetch();
		},
		[deleteTodo, refetch],
	);

	const handleToggleComplete = useCallback(
		async (todo: TodoItem) => {
			setActionError(null);
			const result = await updateTodo({
				variables: {
					request: {
						requestParam: {
							todoId: todo.todoId,
							title: todo.title,
							description: todo.description,
							dueDate: todo.dueDate,
							isCompleted: !todo.isCompleted,
						},
					},
				},
			});
			if (!(result.data as any)?.updateTodo?.success) {
				setActionError((result.data as any)?.updateTodo?.message ?? "Failed to update todo");
				return;
			}
			await refetch();
		},
		[refetch, updateTodo],
	);

	const columns = useMemo<ColumnDef<TableRow>[]>(
		() => [
			{
				accessorKey: "title",
				header: "Title",
				cell: ({ row }) => (
					<div>
						<div className="font-semibold text-white">{row.original.title}</div>
						{row.original.description ? (
							<div className="text-xs text-zinc-400 line-clamp-1">{row.original.description}</div>
						) : null}
					</div>
				),
			},
			{
				accessorKey: "status",
				header: "Status",
				cell: ({ getValue }) => {
					const v = getValue<TableRow["status"]>();
					const color =
						v === "completed" ? "bg-emerald-950/80 text-emerald-300 border border-emerald-900" : "bg-yellow-950/80 text-yellow-300 border border-yellow-909";
					return <span className={`rounded-lg px-2.5 py-1 text-xs font-semibold capitalize border ${color}`}>{v}</span>;
				},
			},
			{
				accessorKey: "dueDate",
				header: "Due Date",
				cell: ({ getValue }) => {
					const value = getValue<string | null>();
					if (!value) return <span className="text-zinc-500">—</span>;
					return <span className="tabular-nums text-zinc-300">{new Date(value).toLocaleDateString()}</span>;
				},
			},
			{
				id: "actions",
				header: "Actions",
				enableSorting: false,
				cell: ({ row }) => (
					<div className="flex gap-2">
						<button
							type="button"
							onClick={() => handleToggleComplete(row.original)}
							className="rounded-lg border border-zinc-700 bg-zinc-900 hover:bg-zinc-800 text-zinc-200 px-2.5 py-1.5 text-xs font-medium transition-colors"
							disabled={updating || deleting}
						>
							{row.original.isCompleted ? "Reopen" : "Complete"}
						</button>
						<button
							type="button"
							onClick={() => {
								setSelected(row.original);
								setDialogMode("edit");
							}}
							className="rounded-lg border border-zinc-700 bg-zinc-900 hover:bg-zinc-800 text-zinc-200 px-2.5 py-1.5 text-xs font-medium transition-colors"
						>
							Edit
						</button>
						<button
							type="button"
							onClick={() => handleDelete(row.original)}
							className="rounded-lg border border-red-900/60 bg-red-950/40 hover:bg-red-950/80 text-red-300 px-2.5 py-1.5 text-xs font-medium transition-colors"
							disabled={deleting}
						>
							Delete
						</button>
					</div>
				),
			},
		],
		[deleting, handleDelete, handleToggleComplete, updating],
	);

	const filters: FilterConfig = [
		{ type: "search", placeholder: "Search tasks…" },
		{
			type: "select",
			columnId: "status",
			label: "Status",
			options: [
				{ label: "Pending", value: "pending" },
				{ label: "Completed", value: "completed" },
			],
		},
		{ type: "dateRange", columnId: "dueDate", label: "Due Date" },
	];

	return (
		<div className="mx-auto min-h-screen w-full max-w-6xl p-8 text-white">
			<div className="mb-8 flex flex-wrap items-center justify-between gap-4">
				<div>
					<h1 className="text-4xl font-extrabold tracking-tight">Todo Checklist</h1>
					<p className="text-sm text-zinc-400 mt-1">Organize and monitor tasks with real-time state tracking.</p>
				</div>
				<div className="flex items-center gap-3">
					<Link href="/dashboard" className="rounded-xl border border-zinc-800 bg-zinc-900 hover:bg-zinc-850 px-4 py-2.5 text-sm font-semibold transition-colors">
						Dashboard
					</Link>
					<button
						type="button"
						onClick={() => {
							setSelected(null);
							setDialogMode("create");
						}}
						className="rounded-xl bg-white text-black hover:bg-zinc-200 px-4 py-2.5 text-sm font-bold transition-colors"
					>
						Add Task
					</button>
				</div>
			</div>

			{loading ? <p className="mb-4 text-sm text-zinc-400 animate-pulse">Loading checklist data…</p> : null}
			{error ? (
				<p className="mb-4 rounded-xl border border-red-900 bg-red-950/40 px-4 py-3 text-sm text-red-300 animate-bounce">
					{error.message}
				</p>
			) : null}
			{actionError ? (
				<p className="mb-4 rounded-xl border border-red-900 bg-red-950/40 px-4 py-3 text-sm text-red-300">
					{actionError}
				</p>
			) : null}

			<div className="border border-zinc-850 bg-zinc-900/30 rounded-2xl p-4 backdrop-blur-md">
				<DataTable<TableRow>
					data={rows}
					columns={columns}
					pageSizeOptions={[10, 20, 50]}
					initialPageSize={10}
					filters={filters}
					className="rounded-xl border-zinc-800"
				/>
			</div>

			<TodoFormDialog
				open={dialogMode === "create"}
				title="Create New Task"
				submitLabel="Create"
				loading={creating}
				onClose={() => setDialogMode(null)}
				onSubmit={handleCreate}
			/>

			<TodoFormDialog
				open={dialogMode === "edit" && selected != null}
				title="Edit Task Details"
				submitLabel="Save Changes"
				initialValues={selected ? toFormValues(selected) : undefined}
				loading={updating}
				onClose={() => {
					setDialogMode(null);
					setSelected(null);
				}}
				onSubmit={handleUpdate}
			/>
		</div>
	);
}
