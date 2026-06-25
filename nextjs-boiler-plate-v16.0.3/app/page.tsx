'use client';

import Link from "next/link";
import { useSession } from "../context/SessionContext";
import { useUiStore } from "../stores/uiStore";

export default function Home() {
	const { user, logout } = useSession();
	const isSidebarOpen = useUiStore((s) => s.isSidebarOpen);
	const toggleSidebar = useUiStore((s) => s.toggleSidebar);

	return (
		<div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
			<main className="flex min-h-screen w-full max-w-3xl flex-col items-center justify-center gap-8 px-6 py-16">
				<div className="space-y-3 text-center">
					<h1 className="text-3xl font-semibold tracking-tight text-black dark:text-zinc-50">
						HRMS Assessment Dashboard
					</h1>
					<p className="mx-auto max-w-lg text-zinc-600 dark:text-zinc-400">
						Next.js frontend connected to the HRMS GraphQL API. Manage todos, explore the data table
						example, or sign in when auth is enabled.
					</p>
				</div>

				<div className="grid w-full max-w-md gap-3 sm:grid-cols-2">
					<Link
						href="/todos"
						className="rounded-lg border bg-white px-4 py-4 text-center font-medium shadow-sm transition hover:bg-zinc-50 dark:bg-zinc-900 dark:hover:bg-zinc-800"
					>
						Todo Management
					</Link>
					<Link
						href="/examples/table"
						className="rounded-lg border bg-white px-4 py-4 text-center font-medium shadow-sm transition hover:bg-zinc-50 dark:bg-zinc-900 dark:hover:bg-zinc-800"
					>
						Data Table Example
					</Link>
					<Link
						href="/login"
						className="rounded-lg border bg-white px-4 py-4 text-center font-medium shadow-sm transition hover:bg-zinc-50 dark:bg-zinc-900 dark:hover:bg-zinc-800"
					>
						Login
					</Link>
				</div>

				<div className="w-full max-w-md space-y-3 rounded-lg border bg-white p-4 dark:bg-zinc-900">
					<p className="text-sm text-zinc-700 dark:text-zinc-300">
						Signed in as:{" "}
						<span className="font-medium">{user?.email ?? user?.name ?? user?.id ?? "Guest"}</span>
					</p>
					<div className="flex flex-wrap items-center gap-3">
						<button onClick={() => toggleSidebar()} className="rounded border px-3 py-2 text-sm">
							Toggle sidebar ({String(isSidebarOpen)})
						</button>
						<button
							onClick={() => logout()}
							className="rounded bg-red-600 px-3 py-2 text-sm text-white"
						>
							Logout
						</button>
					</div>
				</div>
			</main>
		</div>
	);
}
