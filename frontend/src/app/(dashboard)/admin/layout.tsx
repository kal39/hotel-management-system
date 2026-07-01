"use client";

import React from "react";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 font-sans tracking-tight antialiased">
      {/* 
        Simplified Single-Pane Wrapper:
        Removed all global sidebar elements, navigation mappings, 
        and hardcoded header links so the inner login gate can take absolute control.
      */}
      <main className="w-full">
        {children}
      </main>
    </div>
  );
}