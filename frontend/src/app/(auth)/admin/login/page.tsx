"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState<string>(""); // Starts empty for custom input
  const [password, setPassword] = useState<string>(""); // Starts empty
  const [approvalCode, setApprovalCode] = useState<string>("");
  const [errorMsg, setErrorMsg] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);

  // Dynamic environment binding for the Go API server
  const BACKEND_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080";

  const handleAdminLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");
    setLoading(true);

    try {
      const response = await fetch(`${BACKEND_URL}/api/v1/auth/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: email.trim(),
          password: password,            // Accepts any custom password
          passcode: approvalCode.trim(), // Verified strictly as the master key
        }),
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(data.error || data.message || "SYSTEM REJECTION: INVALID SECURE PASSCODE");
      }

      // Set standard administrative session tokens upon backend validation
      document.cookie = `admin-token=${data.token}; path=/; max-age=86400; SameSite=Lax;`;
      localStorage.setItem("admin_token", data.token);

      if (data.user && data.user.role) {
        localStorage.setItem("userRole", data.user.role);
      }

      // Transition strictly after successful backend confirmation
      router.push("/admin/bookings");
      router.refresh();
    } catch (err: any) {
      if (err.message === "Failed to fetch") {
        setErrorMsg(`DATABASE OFFLINE: Unable to reach Go server on ${BACKEND_URL}. Secure admin access requires the backend service and database to be active.`);
      } else {
        setErrorMsg(err.message || "Network connectivity failure or host database unreachable.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-zinc-950 p-4 font-sans">
      <div className="w-full max-w-md p-8 rounded-none border border-[#85581A]/40 bg-zinc-900/40 backdrop-blur-md shadow-2xl space-y-6">
        
        <div className="text-left">
          <h2 className="text-md font-bold tracking-widest text-[#85581A] uppercase">
            SECURE ADMIN CONSOLE
          </h2>
        </div>

        {/* Dynamic Error Status Alert */}
        {errorMsg && (
          <div className="p-3 text-xs tracking-wide font-mono border border-red-900/50 bg-red-950/20 text-red-400 leading-relaxed uppercase">
            ⚠️ {errorMsg}
          </div>
        )}

        <form onSubmit={handleAdminLogin} className="space-y-4" autoComplete="off">
          <div>
            <label className="block text-xs uppercase text-zinc-500 tracking-wider mb-1 font-mono">System Email Address</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter Your Email"
              className="w-full px-4 py-3 bg-zinc-800/50 border border-zinc-800 text-zinc-200 placeholder-zinc-600 text-sm focus:outline-none focus:border-[#85581A]/40"
              disabled={loading}
              autoComplete="off"
              required
            />
          </div>

          <div>
            <label className="block text-xs uppercase text-zinc-500 tracking-wider mb-1 font-mono">Security Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter Your Password"
              className="w-full px-4 py-3 bg-zinc-800/50 border border-zinc-800 text-zinc-200 placeholder-zinc-600 text-sm focus:outline-none focus:border-[#85581A]/40"
              disabled={loading}
              autoComplete="new-password"
              required
            />
          </div>

          <div>
            <label className="block text-xs uppercase text-zinc-500 tracking-wider mb-1 font-mono">Operational Passcode</label>
            <input
              type="text"
              value={approvalCode}
              onChange={(e) => setApprovalCode(e.target.value)}
              placeholder="Enter Security Passcode"
              className="w-full px-4 py-3 bg-black border border-zinc-900 text-zinc-300 font-mono text-sm focus:outline-none focus:border-[#85581A]/60"
              disabled={loading}
              autoComplete="off"
              required
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 bg-[#85581A] text-black font-bold text-xs uppercase tracking-widest hover:bg-[#a67226] transition-colors mt-2 disabled:opacity-40 disabled:cursor-not-allowed"
          >
            {loading ? "VERIFYING SECURITY INTEGRITY..." : "ACCESS SYSTEM"}
          </button>
        </form>

      </div>
    </div>
  );
}