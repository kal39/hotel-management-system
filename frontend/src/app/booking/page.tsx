"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useTheme } from "@/context/ThemeContext";

// Isolated offline fallback dataset. This is kept strictly outside of the 
// React component's functional scope and is only queried if the database is unreachable.
const OFFLINE_FALLBACK_DATA = {
  bedrooms: [
    { id: "presidential-villa", name: "Presidential Luxury Villa (450 sqm)", priceETB: 120000, totalCapacity: 48, desc: "Ultra-private mansion featuring 3 master bedrooms, private infinity swimming pool, dedicated chef kitchen, bulletproof windows, and 24-hour elite butler service." },
    { id: "royal-suite", name: "Royal Abyssinian Suite (180 sqm)", priceETB: 68000, totalCapacity: 35, desc: "Expansive king layout offering traditional hand-carved art decor, separate formal living lounge, private espresso bar, and scenic mountain view balcony." },
    { id: "executive-room", name: "Diplomatic Executive Room (95 sqm)", priceETB: 45000, totalCapacity: 90, desc: "Spacious premium room with a marble bath oasis, state-of-the-art office workspace terminal, and floor-to-ceiling glass panoramic walls." }
  ],
  meeting_halls: [
    { id: "conference-hall-alpha", name: "Summit Meeting Hall Alpha (Seats 150)", priceETB: 65000, totalCapacity: 500, desc: "Acoustically soundproofed corporate room with 4K laser projection grids, simultaneous translation booths, and global live streaming video capability." },
    { id: "boardroom-executive", name: "Diplomatic Diamond Boardroom (Seats 25)", priceETB: 35000, totalCapacity: 100, desc: "Private high-security enclave fitted with encrypted fiber internet connections, premium Italian leather chairs, and automated climate control filters." }
  ],
  wedding_pavilions: [
    { id: "glass-wedding-dome", name: "Lalibela Glass Cathedral Dome (Hosts 600)", priceETB: 250000, totalCapacity: 600, desc: "Breathtaking architectural glass architecture floating over botanical water gardens, outfitted with high-end premium lighting layouts and floral arrangements." },
    { id: "garden-amphitheater", name: "Semen Open-Air Amphitheater (Hosts 1200)", priceETB: 140000, totalCapacity: 1200, desc: "Magnificent tiered natural stone theater build optimized for sprawling high-society outdoor wedding celebrations and sunset gala banquets." }
  ],
  vip_helipad: [
    { id: "helipad-slot-day", name: "Tactical Flight Vector Landing Slot (Max 12 Tons)", priceETB: 65000, totalCapacity: 20, desc: "FAA-grade illuminated concrete landing grid pad with advanced coordinate beacon support, radar safety handling, and a subterranean golf cart exit path." }
  ],
  exclusive_services: [
    { id: "armored-convoy-vip", name: "Armored Diplomatic Fleet Escort (3 Vehicles)", priceETB: 95000, totalCapacity: 50, desc: "Heavy-tier bulletproof tactical vehicle convoy operating security protection from Addis Ababa Bole International Airport directly to the resort gates." },
    { id: "close-protection-guard", name: "Personal Security Close-Protection Detail", priceETB: 50000, totalCapacity: 100, desc: "Two dedicated elite personal protection professionals carrying full tactical clearance, monitoring your movements smoothly on and off the property." }
  ]
};

