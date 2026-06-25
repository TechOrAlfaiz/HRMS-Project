'use client';

import { useState } from "react";

type Candidate = {
	id: string;
	name: string;
	email: string;
	role: string;
	status: 'Applied' | 'Screening' | 'Interviewing' | 'Offered' | 'Rejected';
	appliedDate: string;
};

export default function RecruitmentPage() {
	const [candidates, setCandidates] = useState<Candidate[]>([
		{ id: "1", name: "Alice Johnson", email: "alice.j@example.com", role: "Frontend Developer", status: "Interviewing", appliedDate: "2026-06-20" },
		{ id: "2", name: "Bob Smith", email: "bob.smith@example.com", role: "Backend Engineer", status: "Offered", appliedDate: "2026-06-18" },
		{ id: "3", name: "Charlie Davis", email: "charlie.d@example.com", role: "Product Manager", status: "Screening", appliedDate: "2026-06-22" },
		{ id: "4", name: "Diana Prince", email: "diana.p@example.com", role: "UI/UX Designer", status: "Applied", appliedDate: "2026-06-24" },
		{ id: "5", name: "Ethan Hunt", email: "ethan.h@example.com", role: "Security Architect", status: "Rejected", appliedDate: "2026-06-15" }
	]);

	const [filterStatus, setFilterStatus] = useState<string>("All");

	const filteredCandidates = candidates.filter(c => filterStatus === "All" || c.status === filterStatus);

	const statusColors: Record<Candidate['status'], { bg: string; text: string; border: string }> = {
		Applied: { bg: "rgba(99,102,241,0.12)", text: "#a5b4fc", border: "rgba(99,102,241,0.25)" },
		Screening: { bg: "rgba(245,158,11,0.12)", text: "#fcd34d", border: "rgba(245,158,11,0.25)" },
		Interviewing: { bg: "rgba(168,85,247,0.12)", text: "#c084fc", border: "rgba(168,85,247,0.25)" },
		Offered: { bg: "rgba(16,185,129,0.12)", text: "#6ee7b7", border: "rgba(16,185,129,0.25)" },
		Rejected: { bg: "rgba(244,63,94,0.12)", text: "#fda4af", border: "rgba(244,63,94,0.25)" }
	};

	return (
		<div className="max-w-6xl mx-auto space-y-8 animate-fade-in">
			{/* Header */}
			<div className="animate-fade-up">
				<p style={{ fontSize: "0.72rem", fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", color: "var(--text-muted)", marginBottom: 6 }}>
					HR & Talent
				</p>
				<h1 style={{ fontSize: "2rem", fontWeight: 800, letterSpacing: "-0.04em", background: "linear-gradient(135deg, #f1f5f9 0%, #94a3b8 80%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text", marginBottom: 6 }}>
					Recruitment Board
				</h1>
				<p style={{ color: "var(--text-muted)", fontSize: "0.875rem" }}>Monitor jobs applications, screen applicants, and organize scheduled interviews.</p>
			</div>

			{/* Filter Tabs */}
			<div className="flex gap-2 border-b border-zinc-800 pb-4">
				{["All", "Applied", "Screening", "Interviewing", "Offered", "Rejected"].map((status) => (
					<button
						key={status}
						onClick={() => setFilterStatus(status)}
						style={{
							padding: "6px 14px",
							borderRadius: 10,
							fontSize: "0.8rem",
							fontWeight: 600,
							cursor: "pointer",
							background: filterStatus === status ? "rgba(255,255,255,0.06)" : "transparent",
							border: filterStatus === status ? "1px solid var(--border-subtle)" : "1px solid transparent",
							color: filterStatus === status ? "var(--text-primary)" : "var(--text-muted)",
							transition: "all 0.15s ease"
						}}
					>
						{status}
					</button>
				))}
			</div>

			{/* Candidates List */}
			<div className="glass-card p-6">
				<table style={{ width: "100%", borderCollapse: "collapse", textAlign: "left" }}>
					<thead>
						<tr style={{ borderBottom: "1px solid var(--border-subtle)" }}>
							<th style={{ padding: "12px 16px", color: "var(--text-muted)", fontSize: "0.75rem", textTransform: "uppercase", fontWeight: 700 }}>Candidate</th>
							<th style={{ padding: "12px 16px", color: "var(--text-muted)", fontSize: "0.75rem", textTransform: "uppercase", fontWeight: 700 }}>Role</th>
							<th style={{ padding: "12px 16px", color: "var(--text-muted)", fontSize: "0.75rem", textTransform: "uppercase", fontWeight: 700 }}>Applied Date</th>
							<th style={{ padding: "12px 16px", color: "var(--text-muted)", fontSize: "0.75rem", textTransform: "uppercase", fontWeight: 700 }}>Status</th>
						</tr>
					</thead>
					<tbody>
						{filteredCandidates.map((c) => (
							<tr key={c.id} style={{ borderBottom: "1px solid var(--border-subtle)" }}>
								<td style={{ padding: "16px" }}>
									<div className="font-semibold text-white">{c.name}</div>
									<div className="text-xs text-zinc-500">{c.email}</div>
								</td>
								<td style={{ padding: "16px", color: "var(--text-secondary)" }}>{c.role}</td>
								<td style={{ padding: "16px", color: "var(--text-muted)", fontSize: "0.85rem" }}>{c.appliedDate}</td>
								<td style={{ padding: "16px" }}>
									<span style={{
										display: "inline-flex",
										padding: "3px 10px",
										borderRadius: 99,
										fontSize: "0.72rem",
										fontWeight: 700,
										textTransform: "uppercase",
										background: statusColors[c.status].bg,
										border: `1px solid ${statusColors[c.status].border}`,
										color: statusColors[c.status].text
									}}>
										{c.status}
									</span>
								</td>
							</tr>
						))}
					</tbody>
				</table>
			</div>
		</div>
	);
}
