'use client';

import { FormEvent, useEffect, useState } from "react";
import type { TodoFormValues } from "../../types/todo";
import { emptyTodoForm } from "../../types/todo";

type TodoFormDialogProps = {
	open: boolean;
	title: string;
	initialValues?: TodoFormValues;
	submitLabel: string;
	loading?: boolean;
	onClose: () => void;
	onSubmit: (values: TodoFormValues) => Promise<void>;
};

export function TodoFormDialog({
	open,
	title,
	initialValues,
	submitLabel,
	loading = false,
	onClose,
	onSubmit,
}: TodoFormDialogProps) {
	const [values, setValues] = useState<TodoFormValues>(emptyTodoForm);
	const [error, setError] = useState<string | null>(null);

	useEffect(() => {
		if (open) {
			setValues(initialValues ?? emptyTodoForm);
			setError(null);
		}
	}, [open, initialValues]);

	if (!open) return null;

	async function handleSubmit(e: FormEvent) {
		e.preventDefault();
		if (!values.title.trim()) {
			setError("Title is required");
			return;
		}
		setError(null);
		try {
			await onSubmit({
				...values,
				title: values.title.trim(),
				description: values.description.trim(),
			});
		} catch (err: unknown) {
			setError(err instanceof Error ? err.message : "Save failed");
		}
	}

	return (
		<div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
			<div className="w-full max-w-md rounded-lg bg-white p-6 shadow-lg dark:bg-zinc-900">
				<div className="mb-4 flex items-center justify-between">
					<h2 className="text-lg font-semibold">{title}</h2>
					<button
						type="button"
						onClick={onClose}
						className="rounded px-2 py-1 text-sm text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-800"
					>
						Close
					</button>
				</div>
				<form onSubmit={handleSubmit} className="space-y-4">
					<div className="space-y-1">
						<label className="block text-sm font-medium">Title</label>
						<input
							value={values.title}
							onChange={(e) => setValues((v) => ({ ...v, title: e.target.value }))}
							className="w-full rounded border px-3 py-2"
							placeholder="Todo title"
							required
						/>
					</div>
					<div className="space-y-1">
						<label className="block text-sm font-medium">Description</label>
						<textarea
							value={values.description}
							onChange={(e) => setValues((v) => ({ ...v, description: e.target.value }))}
							className="min-h-24 w-full rounded border px-3 py-2"
							placeholder="Optional details"
						/>
					</div>
					<div className="space-y-1">
						<label className="block text-sm font-medium">Due date</label>
						<input
							type="date"
							value={values.dueDate}
							onChange={(e) => setValues((v) => ({ ...v, dueDate: e.target.value }))}
							className="w-full rounded border px-3 py-2"
						/>
					</div>
					<label className="flex items-center gap-2 text-sm">
						<input
							type="checkbox"
							checked={values.isCompleted}
							onChange={(e) => setValues((v) => ({ ...v, isCompleted: e.target.checked }))}
						/>
						Mark as completed
					</label>
					{error ? <p className="text-sm text-red-600">{error}</p> : null}
					<div className="flex justify-end gap-2">
						<button
							type="button"
							onClick={onClose}
							className="rounded border px-4 py-2 text-sm"
							disabled={loading}
						>
							Cancel
						</button>
						<button
							type="submit"
							disabled={loading}
							className="rounded bg-black px-4 py-2 text-sm text-white disabled:opacity-60 dark:bg-white dark:text-black"
						>
							{loading ? "Saving…" : submitLabel}
						</button>
					</div>
				</form>
			</div>
		</div>
	);
}
