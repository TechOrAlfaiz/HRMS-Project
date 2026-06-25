'use client';

import { useState, useRef, useEffect, useCallback, KeyboardEvent } from "react";
import { useSelector } from "react-redux";
import { RootState } from "../../../store";

type Message = {
	sender: 'user' | 'ai';
	text: string;
	time: string;
};

export default function AICopilotPage() {
	const currentUser = useSelector((state: RootState) => state.auth.user);
	const userId = currentUser?.id ?? "";

	const [messages, setMessages] = useState<Message[]>([
		{
			sender: 'ai',
			text: "Hi! I am your HR AI assistant. How can I help you today? You can ask me about your attendance, tasks, salary, or the active employee directory.",
			time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
		}
	]);

	const [input, setInput] = useState("");
	const [sending, setSending] = useState(false);
	const chatEndRef = useRef<HTMLDivElement>(null);

	const scrollToBottom = useCallback(() => {
		chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
	}, []);

	useEffect(() => {
		scrollToBottom();
	}, [messages, scrollToBottom]);

	const handleSend = useCallback(async () => {
		if (!input.trim() || sending) return;

		const userText = input.trim();
		setInput("");
		setSending(true);

		const currentTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

		// Append user message
		setMessages(prev => [...prev, {
			sender: 'user',
			text: userText,
			time: currentTime
		}]);

		try {
			const backendUrl = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5056";
			const res = await fetch(`${backendUrl}/api/copilot`, {
				method: 'POST',
				headers: {
					'Content-Type': 'application/json'
				},
				body: JSON.stringify({
					prompt: userText,
					userId
				})
			});

			if (!res.ok) {
				throw new Error("Failed to communicate with AI helper");
			}

			const data = await res.json();

			setMessages(prev => [...prev, {
				sender: 'ai',
				text: data.response || "Sorry, I could not process that request.",
				time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
			}]);
		} catch (err: any) {
			setMessages(prev => [...prev, {
				sender: 'ai',
				text: `Error: ${err.message || "Something went wrong."}`,
				time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
			}]);
		} finally {
			setSending(false);
		}
	}, [input, sending, userId]);

	const handleKeyDown = useCallback((e: KeyboardEvent<HTMLInputElement>) => {
		if (e.key === 'Enter') {
			handleSend();
		}
	}, [handleSend]);

	return (
		<div className="mx-auto min-h-screen w-full max-w-4xl p-8 text-white flex flex-col">
			<div className="mb-6">
				<h1 className="text-4xl font-extrabold tracking-tight">AI Copilot</h1>
				<p className="text-sm text-zinc-400 mt-1">Interact with our virtual HR coordinator to access reports, shifts, and directories.</p>
			</div>

			<div className="flex-1 border border-zinc-850 bg-zinc-900/30 rounded-3xl p-6 flex flex-col h-[550px] backdrop-blur-md">
				<div className="flex-1 space-y-4 overflow-y-auto pr-2 scrollbar-thin scrollbar-thumb-zinc-850">
					{messages.map((msg, index) => {
						const isAi = msg.sender === 'ai';
						return (
							<div
								key={index}
								className={`flex gap-3 max-w-[80%] ${isAi ? 'mr-auto' : 'ml-auto flex-row-reverse'}`}
							>
								<div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${isAi ? 'bg-zinc-800 border border-zinc-700 text-zinc-300' : 'bg-white text-black'}`}>
									{isAi ? "AI" : "ME"}
								</div>
								<div className={`rounded-2xl p-4 text-sm ${isAi ? 'bg-zinc-900/60 border border-zinc-850 text-zinc-200' : 'bg-white text-black'}`}>
									<p>{msg.text}</p>
									<span className={`text-[10px] mt-1 block text-right ${isAi ? 'text-zinc-550' : 'text-zinc-500'}`}>{msg.time}</span>
								</div>
							</div>
						);
					})}
					<div ref={chatEndRef} />
				</div>

				<div className="mt-6 border-t border-zinc-850 pt-4 flex gap-3">
					<input
						value={input}
						onChange={(e) => setInput(e.target.value)}
						onKeyDown={handleKeyDown}
						className="flex-1 rounded-2xl border border-zinc-800 bg-zinc-950 px-4 py-3 text-sm text-white placeholder-zinc-600 focus:outline-none focus:ring-1 focus:ring-white transition-all"
						placeholder="Ask: 'Show my tasks' or 'What is my annual salary status?'..."
						disabled={sending}
					/>
					<button
						onClick={handleSend}
						disabled={sending || !input.trim()}
						className="rounded-2xl bg-white text-black hover:bg-zinc-200 px-6 py-3 text-sm font-bold transition-all disabled:opacity-50"
					>
						{sending ? "Sending..." : "Send"}
					</button>
				</div>
			</div>
		</div>
	);
}
