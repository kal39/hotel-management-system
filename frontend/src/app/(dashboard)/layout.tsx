// frontend/src/app/(dashboard)/layout.tsx
"use client";

import React from "react";
import Link from "next/link";
import { useTheme } from "@/context/ThemeContext";

export default function DashboardGroupLayout({ children }: { children: React.ReactNode }) {
  const { isDarkMode, toggleTheme } = useTheme();

  return (
    <div className={`min-h-screen font-sans transition-colors duration-500 ${
      isDarkMode ? "bg-zinc-950 text-zinc-100" : "bg-[#fdfbf7] text-zinc-900"
    }`}>
      
      {/* MASTER DASHBOARD NAVIGATION */}
      <header className={`w-full border-b backdrop-blur-md px-6 lg:px-16 py-5 flex items-center justify-between sticky top-0 z-50 transition-colors duration-500 ${
        isDarkMode ? "border-zinc-900 bg-zinc-950/80" : "border-stone-200 bg-[#fdfbf7]/80"
      }`}>
        <Link href="/dashboard" className={`text-xs font-black tracking-[0.3em] uppercase transition-colors ${
          isDarkMode ? "text-white" : "text-zinc-900"
        }`}>
          LUXE STAY <span className={`font-serif italic font-light ${isDarkMode ? "text-blue-400" : "text-blue-600"}`}>Athenaeum Core</span>
        </Link>
        
        <div className="flex items-center gap-4">
          {/* INTERACTIVE BORDER-ONLY SWITCH KEY */}
          <button
            type="button"
            onClick={toggleTheme}
            className={`text-[10px] font-black tracking-widest uppercase px-4 py-2.5 rounded-xl border transition-all bg-transparent cursor-pointer active:scale-95 select-none ${
              isDarkMode 
                ? "border-zinc-800 text-amber-400 hover:border-zinc-600 hover:text-amber-300" 
                : "border-stone-400 text-stone-700 hover:border-stone-900 hover:text-zinc-950"
            }`}
          >
            {isDarkMode ? "☀️ Light View" : "🌙 Dark View"}
          </button>

          <Link 
            href="/booking" 
            className="bg-amber-500 hover:bg-amber-400 text-zinc-950 font-black text-[10px] tracking-widest uppercase px-5 py-2.5 rounded-xl transition-all shadow-lg shadow-amber-500/20"
          >
            Book Your Stay
          </Link>
        </div>
      </header>

      {children}
    </div>
  );
}