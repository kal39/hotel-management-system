"use client";

import React from "react";

interface AdminLayoutProps {
  children: React.ReactNode;
}

export default function AdminLayout({ children }: AdminLayoutProps) {
  return (
    <div className="relative min-h-screen bg-zinc-950 text-zinc-100 font-sans tracking-tight antialiased selection:bg-amber-500/30 selection:text-amber-200 overflow-x-hidden">
      
      {/* LUXURY AMBIENT LAYER: GLASSMORPHISM BACKDROP BLUR SHARDS */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0 select-none">
        {/* Upper Left Amber Glow */}
        <div className="absolute top-[-20%] left-[-15%] w-[800px] h-[800px] rounded-full bg-gradient-to-br from-amber-500/10 to-transparent blur-[140px] opacity-70 animate-pulse [animation-duration:12s]" />
        
        {/* Center Subdued Structural Radial Highlight */}
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[1000px] h-[400px] rounded-full bg-zinc-900/40 blur-[120px]" />
        
        {/* Lower Right Deep Orange Accent Shard */}
        <div className="absolute bottom-[-10%] right-[-10%] w-[600px] h-[600px] rounded-full bg-gradient-to-tr from-orange-600/5 via-amber-500/5 to-transparent blur-[160px] opacity-60" />
      </div>

      {/* NOISE OVERLAY GRAIN FOR METALLIC/GLASS AESTHETIC TEXTURE */}
      <div 
        className="fixed inset-0 pointer-events-none opacity-[0.015] z-10 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:16px_16px]" 
        style={{ maskImage: "radial-gradient(ellipse_at_center,black,transparent)" }}
      />

      {/* CORE APPLICATION MOUNT FRAMEWORK */}
      <div className="relative z-20 min-h-screen flex flex-col justify-between">
        
        {/* INTEGRATED DECORATIVE RUNNING BAR */}
        <div className="w-full h-[2px] bg-gradient-to-r from-transparent via-amber-500/40 to-transparent opacity-80" />

        {/* MAIN VIEWPORT INTERFACE CONTAINER */}
        <main className="w-full flex-1 flex flex-col">
          {children}
        </main>

        {/* COMPACT INFRASTRUCTURE PLATFORM FOOTER METRIC */}
        <footer className="w-full py-4 px-8 border-t border-zinc-900/60 backdrop-blur-sm flex justify-between items-center text-[10px] font-mono tracking-widest text-zinc-600 uppercase">
          <div>
            <span>System Node: </span>
            <span className="text-zinc-500 font-bold">HMS-CORE-01</span>
          </div>
          <div className="flex items-center gap-1.5 select-none">
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-amber-500/70 animate-ping" />
            <span className="text-zinc-500">Secure Environment Active</span>
          </div>
        </footer>
      </div>
    </div>
  );
}