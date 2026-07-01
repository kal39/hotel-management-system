// frontend/src/app/page.tsx
"use client";

import React from "react";
import Link from "next/link";
import { useTheme } from "@/context/ThemeContext";

export default function Home() {
  const { isDarkMode, toggleTheme } = useTheme();

  return (
    <div className={`relative min-h-screen pb-32 overflow-x-hidden transition-colors duration-500 selection:bg-blue-500 selection:text-white ${
      isDarkMode ? "bg-zinc-950 text-zinc-100" : "bg-[#fdfbf7] text-zinc-900"
    }`}>

      {/* FIXED APPLICATION NAVBAR PORT */}
      <header className={`w-full border-b backdrop-blur-md px-6 lg:px-16 py-5 flex items-center justify-between sticky top-0 z-50 transition-colors duration-500 ${
        isDarkMode ? "border-zinc-900 bg-zinc-950/80" : "border-stone-200 bg-[#fdfbf7]/80"
      }`}>
        <Link href="/" className={`text-xs font-black tracking-[0.3em] uppercase transition-colors ${
          isDarkMode ? "text-white" : "text-zinc-900"
        }`}>
          LUXE STAY <span className={`font-serif italic font-light ${isDarkMode ? "text-blue-400" : "text-blue-600"}`}>Athenaeum Core</span>
        </Link>
        
        <div className="flex items-center gap-4">
          {/* THE MASTER LIGHT / DARK MODE TOGGLE (BORDER ONLY) */}
          <button
            type="button"
            onClick={toggleTheme}
            className={`text-[10px] font-black tracking-widest uppercase px-4 py-2.5 rounded-xl border transition-all bg-transparent cursor-pointer active:scale-95 select-none ${
              isDarkMode 
                ? "border-zinc-800 text-amber-400 hover:border-zinc-600 hover:text-amber-300" 
                : "border-stone-300 text-stone-700 hover:border-stone-900 hover:text-zinc-950"
            }`}
          >
            {isDarkMode ? "☀️ Light View" : "🌙 Dark View"}
          </button>

          {/* MASTER REDIRECT ROUTE TO THE INTERNAL MATRIX */}
          <Link 
            href="/dashboard" 
            className="bg-amber-500 hover:bg-amber-400 text-zinc-950 font-black text-[10px] tracking-widest uppercase px-5 py-2.5 rounded-xl transition-all shadow-lg shadow-amber-500/20"
          >
            Go To Dashboard
          </Link>
        </div>
      </header>

      {/* SECTION 1: IMMERSIVE FULL-SCREEN HERO IMAGE OVERLAY */}
      <section className="relative w-full min-h-[95vh] flex flex-col justify-center items-start px-6 lg:px-24 pt-24 pb-32">
        {/* Cinematic Backdrop Image */}
        <div className="absolute inset-0 w-full h-full z-0">
          <img 
            src="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?q=80&w=1800&auto=format&fit=crop" 
            alt="Refined Architecture Backdrop" 
            className={`w-full h-full object-cover contrast-[105%] transition-all duration-500 ${
              isDarkMode ? "brightness-[0.45]" : "brightness-[0.85]"
            }`}
          />
          {/* Subtle Dark Vignette Gradients */}
          <div className={`absolute inset-0 bg-gradient-to-t via-transparent to-zinc-950/20 ${
            isDarkMode ? "from-zinc-950" : "from-[#f4f4f0]/60"
          }`} />
          <div className="absolute inset-0 bg-gradient-to-r from-zinc-950/50 via-transparent to-transparent" />
        </div>

        {/* Text Details Directly Overlaid on Backdrop */}
        <div className="relative z-10 max-w-3xl space-y-6 mt-12">
          <h1 className={`text-5xl md:text-[5.5rem] font-light tracking-tight leading-[1.05] ${
            isDarkMode ? "text-white" : "text-zinc-900"
          }`}>
            Refined Spatial <br />
            <span className={`font-serif italic ${isDarkMode ? "text-blue-400" : "text-blue-600"}`}>Automation.</span>
          </h1>
          
          <div className="space-y-4 max-w-xl">
            <p className={`text-sm md:text-base font-semibold tracking-wide leading-relaxed ${
              isDarkMode ? "text-zinc-200" : "text-zinc-800"
            }`}>
              Connecting distributed premium suites, real-time occupancy management, and bespoke guest journey orchestration into a singular, responsive arrival experience.
            </p>
            <p className={`text-xs md:text-sm font-normal leading-relaxed ${
              isDarkMode ? "text-zinc-400" : "text-zinc-600"
            }`}>
              Our Next-Gen Premium Destination remains a stylish, modern, forward-thinking global leader of international hospitality orchestration.
            </p>
          </div>

          {/* Carousel indicators row mimicking reference display */}
          <div className="flex gap-2 pt-6">
            <span className={`w-2 h-2 rounded-full ${isDarkMode ? "bg-white" : "bg-zinc-800"}`} />
            <span className={`w-2 h-2 rounded-full ${isDarkMode ? "bg-white/40" : "bg-zinc-800/40"}`} />
            <span className={`w-2 h-2 rounded-full ${isDarkMode ? "bg-white/40" : "bg-zinc-800/40"}`} />
          </div>
        </div>

        {/* Floating Mini Aspect Images on the far right edge of Hero */}
        <div className="absolute right-6 lg:right-24 bottom-28 hidden md:flex flex-col gap-3 z-20 max-w-[130px]">
          <img src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=200" className="rounded-lg border border-white/20 shadow-md transform rotate-1" alt="Preview Frame" />
          <img src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=200" className="rounded-lg border border-white/20 shadow-md transform -rotate-2" alt="Preview Frame" />
        </div>

        {/* SECTION 2: HANGING HORIZONTAL CONSOLE RIBBON BAR (REPLICATING BOOKING FORM DESIGN) */}
        <div className={`absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-1/2 w-[90%] max-w-6xl z-30 grid grid-cols-1 md:grid-cols-4 border rounded-2xl shadow-[0_25px_50px_-12px_rgba(0,0,0,0.4)] overflow-hidden divide-y md:divide-y-0 md:divide-x ${
          isDarkMode 
            ? "bg-[#0a142c] text-white border-blue-900/40 divide-blue-950/50" 
            : "bg-white text-zinc-900 border-zinc-200 divide-zinc-100"
        }`}>
          <div className="p-5 flex flex-col justify-center">
            <span className={`text-[9px] font-black tracking-widest uppercase mb-0.5 ${isDarkMode ? "text-blue-400" : "text-zinc-400"}`}>SELECT DESTINATION</span>
            <div className="text-xs font-bold font-mono">Premium Ocean Villa</div>
          </div>
          <div className="p-5 flex flex-col justify-center">
            <span className={`text-[9px] font-black tracking-widest uppercase mb-0.5 ${isDarkMode ? "text-blue-400" : "text-zinc-400"}`}>ARRIVAL & CHECK-IN</span>
            <div className={`text-xs font-bold ${isDarkMode ? "text-zinc-300" : "text-zinc-700"}`}>Flexible / Guaranteed</div>
          </div>
          <div className="p-5 flex flex-col justify-center">
            <span className={`text-[9px] font-black tracking-widest uppercase mb-0.5 ${isDarkMode ? "text-blue-400" : "text-zinc-400"}`}>ROOM AVAILABILITY</span>
            <div className="text-xs font-bold">4 Luxury Wings Open</div>
          </div>
          <Link href="/dashboard" className="bg-[#5ce1e6] hover:bg-cyan-300 text-zinc-950 font-black text-xs tracking-widest uppercase flex items-center justify-center p-5 transition-colors duration-200">
            ACCESS OPERATOR CONSOLE
          </Link>
        </div>
      </section>

      {/* SECTION 3: INTERACTIVE PLATFORM DESCRIPTIVE SUMMARY */}
      <section className="max-w-7xl mx-auto px-6 lg:px-16 pt-36 pb-20 grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
        {/* Stacked Interactive Display Graphics */}
        <div className="lg:col-span-6 relative h-[380px] flex items-center justify-center">
          {/* Main Slate Interface Mockup Base */}
          <div className={`absolute top-0 left-0 w-[80%] p-5 rounded-2xl border shadow-2xl z-10 space-y-4 ${
            isDarkMode ? "bg-[#1b2336] border-zinc-800" : "bg-zinc-200 border-zinc-300"
          }`}>
            <div className="flex gap-1.5">
              <span className="w-2 h-2 rounded-full bg-red-500" />
              <span className="w-2 h-2 rounded-full bg-yellow-500" />
              <span className="w-2 h-2 rounded-full bg-green-500" />
            </div>
            <div className="h-32 bg-zinc-950/40 rounded-xl border border-zinc-900/60 p-3 flex flex-col justify-between">
              <div className="w-full h-1 bg-blue-500/20 rounded" />
              <div className="w-2/3 h-1 bg-blue-500/20 rounded" />
              <div className="w-1/2 h-1 bg-blue-500/20 rounded" />
            </div>
          </div>
          {/* Overlapping Bottom Visual Frame */}
          <div className={`absolute bottom-0 right-4 w-[55%] h-[200px] rounded-2xl overflow-hidden shadow-2xl z-20 border-2 ${
            isDarkMode ? "border-zinc-950" : "border-stone-100"
          }`}>
            <img src="https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?q=80&w=400" className="w-full h-full object-cover" alt="Property Management Monitor" />
          </div>
        </div>

        {/* Text Editorial Content Side */}
        <div className="lg:col-span-6 space-y-4">
          <div className="w-12 h-[2px] bg-amber-600/60" />
          <span className="text-[9px] font-black tracking-widest text-zinc-500 uppercase block">CORE ENVIRONMENT PERFORMANCE</span>
          <h2 className={`text-3xl font-light tracking-tight ${isDarkMode ? "text-zinc-100" : "text-zinc-900"}`}>The Luxe Stay Experience</h2>
          <p className={`text-xs md:text-sm leading-relaxed max-w-md ${isDarkMode ? "text-zinc-400" : "text-stone-600"}`}>
            Our luxury property ecosystem is engineered for visitors who seek a seamless combination of architectural design clarity, beautiful coastal isolation, and immediate live booking status synchronized effortlessly across all resort wings.
          </p>
          <div className="pt-2">
            <Link href="/dashboard" className="inline-block bg-[#c4b396] text-zinc-950 font-bold px-6 py-2.5 text-[10px] tracking-widest uppercase rounded shadow hover:bg-amber-200 transition-colors">
              VIEW CONSOLE REGISTRY
            </Link>
          </div>
        </div>
      </section>

      {/* SECTION 4: STAGGERED ULTRA-WIDE IMAGE BLOCKS */}
      <section className="w-full relative py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 w-full gap-0 items-stretch">
          
          {/* Big Horizontal Left Asset Block */}
          <div className="lg:col-span-6 h-[480px] relative">
            <img 
              src="https://images.unsplash.com/photo-1571896349842-33c89424de2d?q=80&w=1000" 
              className="w-full h-full object-cover" 
              alt="Luxury Space Architecture" 
            />
          </div>

          {/* Stacked Vertical Right Cards */}
          <div className="lg:col-span-6 flex flex-col justify-center bg-transparent z-20 px-6 lg:px-16 space-y-6 lg:-ml-20 mt-8 lg:mt-0">
            
            {/* Block 01 */}
            <div className={`border rounded-xl overflow-hidden max-w-lg shadow-2xl group ${
              isDarkMode ? "bg-[#121a2e] border-zinc-900" : "bg-white border-zinc-200/80"
            }`}>
              <div className="h-44 w-full overflow-hidden">
                <img src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=600" className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-500" alt="Asset Map" />
              </div>
              <div className={`p-4 border-t ${isDarkMode ? "bg-zinc-950/80 border-zinc-900 text-zinc-300" : "bg-zinc-50 border-zinc-100 text-zinc-800"}`}>
                <h4 className="text-xs font-black tracking-widest uppercase">01/Structural Asset Matrix</h4>
              </div>
            </div>

            {/* Block 02 */}
            <div className={`border rounded-xl overflow-hidden max-w-lg shadow-2xl group ${
              isDarkMode ? "bg-[#121a2e] border-zinc-900" : "bg-white border-zinc-200/80"
            }`}>
              <div className="h-44 w-full overflow-hidden">
                <img src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=600" className="w-full h-full object-cover grayscale brightness-70 group-hover:grayscale-0 transition-all duration-500" alt="Telemetry Map" />
              </div>
              <div className={`p-4 border-t ${isDarkMode ? "bg-zinc-950/80 border-zinc-900 text-zinc-300" : "bg-zinc-50 border-zinc-100 text-zinc-800"}`}>
                <h4 className="text-xs font-black tracking-widest uppercase">02/Operational Telemetry</h4>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* SECTION 5: OUR AMENITIES CONTAINER */}
      <section className="max-w-7xl mx-auto px-6 lg:px-16 py-12">
        <div className={`grid grid-cols-1 lg:grid-cols-12 bg-transparent rounded-2xl overflow-hidden border items-stretch shadow-xl ${
          isDarkMode ? "border-zinc-900" : "border-zinc-200/80"
        }`}>
          
          {/* Left Side: Half Grid Image Block */}
          <div className="lg:col-span-5 h-[380px] lg:h-auto relative group">
            <img 
              src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=600" 
              className="w-full h-full object-cover" 
              alt="Amenity Presentation Backdrop" 
            />
            <div className="absolute bottom-4 left-4 z-10">
              <h4 className="text-xs font-black tracking-widest text-white uppercase bg-zinc-950/80 px-3 py-1.5 rounded border border-zinc-800">
                03/Tenant Security Shards
              </h4>
            </div>
          </div>

          {/* Right Side: Replicated Sand Content Card List Panel */}
          <div className="lg:col-span-7 bg-[#fbf9f4] text-zinc-950 p-8 lg:p-12 flex flex-col justify-center space-y-6">
            <div className="space-y-2">
              <div className="w-10 h-[2px] bg-zinc-950" />
              <h3 className="text-2xl font-bold tracking-tight text-zinc-900">Our Amenities</h3>
              <p className="text-zinc-600 text-xs leading-relaxed max-w-md">
                The resort arrangement provides beautiful premium spaces cleanly and seamlessly. On our ground layout floors, enjoy an elegant combination of signature custom visual spaces, automated workflows, and modern guest service modules.
              </p>
            </div>

            {/* Pure hospitality focus amenity listings */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-3 gap-x-6 text-xs text-zinc-800 font-medium pt-2">
              <div className="flex items-center gap-2">🏊 Swimming pool</div>
              <div className="flex items-center gap-2">🏋️ Gym & torps</div>
              <div className="flex items-center gap-2">💆 Spa & massage</div>
              <div className="flex items-center gap-2">🛶 Boat tours</div>
              <div className="flex items-center gap-2">🏄 Surfing lessons</div>
              <div className="flex items-center gap-2">💠 Conference room</div>
              <div className="flex items-center gap-2">🤿 Diving & storking</div>
              <div className="flex items-center gap-2">🏖️ Private Beach</div>
            </div>
          </div>

        </div>
      </section>

    </div>
  );
}