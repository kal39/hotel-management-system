import React from "react";

interface CardProps {
  children: React.ReactNode;
  className?: string;
}

export function Card({ children, className = "" }: CardProps) {
  return (
    <div className={`bg-zinc-900/40 border border-zinc-800/60 rounded-2xl p-6 shadow-2xl backdrop-blur-sm ${className}`}>
      {children}
    </div>
  );
}