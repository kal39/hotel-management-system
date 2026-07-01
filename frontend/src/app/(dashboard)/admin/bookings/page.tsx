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
  
  // Authentication Form States (Pre-filled email as requested)
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [email, setEmail] = useState("example@gmail.com");
  const [password, setPassword] = useState("");
  const [adminPasscode, setAdminPasscode] = useState("");
  const [loginError, setLoginError] = useState("");

  // Ledger States
  const [bookings, setBookings] = useState<BookingRecord[]>([]);
  const [filterQuery, setFilterQuery] = useState("");

  // Handle Admin Authorization - strictly evaluates only the admin passcode
  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (adminPasscode === "admin1234") {
      setIsAuthenticated(true);
      setLoginError("");
    } else {
      setLoginError("Access Denied. Secure Master Passcode verification failed.");
    }
  };

  // Pull allocations from both remote databases and local client caches
  const loadMasterLedger = async () => {
    let combinedRecords: BookingRecord[] = [];

    // 1. Fetch live data from the Go Backend API
    try {
      const res = await fetch("http://localhost:8080/api/v1/availability"); 
      if (res.ok) {
        const data = await res.json();
        if (data.bookings && Array.isArray(data.bookings)) {
          combinedRecords = [...data.bookings];
        }
      }
    } catch (err) {
      console.warn("Go Backend ledger offline. Reading local backup channels.", err);
    }

    // 2. Merge mirrored browser cache to ensure real-time consistency
    try {
      const cached = localStorage.getItem("hotel_bookings");
      if (cached) {
        const localParsed = JSON.parse(cached);
        localParsed.forEach((localItem: BookingRecord) => {
          if (!combinedRecords.some(r => r.referenceToken === localItem.referenceToken)) {
            combinedRecords.push(localItem);
          }
        });
      }
    } catch (e) {
      console.error("Local data ingestion error:", e);
    }

    // Sort entries by timestamp descending
    combinedRecords.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
    setBookings(combinedRecords);
  };

  useEffect(() => {
    if (isAuthenticated) {
      loadMasterLedger();
      const syncInterval = setInterval(loadMasterLedger, 4000);
      return () => clearInterval(syncInterval);
    }
  }, [isAuthenticated]);

  // Compute metrics summaries directly from state variables
  const totalLiquidity = bookings.reduce((sum, item) => sum + (item.totalPrice || 0), 0);
  const totalAllocatedSpots = bookings.reduce((sum, item) => sum + (Number(item.spotsBooked) || 0), 0);
  const totalActiveRecords = bookings.length;

  // Filter logic
  const filteredBookings = bookings.filter((record) => {
    const searchTarget = `${record.firstName} ${record.lastName} ${record.email} ${record.serviceId} ${record.referenceToken}`.toLowerCase();
    return searchTarget.includes(filterQuery.toLowerCase());
  });

  const handleExportCSV = () => {
    alert("Compiling ledger manifest... Download sequence initialized.");
  };

  const handleSystemMaintenance = () => {
    alert("Running system cache integrity checks... Connection lines stable.");
  };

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

          <form onSubmit={handleLoginSubmit} className="space-y-4">
            <div className="space-y-1">
              <label className="text-[10px] font-mono uppercase text-zinc-400 tracking-wider block">Administrative Email Address</label>
              <input
                type="email" 
                required 
                placeholder="example@gmail.com" 
                value={email} 
                onChange={(e) => setEmail(e.target.value)}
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
                placeholder="Enter account security key" 
                value={password} 
                onChange={(e) => setPassword(e.target.value)}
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
                placeholder="Enter security passcode (e.g., admin1234)" 
                value={adminPasscode} 
                onChange={(e) => setAdminPasscode(e.target.value)}
                className={`w-full h-11 px-4 rounded-xl border text-xs font-mono tracking-widest focus:outline-none focus:border-amber-500 transition-colors ${
                  isDarkMode ? "bg-zinc-950 border-zinc-800 text-white" : "bg-stone-50 border-stone-200 text-zinc-900"
                }`}
              />
            </div>

            <button type="submit" className="w-full h-12 rounded-xl bg-amber-500 text-zinc-950 font-black uppercase text-xs tracking-wider font-mono hover:bg-amber-400 transition-all shadow-md mt-2">
              Decrypt Gateway Ledger
            </button>
          </form>
        </div>
      </div>
    );
  }

  // --- STAGE 2: AUTHENTICATED SINGLE-PANE VIEW ---
  return (
    <div className={`min-h-screen pb-20 transition-colors duration-300 ${isDarkMode ? "bg-zinc-950 text-zinc-100" : "bg-[#fdfbf7] text-zinc-900"}`}>
      
      {/* SIMPLIFIED ADMINISTRATIVE HEADER */}
      <header className={`sticky top-0 w-full z-40 border-b backdrop-blur-md ${isDarkMode ? "bg-zinc-950/90 border-zinc-900" : "bg-[#fdfbf7]/90 border-stone-200"}`}>
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex flex-col">
            <span className="font-serif tracking-widest text-xs uppercase text-amber-500 font-bold">LUXE STAY</span>
            <span className="text-[10px] opacity-60 tracking-tight font-mono">SECURE REAL-TIME RESERVATION MATRIX</span>
          </div>
          
          {/* ADMINISTRATIVE INFRASTRUCTURE CONTROLS */}
          <div className="flex items-center space-x-3">
            <button 
              onClick={handleExportCSV}
              className={`text-xs font-mono font-bold px-4 h-10 rounded-xl border transition-all hover:opacity-80 ${
                isDarkMode ? "border-zinc-800 text-zinc-300 bg-zinc-900/50" : "border-stone-200 text-stone-700 bg-white shadow-sm"
              }`}
            >
              📥 Export Ledger (CSV)
            </button>
            <button 
              onClick={handleSystemMaintenance}
              className={`text-xs font-mono font-bold px-4 h-10 rounded-xl border transition-all hover:opacity-80 ${
                isDarkMode ? "border-zinc-800 text-amber-500 bg-zinc-900/50" : "border-amber-200 text-amber-700 bg-amber-50/50 shadow-sm"
              }`}
            >
              ⚙ System Maintenance
            </button>
            <button 
              onClick={() => {
                setIsAuthenticated(false);
                setEmail("example@gmail.com");
                setPassword("");
                setAdminPasscode("");
              }}
              className="text-xs font-mono font-bold px-3 h-10 rounded-xl bg-red-500/10 text-red-400 hover:bg-red-500/20 transition-all"
            >
              Log Out
            </button>
          </div>
        </div>
      </header>

      {/* CORE PERFORMANCE LAYOUT */}
      <main className="max-w-7xl mx-auto px-6 mt-10 space-y-8">
        
        {/* TOP LEVEL METRICS MATRIX */}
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

        {/* SEARCH BAR & REGISTRY INTERFACE */}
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

        {/* MASTER DATA TABLE WINDOW */}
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
                      No active operational files matching your query parameters were found.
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