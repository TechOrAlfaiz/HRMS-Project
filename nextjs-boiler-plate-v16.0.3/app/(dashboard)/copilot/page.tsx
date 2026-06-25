"use client";
import React, { useState, useRef, useEffect } from "react";
import { Sparkles, Send, User, Bot, Paperclip, ChevronRight, Zap } from "lucide-react";
import { useSelector } from "react-redux";
import { RootState } from "../../../store";

type Message = {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: string;
};

const SUGGESTED_PROMPTS = [
  "Summarize the new remote work policy",
  "How many vacation days do I have left?",
  "Draft a performance review for Alex",
  "What is the standard procedure for onboarding?",
];

const MOCK_RESPONSES: Record<string, string> = {
  "Summarize the new remote work policy": "Based on the latest update (Oct 2023), employees can work remotely up to 3 days a week. Core hours are 10 AM to 3 PM. You must be available on Slack and Zoom during core hours. Equipment stipend of $500 is available for home office setup.",
  "How many vacation days do I have left?": "I've checked your profile. You currently have **12 days of Annual Leave** and **5 days of Sick Leave** remaining for this year. Would you like me to help you apply for leave?",
  "Draft a performance review for Alex": "Here is a draft structure for Alex's review:\n\n**Strengths:** Excellent technical problem-solving, strong communication within the team.\n**Areas for Improvement:** Could take more initiative on cross-team projects.\n**Goals for Next Quarter:** Lead the upcoming frontend migration project.\n\nLet me know if you want me to expand on any of these points.",
  "What is the standard procedure for onboarding?": "The standard onboarding procedure includes:\n1. IT Setup & Equipment delivery (Day 1)\n2. HR Orientation & Benefits enrollment (Day 1-2)\n3. Team introductions & Buddy assignment (Day 2)\n4. Department-specific training modules (Week 1)\n5. 30-day check-in with manager.\n\nYou can track the progress in the Onboarding dashboard.",
  "default": "I'm your HR Copilot. I can help with policies, leave balances, performance reviews, and general HR inquiries. How can I assist you today?"
};

