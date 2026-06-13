"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  BarChart2,
  BookOpen,
  ChevronLeft,
  ChevronRight,
  LayoutDashboard,
  Settings,
  type LucideIcon,
} from "lucide-react";
import { useState } from "react";
import { cn } from "@/utils/cn";

interface NavItem {
  label: string;
  icon: LucideIcon;
}

const navItems: NavItem[] = [
  { label: "Dashboard", icon: LayoutDashboard },
  { label: "Courses", icon: BookOpen },
  { label: "Progress", icon: BarChart2 },
  { label: "Settings", icon: Settings },
];

export function Sidebar() {
  const [activeNav, setActiveNav] = useState("Dashboard");
  const [isCollapsed, setIsCollapsed] = useState(false);

  return (
    <>
      <motion.aside
        className={cn(
          "sticky top-0 hidden h-screen shrink-0 flex-col border-r border-border bg-[#0b0b14]/90 px-3 py-5 backdrop-blur-xl md:flex",
          isCollapsed ? "w-16" : "w-16 lg:w-52",
        )}
        aria-label="Primary navigation"
      >
        <header className="flex h-12 items-center px-2">
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-violet-600 font-display text-sm font-bold text-white">
            L
          </span>
          <AnimatePresence>
            {!isCollapsed && (
              <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="ml-3 hidden font-display text-sm font-bold text-white lg:block"
              >
                Lumina
              </motion.span>
            )}
          </AnimatePresence>
        </header>
        <nav className="mt-10 flex flex-1 flex-col gap-2">
          {navItems.map(({ label, icon: Icon }) => {
            const active = activeNav === label;
            return (
              <button
                key={label}
                type="button"
                onClick={() => setActiveNav(label)}
                className={cn(
                  "relative flex h-11 items-center rounded-xl px-2 text-sm text-slate-500 transition-colors hover:text-white",
                  active && "text-white",
                )}
                aria-current={active ? "page" : undefined}
              >
                {active && (
                  <motion.span
                    layoutId="nav-highlight"
                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                    className="absolute inset-0 rounded-xl border border-violet-400/15 bg-violet-500/10"
                  />
                )}
                <Icon className="relative z-10 shrink-0" size={20} />
                <AnimatePresence>
                  {!isCollapsed && (
                    <motion.span
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="relative z-10 ml-3 hidden lg:block"
                    >
                      {label}
                    </motion.span>
                  )}
                </AnimatePresence>
              </button>
            );
          })}
        </nav>
        <button
          type="button"
          onClick={() => setIsCollapsed((value) => !value)}
          className="mb-4 hidden h-10 items-center rounded-xl px-2 text-slate-500 transition-colors hover:bg-white/5 hover:text-white lg:flex"
          aria-label={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
        >
          {isCollapsed ? <ChevronRight size={20} /> : <ChevronLeft size={20} />}
          {!isCollapsed && <span className="ml-3 text-sm">Collapse</span>}
        </button>
        <footer className="flex items-center border-t border-border pt-4">
          <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-gradient-to-br from-violet-500 to-cyan-400 text-xs font-bold text-white">
            AM
          </span>
          {!isCollapsed && (
            <span className="ml-3 hidden min-w-0 lg:block">
              <strong className="block truncate text-xs font-medium text-white">Alex Morgan</strong>
              <small className="block truncate text-[10px] text-slate-500">Student</small>
            </span>
          )}
        </footer>
      </motion.aside>
      <BottomNav activeNav={activeNav} onChange={setActiveNav} />
    </>
  );
}

interface BottomNavProps {
  activeNav: string;
  onChange: (label: string) => void;
}

function BottomNav({ activeNav, onChange }: BottomNavProps) {
  return (
    <nav className="fixed inset-x-3 bottom-3 z-50 flex h-16 items-center justify-around rounded-2xl border border-white/10 bg-[#10101c]/90 px-2 shadow-2xl backdrop-blur-xl md:hidden">
      {navItems.map(({ label, icon: Icon }) => (
        <button
          key={label}
          type="button"
          onClick={() => onChange(label)}
          className={cn(
            "relative grid h-11 w-12 place-items-center rounded-xl text-slate-500",
            activeNav === label && "text-white",
          )}
          aria-label={label}
        >
          {activeNav === label && (
            <motion.span
              layoutId="mobile-nav-highlight"
              className="absolute inset-0 rounded-xl bg-violet-500/15"
            />
          )}
          <Icon className="relative z-10" size={20} />
        </button>
      ))}
    </nav>
  );
}
