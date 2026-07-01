"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function Navbar() {
  const router = useRouter();
  const [theme, setTheme] = useState("dark");

  // Sync theme status on initial runtime mount
  useEffect(() => {
    const savedTheme = localStorage.getItem("theme") || "dark";
    setTheme(savedTheme);
    if (savedTheme === "light") {
      document.documentElement.classList.add("light");
    } else {
      document.documentElement.classList.remove("light");
    }
  }, []);

  const toggleTheme = () => {
    if (theme === "dark") {
      setTheme("light");
      localStorage.setItem("theme", "light");
      document.documentElement.classList.add("light");
    } else {
      setTheme("dark");
      localStorage.setItem("theme", "dark");
      document.documentElement.classList.remove("light");
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    router.push("/login");
  };

  return (
    <nav className="w-full backdrop-blur-xl bg-zinc-950/80 light:bg-white/80 border-b border-zinc-900 light:border-zinc-200 fixed top-0 z-50 px-8 py-4 flex justify-between items-center transition-colors">
      <Link href="/" className="text-xl font-black tracking-widest bg-gradient-to-r from-blue-500 via-blue-400 to-indigo-500 bg-clip-text text-transparent">
        LUXE STAY
      </Link>
      
      <div className="flex gap-4 md:gap-6 items-center">
        <Link href="/dashboard" className="text-zinc-400 light:text-zinc-600 hover:text-blue-500 font-medium text-sm transition-colors">
          Dashboard
        </Link>

        {/* Functional Theme Switch Node */}
        <button 
          onClick={toggleTheme}
          className="p-2 rounded-xl border border-zinc-800 light:border-zinc-200 bg-zinc-900/50 light:bg-zinc-100 hover:bg-zinc-800 light:hover:bg-zinc-200 transition-all text-xs"
          aria-label="Toggle Interface Mode"
        >
          {theme === "dark" ? "☀️ LIGHT" : "🌙 DARK"}
        </button>

        <button 
          onClick={handleLogout} 
          className="bg-zinc-900 light:bg-zinc-100 hover:bg-zinc-800 light:hover:bg-zinc-200 text-zinc-300 light:text-zinc-700 border border-zinc-800 light:border-zinc-200 rounded-xl px-4 py-2 text-xs font-semibold tracking-wide transition-all"
        >
          LOGOUT
        </button>
      </div>
    </nav>
  );
}