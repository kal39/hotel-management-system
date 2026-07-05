"use client";

import React, { useState, useEffect } from "react";
import { useTheme } from "@/context/ThemeContext";

interface BookingRecord {
  firstName: string;
  lastName: string;
  email: string;
  passportId: string;
  serviceId: string;
  checkIn: string;
  checkOut: string;
  spotsBooked: number;
  totalPrice: number;
  paymentMethod: string;
  clearingBank: string;
  referenceToken: string;
  timestamp: string;
}

export default function ProfessionalAdminLedgerPage() {
  const { isDarkMode } = useTheme();
  
  // Authentication, Loading, and System Diagnostic States
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [isVerifying, setIsVerifying] = useState<boolean>(true);
  const [systemMessage, setSystemMessage] = useState<{ text: string; isError: boolean } | null>(null);

  // Administrative login states
  const [email, setEmail] = useState(""); // Starts empty for custom input
  const [password, setPassword] = useState(""); // Starts empty
  const [adminPasscode, setAdminPasscode] = useState("");
  const [loginError, setLoginError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Ledger States
  const [bookings, setBookings] = useState<BookingRecord[]>([]);
  const [filterQuery, setFilterQuery] = useState("");
  const [isMaintenanceActive, setIsMaintenanceActive] = useState<boolean>(false);
  const [isExporting, setIsExporting] = useState<boolean>(false);

  // Dynamic environment binding for API requests
  const BACKEND_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080";

  // Enforce Token Security Handshake on Component Mount
  useEffect(() => {
    const token = localStorage.getItem("admin_token");
    if (!token) {
      setIsVerifying(false); // Enable the inline login form
    } else {
      setIsAuthenticated(true);
      setIsVerifying(false);
    }
  }, []);

  // Handle Admin Authorization securely with passcode validation
  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError("");
    setIsSubmitting(true);

    try {
      const response = await fetch(`${BACKEND_URL}/api/v1/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: email.trim(),
          password: password,
          passcode: adminPasscode.trim()
        })
      });

      const data = await response.json().catch(() => ({}));

      if (response.ok) {
        document.cookie = `admin-token=${data.token}; path=/; max-age=86400; SameSite=Lax;`;
        localStorage.setItem("admin_token", data.token);
        setIsAuthenticated(true);
      } else {
        setLoginError(data.error || "Access Denied. Passcode verification failed.");
      }
    } catch (err) {
      setLoginError("Authorization database unreachable. Please ensure your backend is running.");
    } finally {
      setIsSubmitting(false);
    }
  };

  // Fetch Live System Records from Production-ready Go Endpoints
  const loadMasterLedger = async () => {
    const token = localStorage.getItem("admin_token");
    if (!token) return;

    try {
      const res = await fetch(`${BACKEND_URL}/api/v1/admin/bookings`, {
        method: "GET",
        headers: {
          "Authorization": `Bearer ${token}`,
          "Content-Type": "application/json"
        }
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || data.error || "Failed to synchronise database records.");
      }

      const activeRecords = Array.isArray(data) ? data : (data.bookings || []);
      setBookings(activeRecords);
      setSystemMessage(null); // Clear connection alerts when database resolves correctly
      
      if (data.maintenanceMode !== undefined) {
        setIsMaintenanceActive(data.maintenanceMode);
      }
    } catch (err: any) {
      if (err.message === "Failed to fetch") {
        setSystemMessage({
          text: `⚠️ DATABASE SYNC FAILURE: Unable to connect to Go backend database at ${BACKEND_URL}. Ensure your backend server is active.`,
          isError: true
        });
      } else {
        setSystemMessage({
          text: `⚠️ DATABASE SYNC FAILURE: ${err.message || "Connection to database rejected."}`,
          isError: true
        });
      }
    }
  };

  // Automated Poll Synchronization Interval
  useEffect(() => {
    if (isAuthenticated) {
      loadMasterLedger();
      const syncInterval = setInterval(loadMasterLedger, 5000);
      return () => clearInterval(syncInterval);
    }
  }, [isAuthenticated]);

  // Compute metrics summaries natively from real backend data variables
  const totalLiquidity = bookings.reduce((sum, item) => sum + (item.totalPrice || 0), 0);
  const totalAllocatedSpots = bookings.reduce((sum, item) => sum + (Number(item.spotsBooked) || 0), 0);
  const totalActiveRecords = bookings.length;

  // Filter Logic
  const filteredBookings = bookings.filter((record) => {
    const searchTarget = `${record.firstName} ${record.lastName} ${record.email} ${record.serviceId} ${record.referenceToken}`.toLowerCase();
    return searchTarget.includes(filterQuery.toLowerCase());
  });

  // SECURE GO SERVER-SIDE CSV GENERATION ENGINE
  const handleExportCSV = async () => {
    if (bookings.length === 0) {
      setSystemMessage({ text: "EXPORT ABORTED: No matching ledger data available.", isError: true });
      return;
    }

    try {
      setIsExporting(true);
      const token = localStorage.getItem("admin_token");
      
      const res = await fetch(`${BACKEND_URL}/api/v1/admin/bookings/export`, {
        method: "GET",
        headers: {
          "Authorization": `Bearer ${token}`
        }
      });

      if (!res.ok) {
        throw new Error("Server failed to compile database file stream manifest.");
      }

      const fileBlob = await res.blob();
      const clientDownloadUrl = window.URL.createObjectURL(fileBlob);
      
      const downloadAnchor = document.createElement("a");
      downloadAnchor.href = clientDownloadUrl;
      downloadAnchor.setAttribute("download", `ApexStay_MasterLedger_${new Date().toISOString().split('T')[0]}.csv`);
      
      document.body.appendChild(downloadAnchor);
      downloadAnchor.click();
      
      document.body.removeChild(downloadAnchor);
      window.URL.revokeObjectURL(clientDownloadUrl);

      setSystemMessage({ text: "SUCCESS: Server manifest generated and downloaded securely via Go streaming layers.", isError: false });
    } catch (err: any) {
      setSystemMessage({ 
        text: `EXPORT FAILED: Unable to reach Go administrative route. Check backend connectivity. Details: ${err.message}`, 
        isError: true 
      });
    } finally {
      setIsExporting(false);
    }
  };

  // GENUINE ADMINISTRATIVE CONTROL MATRIX TOGGLE
  const handleSystemMaintenance = async () => {
    try {
      const token = localStorage.getItem("admin_token");
      const targetsNewState = !isMaintenanceActive;
      
      const res = await fetch(`${BACKEND_URL}/api/v1/admin/maintenance`, {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${token}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ active: targetsNewState })
      });

      const data = await res.json().catch(() => ({}));

      if (res.ok) {
        setIsMaintenanceActive(targetsNewState);
        setSystemMessage({ 
          text: `SYSTEM STATE ALTERED: Maintenance Mode set to ${targetsNewState ? "ACTIVE" : "INACTIVE"}. Client registrations locked accordingly.`, 
          isError: false 
        });
      } else {
        throw new Error(data.message || "Admin clearance re-verification required.");
      }
    } catch (err: any) {
      setSystemMessage({ 
        text: `SYSTEM CONFIGURATION ERROR: Failed to toggle global maintenance state. Check backend connection. Details: ${err.message}`, 
        isError: true 
      });
    }
  };

  const handleLogOut = () => {
    localStorage.removeItem("admin_token");
    localStorage.removeItem("userRole");
    document.cookie = "admin-token=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT;";
    window.location.href = "/admin/login";
  };

  if (isVerifying) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-zinc-950 font-mono text-xs text-zinc-500">
        VERIFYING SYSTEM CREDENTIAL MANIFESTS...
      </div>
    );
  }

  // --- STAGE 1: CENTERED SECURITY LOGIN SCREEN ---
  if (!isAuthenticated) {
    return (
      <div className={`min-h-screen flex items-center justify-center p-4 transition-colors duration-300 ${isDarkMode ? "bg-zinc-950 text-zinc-100" : "bg-[#fdfbf7] text-zinc-900"}`}>
        <div className={`w-full max-w-md p-8 rounded-3xl border transition-all ${isDarkMode ? "bg-zinc-900 border-zinc-800" : "bg-white border-stone-200/80 shadow-2xl"}`}>
          <div className="text-center space-y-2 mb-6">
            <span className="font-serif tracking-widest text-xs uppercase text-amber-500 font-bold">Luxe Stay Infrastructure</span>
            <h2 className="text-xl font-light font-sans tracking-tight">System Administrator Portal</h2>
            <p className="text-[10px] font-mono opacity-50">Identity validation required to decrypt core tracking metrics</p>
          </div>

          {loginError && (
            <div className="mb-4 p-3 rounded-xl text-[11px] font-mono bg-red-500/10 border border-red-500/20 text-red-400 text-center">
              ⚠ {loginError}
            </div>
          )}

          <form onSubmit={handleLoginSubmit} className="space-y-4" autoComplete="off">
            <div className="space-y-1">
              <label className="text-[10px] font-mono uppercase text-zinc-400 tracking-wider block">Administrative Email Address</label>
              <input
                type="email" 
                required 
                placeholder="Enter Your Email" 
                value={email} 
                onChange={(e) => setEmail(e.target.value)}
                autoComplete="off"
                className={`w-full h-11 px-4 rounded-xl border text-xs font-mono focus:outline-none focus:border-amber-500 transition-colors ${
                  isDarkMode ? "bg-zinc-950 border-zinc-800 text-white" : "bg-stone-50 border-stone-200 text-zinc-900"
                }`}
              />
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-mono uppercase text-zinc-400 tracking-wider block">Security Password</label>
              <input
                type="password" 
                required 
                placeholder="Enter Your Password" 
                value={password} 
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="new-password"
                className={`w-full h-11 px-4 rounded-xl border text-xs font-mono focus:outline-none focus:border-amber-500 transition-colors ${
                  isDarkMode ? "bg-zinc-950 border-zinc-800 text-white" : "bg-stone-50 border-stone-200 text-zinc-900"
                }`}
              />
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-mono uppercase text-zinc-400 tracking-wider block">Master Admin Passcode</label>
              <input
                type="password" 
                required 
                placeholder="Enter Security Passcode" 
                value={adminPasscode} 
                onChange={(e) => setAdminPasscode(e.target.value)}
                autoComplete="off"
                className={`w-full h-11 px-4 rounded-xl border text-xs font-mono tracking-widest focus:outline-none focus:border-amber-500 transition-colors ${
                  isDarkMode ? "bg-zinc-950 border-zinc-800 text-white" : "bg-stone-50 border-stone-200 text-zinc-900"
                }`}
              />
            </div>

            <button 
              type="submit" 
              disabled={isSubmitting}
              className="w-full h-12 rounded-xl bg-amber-500 text-zinc-950 font-black uppercase text-xs tracking-wider font-mono hover:bg-amber-400 transition-all shadow-md mt-2 disabled:opacity-50"
            >
              {isSubmitting ? "DECRYPTING LEDGER GATEWAY..." : "Decrypt Gateway Ledger"}
            </button>
          </form>
        </div>
      </div>
    );
  }

  // --- STAGE 2: AUTHENTICATED SINGLE-PANE VIEW ---
  return (
    <div className={`min-h-screen pb-20 transition-colors duration-300 ${isDarkMode ? "bg-zinc-950 text-zinc-100" : "bg-[#fdfbf7] text-zinc-900"}`}>
      
      {/* HEADER SECTION */}
      <header className={`sticky top-0 w-full z-40 border-b backdrop-blur-md ${isDarkMode ? "bg-zinc-950/90 border-zinc-900" : "bg-[#fdfbf7]/90 border-stone-200"}`}>
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex flex-col">
            <span className="font-serif tracking-widest text-xs uppercase text-amber-500 font-bold">LUXE STAY</span>
            <span className="text-[10px] opacity-60 tracking-tight font-mono">SECURE REAL-TIME RESERVATION MATRIX</span>
          </div>
          
          <div className="flex items-center space-x-3">
            <button 
              onClick={handleExportCSV}
              disabled={isExporting}
              className={`text-xs font-mono font-bold px-4 h-10 rounded-xl border transition-all hover:opacity-80 disabled:opacity-40 ${
                isDarkMode ? "border-zinc-800 text-zinc-300 bg-zinc-900/50" : "border-stone-200 text-stone-700 bg-white shadow-sm"
              }`}
            >
              {isExporting ? "⏳ Building Stream..." : "📥 Export Ledger (CSV)"}
            </button>
            <button 
              onClick={handleSystemMaintenance}
              className={`text-xs font-mono font-bold px-4 h-10 rounded-xl border transition-all hover:opacity-80 ${
                isMaintenanceActive
                  ? "bg-red-500 text-white border-red-600 animate-pulse"
                  : isDarkMode ? "border-zinc-800 text-amber-500 bg-zinc-900/50" : "border-amber-200 text-amber-700 bg-amber-50/50 shadow-sm"
              }`}
            >
              ⚙️ {isMaintenanceActive ? "Lockdown: Maintenance Active" : "System Maintenance"}
            </button>
            <button 
              onClick={handleLogOut}
              className="text-xs font-mono font-bold px-3 h-10 rounded-xl bg-red-500/10 text-red-400 hover:bg-red-500/20 transition-all"
            >
              Log Out
            </button>
          </div>
        </div>
      </header>

      {/* SYSTEM BROADCAST / NOTIFICATION BOX */}
      {systemMessage && (
        <div className="max-w-7xl mx-auto px-6 mt-6">
          <div className={`p-4 rounded-xl border text-xs font-mono flex justify-between items-center ${
            systemMessage.isError 
              ? "bg-red-950/20 border-red-900/50 text-red-400" 
              : "bg-emerald-950/20 border-emerald-900/50 text-emerald-400"
          }`}>
            <span>{systemMessage.text}</span>
            <button onClick={() => setSystemMessage(null)} className="opacity-40 hover:opacity-100 font-bold ml-4">✕</button>
          </div>
        </div>
      )}

      {/* CORE PERFORMANCE LAYOUT */}
      <main className="max-w-7xl mx-auto px-6 mt-6 space-y-8">
        
        {/* METRICS GRID */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className={`p-6 rounded-2xl border transition-all ${isDarkMode ? "bg-zinc-900/40 border-zinc-900" : "bg-white border-stone-200/80 shadow-sm"}`}>
            <span className="text-[10px] font-mono uppercase text-zinc-400 tracking-wider block mb-1">Gross Liquidity Ledger</span>
            <div className="text-xl font-bold font-mono text-amber-500">{totalLiquidity.toLocaleString()} <span className="text-xs">ETB</span></div>
          </div>

          <div className={`p-6 rounded-2xl border transition-all ${isDarkMode ? "bg-zinc-900/40 border-zinc-900" : "bg-white border-stone-200/80 shadow-sm"}`}>
            <span className="text-[10px] font-mono uppercase text-zinc-400 tracking-wider block mb-1">Allocated Unit Blocks</span>
            <div className="text-xl font-bold font-mono text-zinc-400">{totalAllocatedSpots} <span className="text-xs">Spots</span></div>
          </div>

          <div className={`p-6 rounded-2xl border transition-all ${isDarkMode ? "bg-zinc-900/40 border-zinc-900" : "bg-white border-stone-200/80 shadow-sm"}`}>
            <span className="text-[10px] font-mono uppercase text-zinc-400 tracking-wider block mb-1">Active Records Count</span>
            <div className="text-xl font-bold font-mono text-amber-500">{totalActiveRecords} <span className="text-xs">Entries</span></div>
          </div>
        </div>

        {/* SEARCH AND CONTROL ACTIONS */}
        <div className="flex flex-col sm:flex-row items-stretch justify-between gap-4">
          <div className="w-full max-w-md relative">
            <input
              type="text"
              placeholder="Search across guest profile fields, assets, or reference IDs..."
              value={filterQuery}
              onChange={(e) => setFilterQuery(e.target.value)}
              className={`w-full h-11 px-4 rounded-xl border text-xs font-mono focus:outline-none focus:border-amber-500 transition-colors ${
                isDarkMode ? "bg-zinc-900/50 border-zinc-900 text-white" : "bg-white border-stone-200 text-zinc-900"
              }`}
            />
          </div>
          <button 
            onClick={loadMasterLedger} 
            className={`px-4 text-xs font-mono font-bold rounded-xl border transition-all flex items-center justify-center gap-2 ${
              isDarkMode ? "border-zinc-800 bg-zinc-900/30 text-zinc-400 hover:bg-zinc-900" : "border-stone-200 bg-white text-stone-600 hover:bg-stone-50"
            }`}
          >
            🔄 Sync Data Ledger
          </button>
        </div>

        {/* LEDGER RENDER TABLE */}
        <div className={`border rounded-2xl overflow-hidden ${isDarkMode ? "border-zinc-900 bg-zinc-900/20" : "border-stone-200/80 bg-white shadow-md"}`}>
          <div className="overflow-x-auto">
            <table className="w-full font-mono text-left text-xs border-collapse">
              <thead>
                <tr className={`border-b text-[10px] uppercase text-zinc-400 tracking-wider ${isDarkMode ? "bg-zinc-900/50 border-zinc-900" : "bg-stone-50/80 border-stone-200"}`}>
                  <th className="p-4 font-semibold">Guest Information</th>
                  <th className="p-4 font-semibold">Passport / ID</th>
                  <th className="p-4 font-semibold">Assigned Service</th>
                  <th className="p-4 font-semibold text-center">Spots</th>
                  <th className="p-4 font-semibold">Settlement Pathway</th>
                  <th className="p-4 font-semibold">Reference Token</th>
                  <th className="p-4 font-semibold text-right">Statement Price</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-800/40">
                {filteredBookings.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="p-12 text-center opacity-50 italic text-[11px]">
                      No active database configurations or synchronized ledger files found.
                    </td>
                  </tr>
                ) : (
                  filteredBookings.map((record, index) => (
                    <tr key={index} className={`transition-colors ${isDarkMode ? "hover:bg-zinc-900/40" : "hover:bg-stone-50/50"}`}>
                      <td className="p-4">
                        <div className="font-bold font-sans text-sm capitalize">{record.firstName} {record.lastName}</div>
                        <div className="text-[10px] opacity-60 lowercase mt-0.5">{record.email}</div>
                        <div className="text-[9px] opacity-40 mt-1 font-mono">{record.timestamp}</div>
                      </td>
                      <td className="p-4 font-semibold tracking-wider text-[11px] uppercase opacity-80">
                        {record.passportId || "—"}
                      </td>
                      <td className="p-4">
                        <span className={`px-2 py-1 rounded text-[10px] font-bold ${
                          isDarkMode ? "bg-amber-500/10 text-amber-400 border border-amber-500/20" : "bg-amber-50 text-amber-700 border border-amber-200"
                        }`}>
                          {record.serviceId}
                        </span>
                        <div className="text-[10px] opacity-40 mt-1.5">
                          {record.checkIn} → {record.checkOut}
                        </div>
                      </td>
                      <td className="p-4 font-bold text-center text-sm">
                        {record.spotsBooked}
                      </td>
                      <td className="p-4">
                        <div className="uppercase text-[11px] font-bold tracking-tight">{record.paymentMethod}</div>
                        {record.paymentMethod === "bank" && (
                          <div className="text-[9px] opacity-50 mt-0.5 max-w-[150px] truncate">{record.clearingBank}</div>
                        )}
                      </td>
                      <td className="p-4 font-bold tracking-wider text-amber-500 text-[11px]">
                        {record.referenceToken}
                      </td>
                      <td className="p-4 text-right font-bold text-sm text-zinc-400">
                        {(record.totalPrice || 0).toLocaleString()} ETB
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

      </main>
    </div>
  );
}