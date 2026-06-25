"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../../store";
import { switchRole, toggleOnboarding, UserRole } from "../../store/authSlice";
import { removeToast, markNotificationRead, markAllNotificationsRead } from "../../store/hrmsSlice";
import { getInitials, getAvatarColor, formatRelativeTime } from "../../lib/utils";
import {
  Home, Clock, CalendarDays, DollarSign, FileText, Receipt, Target, Trophy,
  GraduationCap, Users, BarChart3, Megaphone, UserPlus, Sparkles, Bell,
  ChevronDown, X, Check, BookOpen, Award, LogOut,
} from "lucide-react";
import { clearCredentials } from "../../store/authSlice";

const roleBottomNav: Record<string, { label: string; href: string; icon: React.ReactNode }[]> = {
  employee: [
    { label: "Home", href: "/dashboard", icon: <Home size={20} /> },
    { label: "Attendance", href: "/attendance", icon: <Clock size={20} /> },
    { label: "Performance", href: "/performance", icon: <Target size={20} /> },
    { label: "Training", href: "/training", icon: <GraduationCap size={20} /> },
    { label: "Contributions", href: "/contributions", icon: <Trophy size={20} /> },
  ],
  manager: [
    { label: "Home", href: "/dashboard", icon: <Home size={20} /> },
    { label: "Team", href: "/team", icon: <Users size={20} /> },
    { label: "Leave", href: "/leave", icon: <CalendarDays size={20} /> },
    { label: "Performance", href: "/performance", icon: <Target size={20} /> },
    { label: "Training", href: "/training", icon: <GraduationCap size={20} /> },
  ],
  hr: [
    { label: "Home", href: "/dashboard", icon: <Home size={20} /> },
    { label: "Recruit", href: "/recruitment", icon: <UserPlus size={20} /> },
    { label: "Analytics", href: "/analytics", icon: <BarChart3 size={20} /> },
    { label: "Training", href: "/training", icon: <GraduationCap size={20} /> },
    { label: "Announce", href: "/announcements", icon: <Megaphone size={20} /> },
  ],
  admin: [
    { label: "Home", href: "/dashboard", icon: <Home size={20} /> },
    { label: "Analytics", href: "/analytics", icon: <BarChart3 size={20} /> },
    { label: "Team", href: "/team", icon: <Users size={20} /> },
    { label: "Training", href: "/training", icon: <GraduationCap size={20} /> },
    { label: "Announce", href: "/announcements", icon: <Megaphone size={20} /> },
  ],
};

const allNavLinks: { label: string; href: string; icon: React.ReactNode; roles: string[] }[] = [
  { label: "Dashboard", href: "/dashboard", icon: <Home size={18} />, roles: ["employee", "manager", "hr", "admin"] },
  { label: "Attendance", href: "/attendance", icon: <Clock size={18} />, roles: ["employee", "manager", "hr", "admin"] },
  { label: "Leave", href: "/leave", icon: <CalendarDays size={18} />, roles: ["employee", "manager", "hr", "admin"] },
  { label: "Payroll", href: "/payroll", icon: <DollarSign size={18} />, roles: ["employee", "manager", "hr", "admin"] },
  { label: "Documents", href: "/documents", icon: <FileText size={18} />, roles: ["employee", "manager", "hr", "admin"] },
  { label: "Expenses", href: "/expenses", icon: <Receipt size={18} />, roles: ["employee", "manager", "hr", "admin"] },
  { label: "Performance", href: "/performance", icon: <Target size={18} />, roles: ["employee", "manager", "hr", "admin"] },
  { label: "Contributions", href: "/contributions", icon: <Trophy size={18} />, roles: ["employee", "manager", "hr", "admin"] },
  { label: "Training", href: "/training", icon: <GraduationCap size={18} />, roles: ["employee", "manager", "hr", "admin"] },
  { label: "Recognition", href: "/recognition", icon: <Award size={18} />, roles: ["employee", "manager", "hr", "admin"] },
  { label: "Team", href: "/team", icon: <Users size={18} />, roles: ["manager", "hr", "admin"] },
  { label: "Recruitment", href: "/recruitment", icon: <UserPlus size={18} />, roles: ["hr", "admin"] },
  { label: "Analytics", href: "/analytics", icon: <BarChart3 size={18} />, roles: ["employee", "manager", "hr", "admin"] },
  { label: "Announcements", href: "/announcements", icon: <Megaphone size={18} />, roles: ["employee", "manager", "hr", "admin"] },
  { label: "HR Copilot", href: "/copilot", icon: <Sparkles size={18} />, roles: ["employee", "manager", "hr", "admin"] },
];

