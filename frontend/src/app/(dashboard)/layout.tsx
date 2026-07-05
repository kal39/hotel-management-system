"use client";

import React from "react";
import Link from "next/link";
import { useTheme } from "@/context/ThemeContext";

export default function DashboardGroupLayout({ children }: { children: React.ReactNode }) {
  const { isDarkMode, toggleTheme } = useTheme();

  return (
    <div className={`min-h-screen relative font-sans transition-colors duration-500 overflow-x-hidden ${
      isDarkMode ? "bg-zinc-950 text-zinc-100" : "bg-[#fdfbf7] text-zinc-900"
    }`}>
      
      {/* LUXURY GLASSMORPHISM BACKGROUND SHARDS */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0 select-none">
        <div className={`absolute top-[-10%] right-[-10%] w-[600px] h-[600px] rounded-full blur-[150px] opacity-20 transition-all duration-700 ${
          isDarkMode ? "bg-amber-500/30" : "bg-amber-500/10"
        }`} />
        <div className={`absolute bottom-[20%] left-[-10%] w-[500px] h-[500px] rounded-full blur-[130px] opacity-20 transition-all duration-700 ${
          isDarkMode ? "bg-blue-500/20" : "bg-blue-400/10"
        }`} />
      </div>

      {/* FIXED STRUCTURE LAYER FRAMEWORK */}
      <div className="relative z-10 flex flex-col min-h-screen">
        
        {/* MASTER GLASSMORPHISM NAVIGATION HEADER */}
        <header className={`w-full border-b backdrop-blur-xl px-6 lg:px-16 py-4 flex items-center justify-between sticky top-0 z-50 transition-all duration-500 ${
          isDarkMode 
            ? "border-zinc-900/80 bg-zinc-950/70 shadow-[0_4px_30px_rgba(0,0,0,0.4)]" 
            : "border-stone-200/80 bg-[#fdfbf7]/70 shadow-[0_4px_30px_rgba(0,0,0,0.05)]"
        }`}>
          <Link href="/dashboard" className="group flex flex-col text-left">
            <span className={`text-[10px] font-black tracking-[0.35em] uppercase transition-colors ${
              isDarkMode ? "text-white" : "text-zinc-900"
            }`}>
              LUXE STAY
            </span>
            <span className={`text-[9px] font-serif italic font-light tracking-wide -mt-0.5 transition-colors ${
              isDarkMode ? "text-amber-500/80" : "text-amber-600"
            }`}>
              Athenaeum Core Infrastructure
            </span>
          </Link>
          
          <div className="flex items-center gap-4">
            {/* INTERACTIVE COMPACT THEME SWITCH TOGGLE */}
            <button
              type="button"
              onClick={toggleTheme}
              className={`text-[9px] font-mono font-black tracking-widest uppercase h-10 px-4 rounded-xl border backdrop-blur-md transition-all active:scale-95 select-none ${
                isDarkMode 
                  ? "border-zinc-800 bg-zinc-900/50 text-amber-400 hover:border-zinc-700 hover:text-amber-300 shadow-inner shadow-black/40" 
                  : "border-stone-300 bg-white/50 text-stone-700 hover:border-stone-500 hover:text-zinc-950 shadow-sm"
              }`}
            >
              {isDarkMode ? "☀️ Light Mode" : "🌙 Enforce Dark"}
            </button>

            <Link 
              href="/booking" 
              className="bg-amber-500 hover:bg-amber-400 text-zinc-950 font-mono font-black text-[9px] tracking-widest uppercase h-10 px-5 flex items-center justify-center rounded-xl transition-all shadow-lg shadow-amber-500/20 active:scale-95"
            >
              Book Your Stay
            </Link>
          </div>
        </header>

        {/* COMPONENT CONTENT LAYOUT HOUSING */}
        <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-8 py-8 md:py-12">
          {children}
        </main>
      </div>
    </div>
  );
}