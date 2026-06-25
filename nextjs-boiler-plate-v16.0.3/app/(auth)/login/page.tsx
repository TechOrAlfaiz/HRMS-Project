'use client';

import { FormEvent, Suspense, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useSession } from "../../../context/SessionContext";

export default function LoginPage() {
	return (
		<Suspense fallback={
			<div className="min-h-screen grid place-items-center" style={{ background: "var(--bg-base)" }}>
				<div style={{ color: "var(--text-muted)", fontSize: "0.875rem" }}>Loading...</div>
			</div>
		}>
			<LoginForm />
		</Suspense>
	);
}

function LoginForm() {
	const router = useRouter();
	const params = useSearchParams();
	const { login } = useSession();

	const [email, setEmail] = useState("");
	const [password, setPassword] = useState("");
	const [error, setError] = useState("");
	const [loading, setLoading] = useState(false);
	const [showPass, setShowPass] = useState(false);

	async function onSubmit(e: FormEvent) {
		e.preventDefault();
		try {
			setLoading(true);
			setError("");
			await login({ email, password });
			router.replace(params.get("next") || "/dashboard");
		} catch (err: any) {
			setError(err?.message || "Invalid credentials. Please try again.");
		} finally {
			setLoading(false);
		}
	}

	return (
		<div className="min-h-screen grid lg:grid-cols-2" style={{ background: "var(--bg-base)" }}>

			{/* ─── Left Panel ─── */}
			<div
				className="hidden lg:flex flex-col justify-between p-14 relative overflow-hidden"
				style={{
					background: "linear-gradient(145deg, #0a0d1a 0%, #0d1117 40%, #111827 100%)",
					borderRight: "1px solid var(--border-subtle)",
				}}
			>
				{/* Ambient blobs */}
				<div
					className="absolute rounded-full"
					style={{
						width: 500,
						height: 500,
						background: "radial-gradient(circle, rgba(99,102,241,0.15) 0%, transparent 70%)",
						top: -150,
						right: -100,
						pointerEvents: "none",
					}}
				/>
				<div
					className="absolute rounded-full"
					style={{
						width: 350,
						height: 350,
						background: "radial-gradient(circle, rgba(168,85,247,0.1) 0%, transparent 70%)",
						bottom: 50,
						left: -80,
						pointerEvents: "none",
					}}
				/>

				{/* Logo */}
				<div className="relative z-10">
					<div className="flex items-center gap-3">
						<div
							className="w-10 h-10 rounded-xl flex items-center justify-center"
							style={{
								background: "linear-gradient(135deg, #6366f1, #a855f7)",
								boxShadow: "0 8px 24px rgba(99,102,241,0.4)",
							}}
						>
							<svg viewBox="0 0 20 20" fill="white" className="w-5 h-5">
								<path fillRule="evenodd" d="M5.752 12A13.07 13.07 0 008 14.248v4.002c0 .414.336.75.75.75a5 5 0 004.797-6.414 12.984 12.984 0 005.45-10.848.75.75 0 00-.735-.735 12.984 12.984 0 00-10.849 5.45A5 5 0 001 11.25c.001.414.337.75.751.75h4.002z" clipRule="evenodd"/>
							</svg>
						</div>
						<div>
							<span className="logo-wordmark" style={{ fontSize: "1.5rem" }}>WorkFlow</span>
							<p style={{ fontSize: "0.65rem", color: "var(--text-muted)", letterSpacing: "0.08em", textTransform: "uppercase", fontWeight: 600 }}>
								Enterprise HRMS
							</p>
						</div>
					</div>
				</div>

				{/* Hero Copy */}
				<div className="relative z-10">
					<div className="mb-6">
						<span
							className="badge badge-indigo"
							style={{ marginBottom: 20, display: "inline-flex" }}
						>
							<span className="live-dot" style={{ width: 5, height: 5 }} />
							v1.0 — Production Ready
						</span>
					</div>
					<h2
						style={{
							fontSize: "clamp(2rem, 4vw, 3.2rem)",
							fontWeight: 800,
							lineHeight: 1.1,
							letterSpacing: "-0.04em",
							background: "linear-gradient(135deg, #f1f5f9 0%, #94a3b8 100%)",
							WebkitBackgroundClip: "text",
							WebkitTextFillColor: "transparent",
							backgroundClip: "text",
							marginBottom: "1.25rem",
						}}
					>
						Manage your people.<br />Move faster.
					</h2>
					<p style={{ color: "var(--text-muted)", fontSize: "1rem", lineHeight: 1.7, maxWidth: 360 }}>
						Attendance, payroll, leave management, performance tracking and HR intelligence — all in one seamless platform.
					</p>

					{/* Feature pills */}
					<div className="flex flex-wrap gap-2 mt-8">
						{["Attendance Tracking", "Payroll", "Leave Mgmt", "AI Copilot", "Analytics"].map((f) => (
							<span
								key={f}
								className="badge badge-slate"
								style={{ fontSize: "0.7rem" }}
							>
								{f}
							</span>
						))}
					</div>
				</div>

				{/* Bottom metrics */}
				<div className="relative z-10">
					<div className="divider" />
					<div className="grid grid-cols-3 gap-4">
						{[
							{ value: "99.9%", label: "Uptime" },
							{ value: "< 2ms", label: "Latency" },
							{ value: "SOC 2", label: "Compliant" },
						].map((m) => (
							<div key={m.label}>
								<p className="stat-number accent" style={{ fontSize: "1.3rem" }}>{m.value}</p>
								<p style={{ fontSize: "0.72rem", color: "var(--text-muted)", marginTop: 4, fontWeight: 500 }}>{m.label}</p>
							</div>
						))}
					</div>
				</div>
			</div>

			{/* ─── Right Panel ─── */}
			<div
				className="flex items-center justify-center p-6 lg:p-12"
				style={{ background: "var(--bg-base)" }}
			>
				<div className="w-full max-w-[400px] animate-fade-up">

					{/* Mobile logo */}
					<div className="lg:hidden flex items-center gap-2 mb-8">
						<div
							className="w-8 h-8 rounded-lg flex items-center justify-center"
							style={{ background: "linear-gradient(135deg, #6366f1, #a855f7)" }}
						>
							<svg viewBox="0 0 20 20" fill="white" className="w-4 h-4">
								<path fillRule="evenodd" d="M5.752 12A13.07 13.07 0 008 14.248v4.002c0 .414.336.75.75.75a5 5 0 004.797-6.414 12.984 12.984 0 005.45-10.848.75.75 0 00-.735-.735 12.984 12.984 0 00-10.849 5.45A5 5 0 001 11.25c.001.414.337.75.751.75h4.002z" clipRule="evenodd"/>
							</svg>
						</div>
						<span className="logo-wordmark">WorkFlow</span>
					</div>

					{/* Heading */}
					<div className="mb-8">
						<h1
							style={{
								fontSize: "2rem",
								fontWeight: 800,
								letterSpacing: "-0.04em",
								color: "var(--text-primary)",
								lineHeight: 1.1,
								marginBottom: 10,
							}}
						>
							Welcome back
						</h1>
						<p style={{ color: "var(--text-muted)", fontSize: "0.9rem" }}>
							Sign in to your workspace to continue
						</p>
					</div>

					{/* Form */}
					<form onSubmit={onSubmit} className="space-y-4">

						{/* Email */}
						<div>
							<label
								htmlFor="email"
								style={{ display: "block", marginBottom: 8, fontSize: "0.8rem", fontWeight: 600, color: "var(--text-secondary)", letterSpacing: "0.02em" }}
							>
								Work Email
							</label>
							<div className="relative">
								<span
									className="absolute left-3.5 top-1/2 -translate-y-1/2"
									style={{ color: "var(--text-muted)", pointerEvents: "none" }}
								>
									<svg viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4">
										<path d="M3 4a2 2 0 00-2 2v1.161l8.441 4.221a1.25 1.25 0 001.118 0L19 7.162V6a2 2 0 00-2-2H3z"/>
										<path d="M19 8.839l-7.77 3.885a2.75 2.75 0 01-2.46 0L1 8.839V14a2 2 0 002 2h14a2 2 0 002-2V8.839z"/>
									</svg>
								</span>
								<input
									id="email"
									type="email"
									value={email}
									onChange={(e) => setEmail(e.target.value)}
									required
									className="premium-input"
									style={{ paddingLeft: 40 }}
									placeholder="you@company.com"
									autoComplete="email"
								/>
							</div>
						</div>

						{/* Password */}
						<div>
							<div className="flex items-center justify-between mb-2">
								<label
									htmlFor="password"
									style={{ fontSize: "0.8rem", fontWeight: 600, color: "var(--text-secondary)", letterSpacing: "0.02em" }}
								>
									Password
								</label>
								<button
									type="button"
									style={{ fontSize: "0.78rem", color: "var(--accent-primary-light)", fontWeight: 500, background: "none", border: "none", cursor: "pointer" }}
								>
									Forgot password?
								</button>
							</div>
							<div className="relative">
								<span
									className="absolute left-3.5 top-1/2 -translate-y-1/2"
									style={{ color: "var(--text-muted)", pointerEvents: "none" }}
								>
									<svg viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4">
										<path fillRule="evenodd" d="M10 1a4.5 4.5 0 00-4.5 4.5V9H5a2 2 0 00-2 2v6a2 2 0 002 2h10a2 2 0 002-2v-6a2 2 0 00-2-2h-.5V5.5A4.5 4.5 0 0010 1zm3 8V5.5a3 3 0 10-6 0V9h6z" clipRule="evenodd"/>
									</svg>
								</span>
								<input
									id="password"
									type={showPass ? "text" : "password"}
									value={password}
									onChange={(e) => setPassword(e.target.value)}
									required
									className="premium-input"
									style={{ paddingLeft: 40, paddingRight: 44 }}
									placeholder="••••••••••••"
									autoComplete="current-password"
								/>
								<button
									type="button"
									onClick={() => setShowPass(!showPass)}
									className="absolute right-3.5 top-1/2 -translate-y-1/2"
									style={{ color: "var(--text-muted)", background: "none", border: "none", cursor: "pointer", padding: 0 }}
								>
									{showPass ? (
										<svg viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4">
											<path fillRule="evenodd" d="M3.28 2.22a.75.75 0 00-1.06 1.06l14.5 14.5a.75.75 0 101.06-1.06l-1.745-1.745a10.029 10.029 0 003.3-4.38 1.651 1.651 0 000-1.185A10.004 10.004 0 009.999 3a9.956 9.956 0 00-4.744 1.194L3.28 2.22zM7.752 6.69l1.092 1.092a2.5 2.5 0 013.374 3.373l1.091 1.092a4 4 0 00-5.557-5.557z" clipRule="evenodd"/>
											<path d="M10.748 13.93l2.523 2.523a9.987 9.987 0 01-3.27.547c-4.258 0-7.894-2.66-9.337-6.41a1.651 1.651 0 010-1.186A10.007 10.007 0 012.839 6.02L6.07 9.252a4 4 0 004.678 4.678z"/>
										</svg>
									) : (
										<svg viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4">
											<path d="M10 12.5a2.5 2.5 0 100-5 2.5 2.5 0 000 5z"/>
											<path fillRule="evenodd" d="M.664 10.59a1.651 1.651 0 010-1.186A10.004 10.004 0 0110 3c4.257 0 7.893 2.66 9.336 6.41.147.381.146.804 0 1.186A10.004 10.004 0 0110 17c-4.257 0-7.893-2.66-9.336-6.41z" clipRule="evenodd"/>
										</svg>
									)}
								</button>
							</div>
						</div>

						{/* Error */}
						{error && (
							<div
								className="rounded-xl p-3.5 flex items-start gap-3"
								style={{
									background: "rgba(244,63,94,0.08)",
									border: "1px solid rgba(244,63,94,0.2)",
									animation: "fade-up 0.3s ease both",
								}}
							>
								<svg viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4 flex-shrink-0 mt-0.5" style={{ color: "var(--accent-rose)" }}>
									<path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-8-5a.75.75 0 01.75.75v4.5a.75.75 0 01-1.5 0v-4.5A.75.75 0 0110 5zm0 10a1 1 0 100-2 1 1 0 000 2z" clipRule="evenodd"/>
								</svg>
								<p style={{ fontSize: "0.82rem", color: "#fda4af", lineHeight: 1.5 }}>{error}</p>
							</div>
						)}

						{/* Submit */}
						<button
							type="submit"
							disabled={loading}
							className="btn-primary w-full mt-2"
							style={{ height: 48, fontSize: "0.9rem", width: "100%" }}
						>
							{loading ? (
								<>
									<svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
										<circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
										<path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
									</svg>
									Authenticating...
								</>
							) : (
								<>
									Sign In
									<svg viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4">
										<path fillRule="evenodd" d="M3 10a.75.75 0 01.75-.75h10.638L10.23 5.29a.75.75 0 111.04-1.08l5.5 5.25a.75.75 0 010 1.08l-5.5 5.25a.75.75 0 11-1.04-1.08l4.158-3.96H3.75A.75.75 0 013 10z" clipRule="evenodd"/>
									</svg>
								</>
							)}
						</button>
					</form>

					{/* Demo hint */}
					<div
						className="mt-8 rounded-xl p-4"
						style={{
							background: "rgba(99,102,241,0.06)",
							border: "1px solid rgba(99,102,241,0.15)",
						}}
					>
						<p style={{ fontSize: "0.78rem", color: "var(--text-muted)", fontWeight: 600, marginBottom: 8, textTransform: "uppercase", letterSpacing: "0.05em" }}>
							Demo Credentials
						</p>
						<div className="space-y-1.5">
							<div className="flex items-center justify-between">
								<span style={{ fontSize: "0.8rem", color: "var(--text-secondary)" }}>Admin</span>
								<span style={{ fontSize: "0.8rem", color: "#a5b4fc", fontFamily: "monospace" }}>admin@example.com / Admin123!</span>
							</div>
							<div className="flex items-center justify-between">
								<span style={{ fontSize: "0.8rem", color: "var(--text-secondary)" }}>Employee</span>
								<span style={{ fontSize: "0.8rem", color: "#a5b4fc", fontFamily: "monospace" }}>employee@example.com</span>
							</div>
						</div>
					</div>

					<p className="mt-6 text-center" style={{ fontSize: "0.75rem", color: "var(--text-muted)" }}>
						© 2026 WorkFlow HRMS · Enterprise Edition
					</p>
				</div>
			</div>
		</div>
	);
}