export default function CopilotPage() {
  const user = useSelector((s: RootState) => s.auth.user);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      role: "assistant",
      content: `Hi ${user?.name?.split(" ")[0] || "there"}! I'm WorkFlow Copilot, your AI HR assistant. I can help you with policies, employee data, drafting reviews, or answering HR-related questions. What would you like to do?`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  const handleSend = (text: string) => {
    if (!text.trim()) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      role: "user",
      content: text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsTyping(true);

    // Simulate AI response
    setTimeout(() => {
      let responseContent = MOCK_RESPONSES["default"];
      const matchedPrompt = Object.keys(MOCK_RESPONSES).find(p => text.toLowerCase().includes(p.toLowerCase()));
      if (matchedPrompt) {
        responseContent = MOCK_RESPONSES[matchedPrompt];
      } else if (text.toLowerCase().includes("leave") || text.toLowerCase().includes("vacation")) {
        responseContent = MOCK_RESPONSES["How many vacation days do I have left?"];
      } else if (text.toLowerCase().includes("policy")) {
        responseContent = MOCK_RESPONSES["Summarize the new remote work policy"];
      }

      const aiMsg: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: responseContent,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      
      setMessages((prev) => [...prev, aiMsg]);
      setIsTyping(false);
    }, 1500);
  };

  return (
    <div className="flex flex-col animate-fade-in" style={{ height: "calc(100vh - 120px)", maxHeight: 800 }}>
      {/* Header */}
      <div className="flex items-center justify-between mb-4 flex-shrink-0">
        <div>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: "linear-gradient(135deg, var(--primary) 0%, var(--primary-light) 100%)", boxShadow: "0 2px 8px rgba(13,148,136,0.3)" }}>
              <Sparkles size={16} color="white" />
            </div>
            <h1 style={{ fontSize: "1.5rem", fontWeight: 800, color: "var(--text-primary)", letterSpacing: "-0.02em" }}>HR Copilot</h1>
          </div>
          <p style={{ color: "var(--text-muted)", fontSize: "0.85rem", marginTop: 4 }}>AI-powered assistant for all your HR needs</p>
        </div>
      </div>

      {/* Chat Container */}
      <div className="card flex flex-col flex-1 overflow-hidden" style={{ border: "1px solid var(--border-light)", boxShadow: "var(--shadow-md)" }}>
        
        {/* Messages Area */}
        <div className="flex-1 overflow-y-auto p-4 md:p-6 space-y-6 bg-slate-50/50">
          {messages.map((msg) => (
            <div key={msg.id} className={`flex gap-4 ${msg.role === "user" ? "flex-row-reverse" : ""}`}>
              
              {/* Avatar */}
              <div className="flex-shrink-0 mt-1">
                {msg.role === "assistant" ? (
                  <div className="w-8 h-8 rounded-full flex items-center justify-center" style={{ background: "linear-gradient(135deg, var(--primary) 0%, var(--primary-light) 100%)" }}>
                    <Sparkles size={14} color="white" />
                  </div>
                ) : (
                  <div className="w-8 h-8 rounded-full flex items-center justify-center bg-zinc-800 text-white font-bold text-xs">
                    {user?.name?.charAt(0) || "U"}
                  </div>
                )}
              </div>

              {/* Message Bubble */}
              <div className={`flex flex-col ${msg.role === "user" ? "items-end" : "items-start"} max-w-[80%]`}>
                <div className="flex items-center gap-2 mb-1 px-1">
                  <span style={{ fontSize: "0.75rem", fontWeight: 600, color: "var(--text-secondary)" }}>
                    {msg.role === "assistant" ? "Copilot" : "You"}
                  </span>
                  <span style={{ fontSize: "0.65rem", color: "var(--text-muted)" }}>{msg.timestamp}</span>
                </div>
                
                <div 
                  className={`p-4 rounded-2xl ${msg.role === "user" ? "bg-zinc-800 text-white rounded-tr-sm" : "bg-white border shadow-sm rounded-tl-sm"}`}
                  style={{ fontSize: "0.9rem", lineHeight: 1.6, whiteSpace: "pre-wrap" }}
                >
                  {msg.content}
                </div>
              </div>

            </div>
          ))}

          {/* Typing Indicator */}
          {isTyping && (
            <div className="flex gap-4">
              <div className="flex-shrink-0 mt-1">
                <div className="w-8 h-8 rounded-full flex items-center justify-center" style={{ background: "linear-gradient(135deg, var(--primary) 0%, var(--primary-light) 100%)" }}>
                  <Sparkles size={14} color="white" />
                </div>
              </div>
              <div className="flex flex-col items-start max-w-[80%]">
                <div className="flex items-center gap-2 mb-1 px-1">
                  <span style={{ fontSize: "0.75rem", fontWeight: 600, color: "var(--text-secondary)" }}>Copilot</span>
                </div>
                <div className="p-4 rounded-2xl bg-white border shadow-sm rounded-tl-sm flex items-center gap-1.5 h-12">
                  <div className="w-2 h-2 rounded-full bg-teal-500 animate-bounce" style={{ animationDelay: "0ms" }} />
                  <div className="w-2 h-2 rounded-full bg-teal-500 animate-bounce" style={{ animationDelay: "150ms" }} />
                  <div className="w-2 h-2 rounded-full bg-teal-500 animate-bounce" style={{ animationDelay: "300ms" }} />
                </div>
              </div>
            </div>
          )}
          
          <div ref={bottomRef} />
        </div>

        {/* Suggested Prompts (only if just 1 message) */}
        {messages.length === 1 && !isTyping && (
          <div className="px-4 py-3 bg-white border-t border-slate-100 flex gap-2 overflow-x-auto no-scrollbar">
            {SUGGESTED_PROMPTS.map((prompt, i) => (
              <button
                key={i}
                onClick={() => handleSend(prompt)}
                className="flex items-center gap-1.5 flex-shrink-0 px-3 py-1.5 rounded-full border border-teal-100 bg-teal-50 hover:bg-teal-100 text-teal-800 transition-colors"
                style={{ fontSize: "0.75rem", fontWeight: 500 }}
              >
                <Zap size={12} className="text-teal-600" />
                {prompt}
              </button>
            ))}
          </div>
        )}

        {/* Input Area */}
        <div className="p-4 bg-white border-t" style={{ borderColor: "var(--border-light)" }}>
          <div className="relative flex items-end gap-2 bg-slate-50 p-2 rounded-2xl border border-slate-200 focus-within:border-teal-400 focus-within:ring-1 focus-within:ring-teal-400 transition-all">
            <button className="p-2 text-slate-400 hover:text-slate-600 transition-colors rounded-xl hover:bg-slate-200">
              <Paperclip size={18} />
            </button>
            
            <textarea
              className="flex-1 bg-transparent border-none focus:ring-0 resize-none p-2 max-h-32 text-sm"
              style={{ minHeight: "44px" }}
              placeholder="Ask Copilot anything..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  handleSend(input);
                }
              }}
              rows={1}
            />
            
            <button
              onClick={() => handleSend(input)}
              disabled={!input.trim() || isTyping}
              className="p-3 bg-teal-600 text-white rounded-xl hover:bg-teal-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors shadow-sm"
            >
              <Send size={16} />
            </button>
          </div>
          <p className="text-center text-xs text-slate-400 mt-3">Copilot can make mistakes. Consider verifying important information.</p>
        </div>
        
      </div>
    </div>
  );
}
