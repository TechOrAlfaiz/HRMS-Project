'use client';

import { useState } from "react";

type Announcement = {
	id: string;
	title: string;
	content: string;
	author: string;
	date: string;
	category: 'General' | 'Event' | 'Policy' | 'System';
};

export default function AnnouncementsPage() {
	const [announcements, setAnnouncements] = useState<Announcement[]>([
		{ id: "1", title: "New Health Insurance Policy 2026", content: "We are pleased to introduce the updated health insurance cover starting next month. Please review the Documents tab for detailed benefit structures.", author: "HR Department", date: "2026-06-24", category: "Policy" },
		{ id: "2", title: "Annual Technical Retreat", content: "Our annual team meetup has been scheduled for September 12-15 in Lake Tahoe. Pack your bags! Registration details will follow soon.", author: "Internal Events Team", date: "2026-06-22", category: "Event" },
		{ id: "3", title: "Scheduled Database Maintenance", content: "The main payroll system and HR database will undergo a scheduled maintenance on Saturday, June 28th between 02:00 AM and 06:00 AM UTC.", author: "DevOps Team", date: "2026-06-21", category: "System" },
		{ id: "4", title: "Welcome our new UI/UX Designer!", content: "Join us in welcoming Sarah Connor who has joined our Design Team as a Senior UX Specialist. Sarah is excited to collaborate with the engineering team.", author: "Design Group", date: "2026-06-19", category: "General" }
	]);

	const [newTitle, setNewTitle] = useState("");
	const [newContent, setNewContent] = useState("");
	const [newCategory, setNewCategory] = useState<Announcement['category']>("General");

	const handleAddAnnouncement = (e: React.FormEvent) => {
		e.preventDefault();
		if (!newTitle.trim() || !newContent.trim()) return;

		const newItem: Announcement = {
			id: Date.now().toString(),
			title: newTitle.trim(),
			content: newContent.trim(),
			author: "System Administrator",
			date: new Date().toISOString().split('T')[0],
			category: newCategory
		};

		setAnnouncements([newItem, ...announcements]);
		setNewTitle("");
		setNewContent("");
		setNewCategory("General");
	};

	const categoryStyles: Record<Announcement['category'], { bg: string; text: string; border: string }> = {
		General: { bg: "rgba(99,102,241,0.12)", text: "#a5b4fc", border: "rgba(99,102,241,0.25)" },
		Event: { bg: "rgba(168,85,247,0.12)", text: "#c084fc", border: "rgba(168,85,247,0.25)" },
		Policy: { bg: "rgba(16,185,129,0.12)", text: "#6ee7b7", border: "rgba(16,185,129,0.25)" },
		System: { bg: "rgba(245,158,11,0.12)", text: "#fcd34d", border: "rgba(245,158,11,0.25)" }
	};

	return (
		<div className="max-w-6xl mx-auto space-y-8 animate-fade-in">
			{/* Header */}
			<div className="animate-fade-up">
				<p style={{ fontSize: "0.72rem", fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", color: "var(--text-muted)", marginBottom: 6 }}>
					Communication
				</p>
				<h1 style={{ fontSize: "2rem", fontWeight: 800, letterSpacing: "-0.04em", background: "linear-gradient(135deg, #f1f5f9 0%, #94a3b8 80%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text", marginBottom: 6 }}>
					Company Announcements
				</h1>
				<p style={{ color: "var(--text-muted)", fontSize: "0.875rem" }}>Broadcast announcements, policy directives, or event notifications to the workforce.</p>
			</div>

			<div className="grid gap-8 md:grid-cols-3 animate-fade-up-1">
				{/* Post Form */}
				<div className="md:col-span-1">
					<div className="glass-card p-6">
						<h2 style={{ fontSize: "1.1rem", fontWeight: 800, letterSpacing: "-0.02em", color: "var(--text-primary)", marginBottom: 12 }}>
							Create Announcement
						</h2>
						<form onSubmit={handleAddAnnouncement} className="space-y-4">
							<div>
								<label style={{ display: "block", marginBottom: 6, fontSize: "0.75rem", fontWeight: 700, color: "var(--text-muted)", letterSpacing: "0.06em", textTransform: "uppercase" }}>Title</label>
								<input
									type="text"
									value={newTitle}
									onChange={(e) => setNewTitle(e.target.value)}
									placeholder="Announcement Title"
									className="premium-input"
									required
								/>
							</div>
							<div>
								<label style={{ display: "block", marginBottom: 6, fontSize: "0.75rem", fontWeight: 700, color: "var(--text-muted)", letterSpacing: "0.06em", textTransform: "uppercase" }}>Category</label>
								<select
									value={newCategory}
									onChange={(e) => setNewCategory(e.target.value as Announcement['category'])}
									className="w-full rounded-xl border border-zinc-800 bg-zinc-950 px-3.5 py-2.5 text-white focus:outline-none focus:ring-2 focus:ring-white transition-all text-sm"
								>
									<option value="General">General</option>
									<option value="Event">Event</option>
									<option value="Policy">Policy</option>
									<option value="System">System</option>
								</select>
							</div>
							<div>
								<label style={{ display: "block", marginBottom: 6, fontSize: "0.75rem", fontWeight: 700, color: "var(--text-muted)", letterSpacing: "0.06em", textTransform: "uppercase" }}>Content</label>
								<textarea
									value={newContent}
									onChange={(e) => setNewContent(e.target.value)}
									placeholder="Write your announcement details here..."
									rows={4}
									className="premium-input"
									style={{ height: "auto", padding: "10px 14px", resize: "none" }}
									required
								/>
							</div>
							<button
								type="submit"
								className="btn-primary"
								style={{ width: "100%", height: 44 }}
							>
								Broadcast Post
							</button>
						</form>
					</div>
				</div>

				{/* Announcements Feed */}
				<div className="md:col-span-2 space-y-6">
					{announcements.map((item) => (
						<div key={item.id} className="glass-card p-6 relative overflow-hidden">
							<div className="flex items-start justify-between mb-4">
								<div>
									<span style={{
										display: "inline-flex",
										padding: "2px 8px",
										borderRadius: 6,
										fontSize: "0.68rem",
										fontWeight: 700,
										textTransform: "uppercase",
										background: categoryStyles[item.category].bg,
										border: `1px solid ${categoryStyles[item.category].border}`,
										color: categoryStyles[item.category].text,
										marginBottom: 10
									}}>
										{item.category}
									</span>
									<h3 style={{ fontSize: "1.15rem", fontWeight: 800, color: "var(--text-primary)", letterSpacing: "-0.02em" }}>{item.title}</h3>
								</div>
								<span style={{ fontSize: "0.75rem", color: "var(--text-muted)" }}>{item.date}</span>
							</div>
							<p style={{ color: "var(--text-secondary)", fontSize: "0.875rem", lineHeight: 1.6, marginBottom: 12 }}>{item.content}</p>
							<div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: "0.78rem", color: "var(--text-muted)", fontWeight: 500 }}>
								<span>By {item.author}</span>
							</div>
						</div>
					))}
				</div>
			</div>
		</div>
	);
}