export default function PerfectedLuxuryResortBookingPage() {
  const { isDarkMode } = useTheme();

  // Initializing state with no pre-rendered data to ensure reliance on database
  const [catalog, setCatalog] = useState<any>(null);
  const [dbStatus, setDbStatus] = useState<"connected" | "offline" | "connecting">("connecting");
  const [activeTab, setActiveTab] = useState<"bedrooms" | "meeting_halls" | "wedding_pavilions" | "vip_helipad" | "exclusive_services">("bedrooms");
  const [selectedServiceId, setSelectedServiceId] = useState("presidential-villa");
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [spotsToBook, setSpotsToBook] = useState(1);
  const [totalBooked, setTotalBooked] = useState(0);
  const [localBookedCount, setLocalBookedCount] = useState(0);
  const [hasLocalBookings, setHasLocalBookings] = useState(false);
  const [todayStr, setTodayStr] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [passportOrId, setPassportOrId] = useState("");
  const [paymentMethod, setPaymentMethod] = useState<"telebirr" | "cbe_birr" | "bank">("telebirr");
  const [selectedBank, setSelectedBank] = useState("Commercial Bank of Ethiopia (CBE)");
  const [isProcessing, setIsProcessing] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  // Synchronize dynamic asset catalog directly from backend services database on mount
  useEffect(() => {
    const fetchServices = async () => {
      try {
        const res = await fetch("/api/v1/services");
        if (res.ok) {
          const data = await res.json();
          if (data && typeof data === "object" && Object.keys(data).length > 0) {
            setCatalog(data);
            setDbStatus("connected");
            return;
          }
        }
        // Fallback to offline catalog only if database fails to respond
        setCatalog(OFFLINE_FALLBACK_DATA);
        setDbStatus("offline");
      } catch (err) {
        console.warn("Unable to fetch remote asset catalog. Active fallback in use.", err);
        setCatalog(OFFLINE_FALLBACK_DATA);
        setDbStatus("offline");
      }
    };
    fetchServices();
  }, []);

  const activeService = catalog
    ? (Object.values(catalog).flat().find((item: any) => item.id === selectedServiceId) || catalog.bedrooms[0])
    : OFFLINE_FALLBACK_DATA.bedrooms[0];

  // Safe Fallback capacity calculation sequence to protect against database property mismatches
  const defaultServiceFallback = Object.values(OFFLINE_FALLBACK_DATA).flat().find(item => item.id === activeService.id) || OFFLINE_FALLBACK_DATA.bedrooms[0];
  const capacity = Number(activeService?.totalCapacity ?? activeService?.capacity ?? defaultServiceFallback.totalCapacity) || defaultServiceFallback.totalCapacity;

  // Sync real-time allocations for availability tracking
  const fetchAvailability = async () => {
    try {
      const res = await fetch(`/api/v1/availability?serviceId=${selectedServiceId}`);
      if (res.ok) {
        const data = await res.json();
        
        // Defensive mapping to support any potential backend schema variables (available, vacant, booked, totalBooked)
        if (typeof data.available !== "undefined") {
          setTotalBooked(Math.max(0, capacity - Number(data.available)));
        } else if (typeof data.vacant !== "undefined") {
          setTotalBooked(Math.max(0, capacity - Number(data.vacant)));
        } else if (typeof data.totalBooked !== "undefined") {
          setTotalBooked(Number(data.totalBooked));
        } else if (typeof data.booked !== "undefined") {
          setTotalBooked(Number(data.booked));
        } else {
          setTotalBooked(0);
        }
      } else {
        setTotalBooked(0); // Safely reset state on bad server response to prevent locked 0 vacant counts
      }
    } catch (err) { 
      console.warn("Database tracking log currently offline. Fallback cache initialized.", err); 
      setTotalBooked(0); // Safely reset state on network errors to prevent stale retention
    }

    try {
      const existing = localStorage.getItem("hotel_bookings");
      if (existing) {
        const currentBookings = JSON.parse(existing);
        setHasLocalBookings(currentBookings.length > 0);
        const today = new Date();
        today.setHours(0, 0, 0, 0);

        // Filter out expired bookings to keep test allocations accurate
        const activeAllocations = currentBookings
          .filter((booking: any) => {
            if (booking.serviceId !== selectedServiceId) return false;
            if (!booking.checkOut) return true;
            const checkoutDate = new Date(booking.checkOut);
            return checkoutDate.getTime() >= today.getTime();
          })
          .reduce((sum: number, booking: any) => sum + (parseInt(booking.spotsBooked, 10) || 0), 0);
        
        setLocalBookedCount(Number(activeAllocations) || 0);
      } else {
        setLocalBookedCount(0);
        setHasLocalBookings(false);
      }
    } catch (e) {
      console.error("Local client storage read exceptions:", e);
    }
  };

  useEffect(() => {
    const today = new Date();
    todayStr === "" && setTodayStr(today.toISOString().split("T")[0]);
  }, []);

  useEffect(() => {
    if (catalog) {
      fetchAvailability();
    }
  }, [selectedServiceId, dbStatus, catalog]);

  useEffect(() => {
    if (catalog) {
      const currentCategoryItems = catalog[activeTab];
      if (currentCategoryItems && currentCategoryItems.length > 0) {
        setSelectedServiceId(currentCategoryItems[0].id);
      }
    }
  }, [activeTab, catalog]);

  // Handle loading state dynamically while connecting to the database
  if (!catalog) {
    return (
      <div className={`min-h-screen py-20 flex flex-col items-center justify-center transition-colors duration-300 ${isDarkMode ? "bg-zinc-950 text-zinc-100" : "bg-[#fdfbf7] text-zinc-900"}`}>
        <div className="text-center space-y-4">
          <div className="w-10 h-10 border-4 border-amber-500 border-t-transparent rounded-full animate-spin mx-auto"></div>
          <p className="text-[10px] font-mono tracking-widest text-zinc-400 uppercase">Synchronizing Portal Database Infrastructure...</p>
        </div>
      </div>
    );
  }

  // Deduct local allocations ONLY when the database is offline to prevent double deduction
  const activeLocalAllocations = dbStatus === "offline" ? localBookedCount : 0;
  const liveAvailableSpots = Math.max(0, capacity - totalBooked - activeLocalAllocations);

  const calculateDays = (): number => {
    if (!checkIn || !checkOut) return 1;
    const days = Math.ceil((new Date(checkOut).getTime() - new Date(checkIn).getTime()) / (1000 * 60 * 60 * 24));
    return days > 0 ? days : 1;
  };

  const bookingNights = calculateDays();
  const subtotalPrice = bookingNights * activeService.priceETB * spotsToBook;
  const vatTax = subtotalPrice * 0.15;
  const finalTotalPrice = subtotalPrice + vatTax;

  const runSubmitBooking = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);
    setErrorMessage(null);
    setSuccessMessage(null);

    // Strict capacity threshold validation
    if (liveAvailableSpots <= 0) {
      setErrorMessage("Reservation failed. This resource layout is completely booked. No vacant spots remaining.");
      setIsProcessing(false);
      return;
    }

    if (spotsToBook > liveAvailableSpots) {
      setErrorMessage(`Reservation failed. You requested ${spotsToBook} spot(s), but only ${liveAvailableSpots} spot(s) are currently vacant.`);
      setIsProcessing(false);
      return;
    }

    const generatedReferenceToken = "REF-" + Math.floor(100000 + Math.random() * 900000);
    const timestampString = new Date().toISOString().replace("T", " ").substring(0, 16);

    const bookingPayload = {
      firstName,
      lastName,
      email,
      passportId: passportOrId,
      serviceId: selectedServiceId,
      checkIn,
      checkOut,
      spotsBooked: parseInt(spotsToBook.toString(), 10),
      totalPrice: parseFloat(finalTotalPrice.toString()),
      paymentMethod,
      clearingBank: paymentMethod === "bank" ? selectedBank : "N/A",
      referenceToken: generatedReferenceToken,
      timestamp: timestampString
    };

    try {
      const response = await fetch("/api/v1/user/book", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(bookingPayload),
      });

      if (!response.ok) {
        throw new Error(`Database error status code: ${response.status}`);
      }

      // Local storage cache is updated only on successful DB resolution
      const existing = localStorage.getItem("hotel_bookings");
      const currentBookings = existing ? JSON.parse(existing) : [];
      currentBookings.push(bookingPayload);
      localStorage.setItem("hotel_bookings", JSON.stringify(currentBookings));

      setSuccessMessage(`Reservation secured for ${activeService.name}. Reference ID: ${generatedReferenceToken}`);
      
      setFirstName("");
      setLastName("");
      setEmail("");
      setPassportOrId("");
      setCheckIn("");
      setCheckOut("");
      setSpotsToBook(1);
      await fetchAvailability();
    } catch (err: any) {
      console.error("Database submission execution rejected:", err);
      setErrorMessage(`Failed to complete reservation. The backend database or server is unreachable. Please verify that your backend server is running and database configuration is connected.`);
    } finally {
      setIsProcessing(false);
    }
  };

  const handleClearCache = () => {
    try {
      localStorage.removeItem("hotel_bookings");
      setLocalBookedCount(0);
      setHasLocalBookings(false);
      setErrorMessage(null);
      fetchAvailability();
    } catch (err) {
      console.error("Failed to reset client storage:", err);
    }
  };

  if (successMessage) {
    return (
      <div className={`min-h-screen py-20 px-4 flex flex-col items-center justify-center ${isDarkMode ? "bg-zinc-950 text-zinc-100" : "bg-stone-50 text-zinc-900"}`}>
        <div className={`w-full max-w-xl p-10 rounded-[32px] border text-center space-y-6 ${isDarkMode ? "bg-zinc-900 border-zinc-800" : "bg-white border-stone-200/80 shadow-2xl"}`}>
          <div className="w-16 h-16 bg-emerald-500/10 text-emerald-400 rounded-full flex items-center justify-center text-3xl mx-auto">✓</div>
          <h2 className="text-2xl font-serif font-light tracking-tight text-amber-500">Luxury Asset Secured</h2>
          <p className="text-xs font-mono opacity-80 max-w-md mx-auto">{successMessage}</p>
          <button onClick={() => setSuccessMessage(null)} className="w-full h-12 rounded-xl bg-amber-500 text-zinc-950 font-black uppercase text-xs tracking-wider hover:bg-amber-400 transition-all shadow-md">
            Return to Booking Window
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className={`min-h-screen pb-28 transition-colors duration-300 ${isDarkMode ? "bg-zinc-950 text-zinc-100" : "bg-[#fdfbf7] text-zinc-900"}`}>
      
      <header className={`sticky top-0 w-full z-40 border-b backdrop-blur-md ${isDarkMode ? "bg-zinc-950/90 border-zinc-900" : "bg-[#fdfbf7]/90 border-stone-200"}`}>
        <div className="max-w-4xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex flex-col space-y-1">
            <span className="font-mono text-[9px] uppercase text-amber-500 tracking-widest font-black">ApexStay Resort Infrastructure Portal</span>
            <div className="flex items-center space-x-2">
              <h1 className="text-base font-serif font-light tracking-tight mr-2">VIP Resource Booking Registry</h1>
              <span className={`w-2 h-2 rounded-full ${dbStatus === "connected" ? "bg-emerald-500" : dbStatus === "offline" ? "bg-amber-500 animate-pulse" : "bg-zinc-500"}`} />
              <span className="text-[9px] font-mono uppercase tracking-wider text-zinc-400">
                {dbStatus === "connected" ? "Database Online" : dbStatus === "offline" ? "Database Offline" : "Syncing..."}
              </span>
              {hasLocalBookings && (
                <button
                  type="button"
                  onClick={handleClearCache}
                  className="text-[9px] font-mono underline text-amber-500 hover:text-amber-400 ml-2"
                >
                  (Reset Local Cache)
                </button>
              )}
            </div>
          </div>
          <Link href="/dashboard" className={`text-xs font-mono font-bold px-4 py-2 rounded-xl border transition-all hover:opacity-80 ${
            isDarkMode ? "border-zinc-800 text-zinc-300" : "border-stone-200 text-zinc-700 bg-white shadow-sm"
          }`}>
            ← Main Controls
          </Link>
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-6 pt-12 space-y-12">
        {errorMessage && (
          <div className="p-4 rounded-xl text-xs font-mono bg-red-500/10 border border-red-500/20 text-red-400 leading-relaxed">
            ⚠ Operational Error: {errorMessage}
          </div>
        )}

        <form onSubmit={runSubmitBooking} className="space-y-10">
          
          {/* STEP 1: CATEGORY TABS */}
          <div className="space-y-3">
            <label className="text-xs font-mono uppercase text-zinc-400 tracking-wider block">Step 1: Select Your Service Category</label>
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
              {[
                { id: "bedrooms", label: "🛌 Bedrooms" },
                { id: "meeting_halls", label: "💼 Meeting Halls" },
                { id: "wedding_pavilions", label: "✨ Wedding Venues" },
                { id: "vip_helipad", label: "🚁 Helipad slots" },
                { id: "exclusive_services", label: "🛡️ VIP Convoys" }
              ].map((tab) => (
                <button
                  type="button" key={tab.id} onClick={() => setActiveTab(tab.id as any)}
                  className={`py-3 px-1 text-[11px] font-mono font-bold rounded-xl border transition-all text-center ${
                    activeTab === tab.id
                      ? "bg-amber-500 text-zinc-950 border-amber-600 shadow-md"
                      : isDarkMode ? "bg-zinc-900/50 border-zinc-800 text-zinc-400 hover:bg-zinc-900" : "bg-white border-stone-200 text-stone-600 hover:bg-stone-50"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* STEP 2: DROP-SELECTION & LIVE CAPACITY */}
          <div className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="sm:col-span-2 flex flex-col space-y-2">
                <label className="text-xs font-mono uppercase text-zinc-400 tracking-wider">Step 2: Choose Specific Asset Layout</label>
                <select
                  value={selectedServiceId}
                  onChange={(e) => setSelectedServiceId(e.target.value)}
                  className={`h-12 px-3 rounded-xl border text-xs font-mono font-medium focus:outline-none transition-colors ${
                    isDarkMode ? "bg-zinc-900 border-zinc-800 text-white" : "bg-white border-stone-200 text-zinc-900"
                  }`}
                >
                  {catalog[activeTab]?.map((item: any) => (
                    <option key={item.id} value={item.id}>
                      {item.name} — ({item.priceETB.toLocaleString()} ETB / Day)
                    </option>
                  ))}
                </select>
              </div>
              <div className="flex flex-col space-y-2">
                <label className="text-xs font-mono uppercase text-zinc-400 tracking-wider">Live Availability</label>
                <div className={`h-12 rounded-xl border flex items-center justify-center text-xs font-bold font-mono ${
                  liveAvailableSpots <= 3 ? "bg-red-500/10 text-red-400 border-red-500/20 animate-pulse" : "bg-emerald-500/10 text-emerald-400 border-emerald-500/20"
                }`}>
                  🟢 {liveAvailableSpots} Vacant Spot{liveAvailableSpots !== 1 ? "s" : ""} Left
                </div>
              </div>
            </div>
            <div className={`p-4 rounded-xl text-xs font-sans border leading-relaxed ${isDarkMode ? "bg-zinc-900/30 border-zinc-900 text-zinc-300" : "bg-stone-50 border-stone-200 text-stone-600"}`}>
              ⭐ <strong>Size & Special Features Included:</strong> {activeService.desc}
            </div>
          </div>

          {/* STEP 3: PRIMARY GUEST INFO */}
          <div className="space-y-3">
            <label className="text-xs font-mono uppercase text-zinc-400 tracking-wider block">Step 3: Primary Guest Information</label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <input type="text" required placeholder="First Name" value={firstName} onChange={(e) => setFirstName(e.target.value)} className={`h-12 px-4 rounded-xl border text-xs font-mono transition-colors ${isDarkMode ? "bg-zinc-900 border-zinc-800 text-white" : "bg-white border-stone-200 text-zinc-900"}`} />
              <input type="text" required placeholder="Last Name" value={lastName} onChange={(e) => setLastName(e.target.value)} className={`h-12 px-4 rounded-xl border text-xs font-mono transition-colors ${isDarkMode ? "bg-zinc-900 border-zinc-800 text-white" : "bg-white border-stone-200 text-zinc-900"}`} />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
              <input type="email" required placeholder="Email Address" value={email} onChange={(e) => setEmail(e.target.value)} className={`h-12 px-4 rounded-xl border text-xs font-mono transition-colors ${isDarkMode ? "bg-zinc-900 border-zinc-800 text-white" : "bg-white border-stone-200 text-zinc-900"}`} />
              <input type="text" required placeholder="Passport ID / National ID Reference" value={passportOrId} onChange={(e) => setPassportOrId(e.target.value)} className={`h-12 px-4 rounded-xl border text-xs font-mono uppercase transition-colors ${isDarkMode ? "bg-zinc-900 border-zinc-800 text-white" : "bg-white border-stone-200 text-zinc-900"}`} />
            </div>
          </div>

          {/* STEP 4: TIMEFRAME CALENDAR SELECTORS */}
          <div className="space-y-3">
            <label className="text-xs font-mono uppercase text-zinc-400 tracking-wider block">Step 4: Reservation Timeframe Duration</label>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="flex flex-col space-y-1">
                <span className="text-[10px] font-mono text-zinc-400">Check-In Arrival</span>
                <input type="date" required min={todayStr} value={checkIn} onChange={(e) => setCheckIn(e.target.value)} className={`h-12 px-4 rounded-xl border text-xs font-mono transition-colors ${isDarkMode ? "bg-zinc-900 border-zinc-800 text-white" : "bg-white border-stone-200 text-zinc-900"}`} />
              </div>
              <div className="flex flex-col space-y-1">
                <span className="text-[10px] font-mono text-zinc-400">Check-Out Departure</span>
                <input type="date" required min={checkIn || todayStr} value={checkOut} onChange={(e) => setCheckOut(e.target.value)} className={`h-12 px-4 rounded-xl border text-xs font-mono transition-colors ${isDarkMode ? "bg-zinc-900 border-zinc-800 text-white" : "bg-white border-stone-200 text-zinc-900"}`} />
              </div>
              <div className="flex flex-col space-y-1">
                <span className="text-[10px] font-mono text-zinc-400">Quantity / Allocation spots</span>
                <input type="number" required min="1" max="10" value={spotsToBook} onChange={(e) => setSpotsToBook(Math.max(1, parseInt(e.target.value) || 1))} className={`h-12 px-4 rounded-xl border text-xs font-mono transition-colors ${isDarkMode ? "bg-zinc-900 border-zinc-800 text-white" : "bg-white border-stone-200 text-zinc-900"}`} />
              </div>
            </div>
          </div>

          {/* STEP 5: PAYMENT CLEARING LAYOUT */}
          <div className="space-y-3">
            <label className="text-xs font-mono uppercase text-zinc-400 tracking-wider block">Step 5: Settlement Channel Matrix</label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <select
                value={paymentMethod}
                onChange={(e) => setPaymentMethod(e.target.value as any)}
                className={`h-12 px-3 rounded-xl border text-xs font-mono focus:outline-none transition-colors ${
                  isDarkMode ? "bg-zinc-900 border-zinc-800 text-white" : "bg-white border-stone-200 text-zinc-900"
                }`}
              >
                <option value="telebirr">Telebirr Mobile Payment</option>
                <option value="cbe_birr">CBE Birr Digital Wallet</option>
                <option value="bank">Direct Bank Wire Clearing</option>
              </select>

              {paymentMethod === "bank" ? (
                <select
                  value={selectedBank}
                  onChange={(e) => setSelectedBank(e.target.value)}
                  className={`h-12 px-3 rounded-xl border text-xs font-mono focus:outline-none transition-colors ${
                    isDarkMode ? "bg-zinc-900 border-zinc-800 text-white" : "bg-white border-stone-200 text-zinc-900"
                  }`}
                >
                  <option value="Commercial Bank of Ethiopia (CBE)">Commercial Bank of Ethiopia (CBE)</option>
                  <option value="Awash International Bank">Awash International Bank</option>
                  <option value="Dashen Bank">Dashen Bank</option>
                  <option value="Abyssinia Bank">Bank of Abyssinia</option>
                </select>
              ) : (
                <div className={`h-12 px-4 rounded-xl border flex items-center text-xs font-mono opacity-50 ${isDarkMode ? "bg-zinc-900/40 border-zinc-900" : "bg-stone-100 border-stone-200"}`}>
                  Instant gateway verification active
                </div>
              )}
            </div>
          </div>

          {/* STEP 6: PRICING METRICS RECONCILIATION */}
          <div className={`p-6 border rounded-[22px] space-y-3 font-mono text-xs ${isDarkMode ? "bg-amber-500/5 border-amber-500/10" : "bg-amber-50/40 border-amber-200/50"}`}>
            <span className="text-[10px] uppercase tracking-wider text-zinc-400 block font-bold">Step 6: Financial Breakdown Statement</span>
            <div className="flex justify-between items-center opacity-80">
              <span>Subtotal ({bookingNights} Night{bookingNights !== 1 ? "s" : ""} × {spotsToBook} Slot{spotsToBook !== 1 ? "s" : ""}):</span>
              <span>{subtotalPrice.toLocaleString()} ETB</span>
            </div>
            <div className="flex justify-between items-center opacity-80 border-b pb-2 border-dashed border-zinc-700/40">
              <span>Federal VAT Assessment (15%):</span>
              <span>{vatTax.toLocaleString()} ETB</span>
            </div>
            <div className="flex justify-between items-center pt-1 text-sm font-bold">
              <span className="text-amber-500">Total Aggregated Valuation:</span>
              <span className="text-base text-amber-500">{finalTotalPrice.toLocaleString()} ETB</span>
            </div>
          </div>

          {/* SUBMIT BUTTON */}
          <button 
            type="submit" 
            disabled={isProcessing || liveAvailableSpots <= 0} 
            className={`w-full h-14 rounded-xl font-black uppercase text-xs tracking-wider font-mono transition-all shadow-lg ${
              liveAvailableSpots <= 0 
                ? "bg-zinc-800 text-zinc-500 cursor-not-allowed shadow-none border border-zinc-700" 
                : "bg-amber-500 text-zinc-950 hover:bg-amber-400 shadow-amber-500/10"
            }`}
          >
            {isProcessing 
              ? "TRANSMITTING SECURE DATA RECORDS..." 
              : liveAvailableSpots <= 0 
                ? "🚫 Asset Sold Out / Fully Booked" 
                : "⚡ Complete My Secure Reservation"}
          </button>
        </form>
      </main>
    </div>
  );
}