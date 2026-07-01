"use client";

import { useState } from "react";

export default function AdminLoginPage() {
  const [email, setEmail] = useState<string>("tasewkalkidan@gmail.com");
  const [password, setPassword] = useState<string>("");
  const [approvalCode, setApprovalCode] = useState<string>("");

  const handleAdminLogin = (e: React.FormEvent) => {
    e.preventDefault();

    const cleanEmail = email.trim();
    const cleanCode = approvalCode.trim();

    if (cleanEmail === "tasewkalkidan@gmail.com" && cleanCode === "admin1234") {
      // 1. Set the precise authorization cookie your middleware looks for
      document.cookie = "admin-token=true; path=/; max-age=86400; SameSite=Lax;";
      localStorage.setItem("admin_token", "apex_secure_admin_2026");

      // 2. Redirect straight to your known bookings route pathway
      window.location.href = "/admin/bookings";
    } else {
      alert("SYSTEM REJECTION: INVALID CREDENTIALS");
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-zinc-950 p-4 font-sans">
      <div className="w-full max-w-md p-8 rounded-none border border-[#85581A]/40 bg-zinc-900/40 backdrop-blur-md shadow-2xl space-y-6">
        
        <div className="text-left">
          <h2 className="text-md font-bold tracking-widest text-[#85581A] uppercase">
            ADMIN CONSOLE
          </h2>
        </div>

        <form onSubmit={handleAdminLogin} className="space-y-4">
          <div>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Admin Email"
              className="w-full px-4 py-3 bg-zinc-700/50 border border-zinc-800 text-zinc-200 placeholder-zinc-500 text-sm focus:outline-none"
              required
            />
          </div>

          <div>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Password"
              className="w-full px-4 py-3 bg-zinc-700/50 border border-zinc-800 text-zinc-200 placeholder-zinc-500 text-sm focus:outline-none"
              required
            />
          </div>

          <div>
            <input
              type="text"
              value={approvalCode}
              onChange={(e) => setApprovalCode(e.target.value)}
              placeholder="Approval Passcode"
              className="w-full px-4 py-3 bg-black border border-zinc-900 text-zinc-300 font-mono text-sm focus:outline-none focus:border-[#85581A]/60"
              required
            />
          </div>

          <button
            type="submit"
            className="w-full py-3 bg-[#85581A] text-black font-bold text-xs uppercase tracking-widest hover:bg-[#a67226] transition-colors mt-2"
          >
            ACCESS SYSTEM
          </button>
        </form>

      </div>
    </div>
  );
}