const pageNames: Record<string, string> = {
  "/dashboard": "Dashboard",
  "/attendance": "Attendance",
  "/leave": "Leave Management",
  "/payroll": "Payroll & Compliance",
  "/documents": "Documents",
  "/expenses": "Expenses",
  "/performance": "Performance & Goals",
  "/contributions": "Contributions",
  "/training": "Training & Learning",
  "/recruitment": "Recruitment",
  "/recognition": "Recognition",
  "/announcements": "Announcements",
  "/team": "Team Management",
  "/analytics": "Analytics",
  "/copilot": "HR Copilot",
  "/onboarding": "Onboarding",
};

export default function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const dispatch = useDispatch();
  const user = useSelector((s: RootState) => s.auth.user);
  const toasts = useSelector((s: RootState) => s.hrms.toasts);
  const notifications = useSelector((s: RootState) => s.hrms.notifications);
  const role = user?.role ?? "employee";
  const isOnboarding = user?.isOnboarding ?? false;

  const [showRoleSwitcher, setShowRoleSwitcher] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showMoreNav, setShowMoreNav] = useState(false);
  const roleSwitcherRef = useRef<HTMLDivElement>(null);
  const notifRef = useRef<HTMLDivElement>(null);

  const unreadCount = notifications.filter((n) => !n.read).length;
  const bottomNav = isOnboarding ? [{ label: "Onboarding", href: "/onboarding", icon: <BookOpen size={20} /> }] : (roleBottomNav[role] ?? roleBottomNav.employee);

  // Close dropdowns on outside click
  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (roleSwitcherRef.current && !roleSwitcherRef.current.contains(e.target as Node)) setShowRoleSwitcher(false);
      if (notifRef.current && !notifRef.current.contains(e.target as Node)) setShowNotifications(false);
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  // Auto-dismiss toasts
  useEffect(() => {
    if (toasts.length === 0) return;
    const timer = setTimeout(() => {
      dispatch(removeToast(toasts[0].id));
    }, 3000);
    return () => clearTimeout(timer);
  }, [toasts, dispatch]);

  // Redirect onboarding user
  useEffect(() => {
    if (isOnboarding && pathname !== "/onboarding") {
      router.replace("/onboarding");
    }
  }, [isOnboarding, pathname, router]);

  const pageName = pageNames[pathname] || "WorkFlow";

  return (
    <div className="min-h-screen flex flex-col" style={{ background: "var(--bg-base)" }}>
      {/* ── Header ── */}
      <header
        className="flex items-center justify-between px-4 md:px-6 flex-shrink-0"
        style={{
          height: 56,
          background: "white",
          borderBottom: "1px solid var(--border-light)",
          position: "sticky",
          top: 0,
          zIndex: 50,
          boxShadow: "var(--shadow-sm)",
        }}
      >
        {/* Left: Logo */}
        <div className="flex items-center gap-2">
          <div
            className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
            style={{
              background: "linear-gradient(135deg, var(--primary) 0%, var(--primary-light) 100%)",
              boxShadow: "0 2px 8px rgba(13,148,136,0.3)",
            }}
          >
            <Sparkles size={16} color="white" />
          </div>
          <span style={{ fontWeight: 800, fontSize: "1.1rem", color: "var(--primary)", letterSpacing: "-0.03em" }}>
            WorkFlow
          </span>
        </div>

        {/* Center: Page title (desktop) */}
        <div className="hidden md:block">
          <span style={{ fontWeight: 600, fontSize: "0.9rem", color: "var(--text-primary)" }}>{pageName}</span>
        </div>

        {/* Right: Actions */}
        <div className="flex items-center gap-2">
          {/* Notification Bell */}
          <div className="relative" ref={notifRef}>
            <button
              onClick={() => setShowNotifications(!showNotifications)}
              className="relative w-9 h-9 rounded-xl flex items-center justify-center transition-all"
              style={{ background: "var(--bg-muted)", color: "var(--text-secondary)" }}
              aria-label="Notifications"
            >
              <Bell size={18} />
              {unreadCount > 0 && (
                <span
                  className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] rounded-full flex items-center justify-center"
                  style={{ background: "var(--danger)", color: "white", fontSize: "0.6rem", fontWeight: 700, padding: "0 4px" }}
                >
                  {unreadCount}
                </span>
              )}
            </button>
            {showNotifications && (
              <div
                className="absolute right-0 top-full mt-2 w-80 max-h-96 overflow-y-auto animate-scale-in"
                style={{ background: "white", borderRadius: 16, border: "1px solid var(--border-light)", boxShadow: "var(--shadow-xl)", zIndex: 60 }}
              >
                <div className="flex items-center justify-between p-4" style={{ borderBottom: "1px solid var(--border-light)" }}>
                  <span style={{ fontWeight: 700, fontSize: "0.9rem" }}>Notifications</span>
                  <button onClick={() => dispatch(markAllNotificationsRead())} className="text-xs font-semibold" style={{ color: "var(--primary)", cursor: "pointer", background: "none", border: "none" }}>
                    Mark all read
                  </button>
                </div>
                {notifications.slice(0, 8).map((n) => (
                  <div
                    key={n.id}
                    className="flex items-start gap-3 p-3 cursor-pointer transition-colors"
                    style={{ background: n.read ? "transparent" : "var(--primary-50)", borderBottom: "1px solid var(--border-light)" }}
                    onClick={() => {
                      dispatch(markNotificationRead(n.id));
                      if (n.link) router.push(n.link);
                      setShowNotifications(false);
                    }}
                  >
                    {!n.read && <div className="w-2 h-2 rounded-full mt-1.5 flex-shrink-0" style={{ background: "var(--primary)" }} />}
                    <div className={n.read ? "ml-5" : ""}>
                      <p style={{ fontWeight: 600, fontSize: "0.8rem", color: "var(--text-primary)", marginBottom: 2 }}>{n.title}</p>
                      <p style={{ fontSize: "0.75rem", color: "var(--text-muted)" }}>{n.message}</p>
                      <p style={{ fontSize: "0.65rem", color: "var(--text-muted)", marginTop: 4 }}>{formatRelativeTime(n.timestamp)}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Role Switcher */}
          <div className="relative" ref={roleSwitcherRef}>
            <button
              onClick={() => setShowRoleSwitcher(!showRoleSwitcher)}
              className="flex items-center gap-2 rounded-xl px-3 py-1.5 transition-all"
              style={{ background: "var(--bg-muted)", border: "1px solid var(--border-light)" }}
              aria-label="Switch role"
            >
              <div
                className="avatar avatar-sm"
                style={{ background: user ? getAvatarColor(user.name ?? "U") : "var(--primary)" }}
              >
                {getInitials(user?.name ?? "U")}
              </div>
              <div className="hidden sm:block text-left">
                <p style={{ fontSize: "0.75rem", fontWeight: 600, color: "var(--text-primary)", lineHeight: 1.3 }}>
                  {user?.name ?? "User"}
                </p>
                <p style={{ fontSize: "0.6rem", color: "var(--text-muted)", textTransform: "capitalize" }}>
                  {isOnboarding ? "New Joiner" : role}
                </p>
              </div>
              <ChevronDown size={14} style={{ color: "var(--text-muted)" }} />
            </button>

            {showRoleSwitcher && (
              <div
                className="absolute right-0 top-full mt-2 w-56 animate-scale-in"
                style={{ background: "white", borderRadius: 16, border: "1px solid var(--border-light)", boxShadow: "var(--shadow-xl)", zIndex: 60, overflow: "hidden" }}
              >
                <div className="p-3" style={{ borderBottom: "1px solid var(--border-light)" }}>
                  <p className="section-label" style={{ margin: 0, marginBottom: 4 }}>Switch Role</p>
                </div>
                {(["employee", "manager", "hr", "admin"] as UserRole[]).map((r) => (
                  <button
                    key={r}
                    onClick={() => { dispatch(switchRole(r)); setShowRoleSwitcher(false); }}
                    className="w-full flex items-center gap-3 px-4 py-2.5 transition-colors"
                    style={{
                      background: role === r && !isOnboarding ? "var(--primary-50)" : "transparent",
                      color: role === r && !isOnboarding ? "var(--primary)" : "var(--text-secondary)",
                      border: "none",
                      cursor: "pointer",
                      textAlign: "left",
                      fontSize: "0.85rem",
                      fontWeight: role === r && !isOnboarding ? 600 : 400,
                    }}
                  >
                    <span className="capitalize">{r === "hr" ? "HR Specialist" : r.charAt(0).toUpperCase() + r.slice(1)}</span>
                    {role === r && !isOnboarding && <Check size={14} style={{ marginLeft: "auto", color: "var(--primary)" }} />}
                  </button>
                ))}
                <div className="divider" style={{ margin: "0" }} />
                <button
                  onClick={() => { dispatch(toggleOnboarding()); setShowRoleSwitcher(false); }}
                  className="w-full flex items-center gap-3 px-4 py-2.5 transition-colors"
                  style={{
                    background: isOnboarding ? "var(--accent-50)" : "transparent",
                    color: isOnboarding ? "var(--accent)" : "var(--text-secondary)",
                    border: "none",
                    cursor: "pointer",
                    textAlign: "left",
                    fontSize: "0.85rem",
                    fontWeight: isOnboarding ? 600 : 400,
                  }}
                >
                  <span>🆕 New Joiner (Alex)</span>
                  {isOnboarding && <Check size={14} style={{ marginLeft: "auto", color: "var(--accent)" }} />}
                </button>
                <div className="divider" style={{ margin: "0" }} />
                <button
                  onClick={() => {
                    dispatch(clearCredentials());
                    router.push("/login");
                  }}
                  className="w-full flex items-center gap-3 px-4 py-2.5 transition-colors text-red-500 hover:bg-red-50"
                  style={{
                    border: "none",
                    cursor: "pointer",
                    textAlign: "left",
                    fontSize: "0.85rem",
                    fontWeight: 500,
                  }}
                >
                  <LogOut size={16} />
                  <span>Sign Out</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* ── Mobile Page Title ── */}
      <div className="md:hidden px-4 pt-3 pb-1">
        <p style={{ fontWeight: 700, fontSize: "1.1rem", color: "var(--text-primary)" }}>{pageName}</p>
      </div>

      {/* ── Main Content ── */}
      <main className="flex-1 overflow-y-auto">
        <div className="max-w-6xl mx-auto page-container">{children}</div>
      </main>

      {/* ── Bottom Navigation ── */}
      <nav
        className="md:hidden flex-shrink-0"
        style={{
          position: "fixed",
          bottom: 0,
          left: 0,
          right: 0,
          height: 64,
          background: "white",
          borderTop: "1px solid var(--border-light)",
          boxShadow: "0 -2px 10px rgba(0,0,0,0.05)",
          zIndex: 40,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-around",
          paddingBottom: "env(safe-area-inset-bottom, 0px)",
        }}
      >
        {bottomNav.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className="flex flex-col items-center gap-0.5 py-1 px-2 rounded-lg transition-colors"
              style={{
                color: isActive ? "var(--primary)" : "var(--text-muted)",
                textDecoration: "none",
                minWidth: 56,
              }}
            >
              <div style={{ position: "relative" }}>
                {item.icon}
                {isActive && (
                  <div
                    style={{
                      position: "absolute",
                      top: -4,
                      left: "50%",
                      transform: "translateX(-50%)",
                      width: 20,
                      height: 3,
                      borderRadius: 99,
                      background: "var(--primary)",
                    }}
                  />
                )}
              </div>
              <span style={{ fontSize: "0.6rem", fontWeight: isActive ? 700 : 500 }}>{item.label}</span>
            </Link>
          );
        })}
      </nav>

      {/* ── Desktop Side Navigation ── */}
      <aside
        className="hidden md:flex flex-col fixed left-0 top-14 bottom-0 w-56 overflow-y-auto"
        style={{
          background: "white",
          borderRight: "1px solid var(--border-light)",
          zIndex: 30,
          paddingTop: 12,
        }}
      >
        <nav className="flex-1 px-3 space-y-0.5">
          {allNavLinks
            .filter((l) => l.roles.includes(role))
            .map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className="flex items-center gap-3 px-3 py-2 rounded-lg transition-all"
                  style={{
                    color: isActive ? "var(--primary)" : "var(--text-secondary)",
                    background: isActive ? "var(--primary-50)" : "transparent",
                    fontWeight: isActive ? 600 : 500,
                    fontSize: "0.85rem",
                    textDecoration: "none",
                  }}
                >
                  <span style={{ color: isActive ? "var(--primary)" : "var(--text-muted)" }}>{link.icon}</span>
                  {link.label}
                </Link>
              );
            })}
        </nav>
        <div className="p-3 border-t border-[var(--border-light)]">
          <button
            onClick={() => {
              dispatch(clearCredentials());
              router.push("/login");
            }}
            className="w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-all text-red-500 hover:bg-red-50"
            style={{
              fontWeight: 500,
              fontSize: "0.85rem",
              border: "none",
              cursor: "pointer",
            }}
          >
            <LogOut size={18} />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* ── Desktop content offset ── */}
      <style>{`
        @media (min-width: 768px) {
          main { margin-left: 224px; }
          .page-container { padding-bottom: 32px !important; }
        }
      `}</style>

      {/* ── Toast Container ── */}
      {toasts.length > 0 && (
        <div className="toast-container">
          {toasts.map((t) => (
            <div key={t.id} className={`toast toast-${t.type}`}>
              {t.type === "success" && <Check size={16} />}
              {t.type === "error" && <X size={16} />}
              <span>{t.message}</span>
              <button onClick={() => dispatch(removeToast(t.id))} style={{ marginLeft: "auto", background: "none", border: "none", color: "inherit", cursor: "pointer" }}>
                <X size={14} />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}