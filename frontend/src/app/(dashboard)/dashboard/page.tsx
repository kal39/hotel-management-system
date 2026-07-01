// frontend/src/app/(dashboard)/dashboard/page.tsx
"use client";

import React, { useState, useEffect } from "react";
import { useTheme } from "@/context/ThemeContext";

interface PropertyService {
  id: string;
  title: string;
  category: string;
  icon: string;
  images: string[];
  description: string;
  metrics: string;
  highlights: string[];
  operationalCapacity: number;
}

const operationalServices: PropertyService[] = [
  {
    id: "rooms",
    title: "Bespoke Bedrooms & Sanctuaries",
    category: "Bedrooms & Suites",
    icon: "🛌",
    images: [
      "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1590490360182-c33d57733427?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1566665797739-1674de7a421a?q=80&w=800&auto=format&fit=crop"
    ],
    description: "Automated circadian environments engineered around individualized micro-climate adjustments and physical sleep telemetry metrics.",
    metrics: "48 Master Suites Active",
    highlights: ["Circadian light curves", "Allergen scrubbing filtration", "Aero-Gel adaptive beds"],
    operationalCapacity: 92
  },
  {
    id: "restaurants",
    title: "Gastronomy & Michelin Dining",
    category: "Exclusive Services",
    icon: "🍽️",
    images: [
      "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=800&auto=format&fit=crop"
    ],
    description: "Three signature fine-dining spaces delivering globally authenticated tasting profiles engineered by world-renowned chefs.",
    metrics: "3 Michelin Kitchens Active",
    highlights: ["ISO-9 Clean Zone Technical Suite", "14k Bottle Rare Vintage Cellar", "Micro-Seasonal Menus"],
    operationalCapacity: 85
  },
  {
    id: "swimmingpools",
    title: "Infinity Pool & Hydro Telemetry",
    category: "Bedrooms & Suites",
    icon: "🏊",
    images: [
      "https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1540555700478-4be289fbecef?q=80&w=800&auto=format&fit=crop"
    ],
    description: "Suspended thermodynamic channels featuring dual-stage chemical-free copper-silver ionization filtration and panoramic oceanic views.",
    metrics: "Optimal 24°C Configuration",
    highlights: ["Underwater lo-fi soundscapes", "Automated custom climate cabanas", "Solar thermal heating grids"],
    operationalCapacity: 100
  },
  {
    id: "gym",
    title: "Elite Fitness Kinetics Gym",
    category: "Exclusive Services",
    icon: "🏋️",
    images: [
      "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=800&auto=format&fit=crop"
    ],
    description: "High-performance tracking equipment integrated with custom coaching analytics, pneumatic telemetry modules, and enriched oxygen channels.",
    metrics: "24/7 VIP Key Card Access",
    highlights: ["Technogym Artis Ecosystem", "22% Enriched Oxygen Flow Channels", "Twin Cryo Chambers"],
    operationalCapacity: 78
  },
  {
    id: "weddinghalls",
    title: "Grand Wedding & Celebration Pavilions",
    category: "Wedding Pavilions",
    icon: "💍",
    images: [
      "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?q=80&w=800&auto=format&fit=crop"
    ],
    description: "Acoustically perfect banqueting environments with column-free wide-span framing designed for iconic event choreography.",
    metrics: "3 Master Pavilions Available",
    highlights: ["8.5 Meter Clear Working Height", "Meyer Sound Line Arrays", "4K Curved Wall Projection"],
    operationalCapacity: 60
  },
  {
    id: "meetinghalls",
    title: "Summit Rooms & Corporate Enclaves",
    category: "Meeting Halls",
    icon: "💼",
    images: [
      "https://images.unsplash.com/photo-1517502884422-41eaead166d4?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1396328329606-2580798e4d29?q=80&w=800&auto=format&fit=crop"
    ],
    description: "Encrypted, signal-shielded environments wired with redundant 10Gbps fiber rings for mission-critical strategic global assemblies.",
    metrics: "5 Scalable Conference Blocks",
    highlights: ["TEMPEST Level-Alpha Shielding", "Biometric Terminal Entry Ports", "Localized noise neutralization"],
    operationalCapacity: 45
  },
  {
    id: "spa",
    title: "Bio-Regenerative Wellness & Spa",
    category: "Wellness & Spa",
    icon: "🧘",
    images: [
      "https://images.unsplash.com/photo-1540555700478-4be289fbecef?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?q=80&w=800&auto=format&fit=crop"
    ],
    description: "Advanced cellular recovery modules utilizing sensory deprivation environments, hyperbaric chambers, and customized molecular hydration diagnostics.",
    metrics: "8 Treatment Bays Operational",
    highlights: ["Hyperbaric Oxygen Pods", "Near-Infrared Light Saunas", "Neuro-Acoustic Sound Beds"],
    operationalCapacity: 88
  },
  {
    id: "transit",
    title: "Aero-Logistics & Helipad Terminal",
    category: "Transit & Logistics",
    icon: "🚁",
    images: [
      "https://images.unsplash.com/photo-1540962351504-03099e0a754b?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1517999144091-3d9dca6d1e43?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1559136555-9303baea8ebd?q=80&w=800&auto=format&fit=crop"
    ],
    description: "Private automated customs infrastructure, twin reinforced landing launchpads, and executive EV transit management grids.",
    metrics: "6 Touchdown Clearances Active",
    highlights: ["All-Weather Flight Array", "Secure Vault Transfers", "Autonomous Fleet Array"],
    operationalCapacity: 70
  }
];

export default function UserDashboardCatalog() {
  const { isDarkMode } = useTheme();
  const [activeImageIndexes, setActiveImageIndexes] = useState<Record<string, number>>({});
  
  const [activeSubViewId, setActiveSubViewId] = useState<string | null>(null);
  const [subViewImgIndex, setSubViewImgIndex] = useState<number>(0);

  useEffect(() => {
    const handleHashCheck = () => {
      const hash = window.location.hash.replace("#", "");
      if (["meetinghalls", "transit", "rooms", "restaurants", "swimmingpools", "gym", "weddinghalls", "spa"].includes(hash)) {
        setActiveSubViewId(hash);
        setSubViewImgIndex(0);
      } else {
        setActiveSubViewId(null);
      }
    };
    
    handleHashCheck();
    window.addEventListener("hashchange", handleHashCheck);
    return () => window.removeEventListener("hashchange", handleHashCheck);
  }, []);

  const handleNextImage = (serviceId: string, maxImages: number, e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setActiveImageIndexes((prev) => ({
      ...prev,
      [serviceId]: ((prev[serviceId] || 0) + 1) % maxImages,
    }));
  };

  const handlePrevImage = (serviceId: string, maxImages: number, e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setActiveImageIndexes((prev) => ({
      ...prev,
      [serviceId]: ((prev[serviceId] || 0) - 1 + maxImages) % maxImages,
    }));
  };

  if (activeSubViewId) {
    const activeService = operationalServices.find(s => s.id === activeSubViewId);
    
    if (activeService) {
      return (
        <div className={`min-h-screen pb-24 transition-colors duration-300 ${isDarkMode ? "bg-zinc-950 text-zinc-100" : "bg-[#fdfbf7] text-zinc-900"}`}>
          <div className="max-w-5xl mx-auto px-6 pt-12">
            
            <div className="mb-6">
              <button 
                onClick={() => {
                  window.location.hash = "";
                  setActiveSubViewId(null);
                }} 
                className="text-xs font-mono text-amber-500 hover:underline flex items-center gap-1 bg-transparent border-none cursor-pointer"
              >
                ← Back to Asset Matrix Directory
              </button>
            </div>

            <div className="relative aspect-[21/9] w-full rounded-[24px] overflow-hidden bg-zinc-900 shadow-xl border border-zinc-900/10 mb-8">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img 
                src={activeService.images[subViewImgIndex]} 
                alt={`${activeService.title} Showcase`} 
                className="w-full h-full object-cover filter brightness-95 transition-all duration-500"
              />
              <div className="absolute bottom-4 right-4 bg-zinc-950/80 backdrop-blur-md border border-zinc-800/50 px-3 py-1 rounded-xl text-[10px] font-mono text-zinc-400">
                System Node Status: Online / Verified
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4 mb-10">
              {activeService.images.map((img, index) => (
                <button 
                  key={index}
                  onClick={() => setSubViewImgIndex(index)}
                  className={`relative aspect-[16/10] rounded-xl overflow-hidden border-2 transition-all ${
                    subViewImgIndex === index ? "border-amber-500 scale-[0.98]" : "border-transparent opacity-60 hover:opacity-100"
                  }`}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={img} alt={`Preview ${index + 1}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="md:col-span-2 space-y-4">
                <span className="text-[10px] font-mono text-amber-500 uppercase tracking-widest font-bold">System Matrix // {activeService.id}</span>
                <h1 className="text-3xl font-light tracking-tight">{activeService.title}</h1>
                <p className="text-sm font-light leading-relaxed opacity-70">
                  {activeService.description}
                </p>
                <div className="flex flex-wrap gap-2 pt-2">
                  {activeService.highlights.map((tag, i) => (
                    <span key={i} className={`text-[10px] font-mono px-3 py-1 rounded-lg ${isDarkMode ? "bg-zinc-900 text-zinc-400" : "bg-stone-100 text-stone-600"}`}>
                      ▪ {tag}
                    </span>
                  ))}
                </div>
              </div>
              
              <div className={`p-6 rounded-2xl border backdrop-blur-md h-fit ${isDarkMode ? "bg-zinc-900/20 border-zinc-900" : "bg-white border-stone-200"}`}>
                <span className="text-[10px] font-mono opacity-40 uppercase block mb-2">Operational Telemetry</span>
                <div className="text-2xl font-light text-amber-500 font-mono">{activeService.metrics}</div>
                <div className="w-full bg-zinc-800 h-1.5 rounded-full mt-4 overflow-hidden">
                  <div className="bg-amber-500 h-full" style={{ width: `${activeService.operationalCapacity}%` }} />
                </div>
                <div className="text-[9px] font-mono opacity-50 mt-2 text-right">Capacity Load: {activeService.operationalCapacity}%</div>
              </div>
            </div>

          </div>
        </div>
      );
    }
  }

  return (
    <div className={`min-h-screen pb-24 transition-colors duration-300 ${isDarkMode ? "bg-zinc-950 text-zinc-100" : "bg-[#fdfbf7] text-zinc-900"}`}>
      
      <div className={`border-b backdrop-blur-md ${isDarkMode ? "bg-zinc-900/20 border-zinc-900" : "bg-stone-100/50 border-stone-200"}`}>
        <div className="max-w-6xl mx-auto px-6 py-14">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div>
              <span className="text-[10px] font-mono uppercase tracking-widest font-black text-amber-500">Ecosystem Management Hub</span>
              <h1 className="text-4xl font-light tracking-tight mt-1">Property Assets Overview</h1>
              <p className="text-xs opacity-60 max-w-xl mt-2 font-light leading-relaxed">
                Seamless management telemetry. Review capacity factors, monitor live telemetry configurations, or execute immediate resource provisioning directives.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 pt-12">
        
        <div className="flex items-center justify-end mb-8 pb-4 border-b border-zinc-900/10">
          <span className="text-[11px] font-mono opacity-40">{operationalServices.length} operational zones active</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {operationalServices.map((service) => {
            const currentImgIndex = activeImageIndexes[service.id] || 0;
            return (
              <div 
                key={service.id}
                className={`group flex flex-col rounded-[24px] border overflow-hidden backdrop-blur-md transition-all duration-300 hover:-translate-y-1.5 ${
                  isDarkMode 
                    ? "bg-zinc-900/30 border-zinc-900 hover:border-amber-500/20 hover:shadow-[0_12px_40px_rgba(245,158,11,0.03)]" 
                    : "bg-white border-stone-200/80 hover:border-amber-500/30 hover:shadow-[0_12px_40px_rgba(0,0,0,0.03)]"
                }`}
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-zinc-900 border-b border-zinc-900/10">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img 
                    src={service.images[currentImgIndex]} 
                    alt={`${service.title} view ${currentImgIndex + 1}`} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 filter brightness-[0.95]"
                  />
                  
                  {service.images.length > 1 && (
                    <>
                      <button
                        onClick={(e) => handlePrevImage(service.id, service.images.length, e)}
                        className="absolute left-2 top-1/2 -translate-y-1/2 bg-zinc-950/70 text-zinc-100 opacity-0 group-hover:opacity-100 transition-opacity duration-200 hover:bg-amber-500 hover:text-zinc-950 rounded-full w-6 h-6 flex items-center justify-center text-xs font-mono backdrop-blur-sm z-10"
                      >
                        ‹
                      </button>
                      <button
                        onClick={(e) => handleNextImage(service.id, service.images.length, e)}
                        className="absolute right-2 top-1/2 -translate-y-1/2 bg-zinc-950/70 text-zinc-100 opacity-0 group-hover:opacity-100 transition-opacity duration-200 hover:bg-amber-500 hover:text-zinc-950 rounded-full w-6 h-6 flex items-center justify-center text-xs font-mono backdrop-blur-sm z-10"
                      >
                        ›
                      </button>
                      
                      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1 z-10">
                        {service.images.map((_, dotIndex) => (
                          <div 
                            key={dotIndex}
                            className={`h-1 rounded-full transition-all duration-300 ${
                              currentImgIndex === dotIndex ? "w-3 bg-amber-500" : "w-1 bg-zinc-500/50"
                            }`}
                          />
                        ))}
                      </div>
                    </>
                  )}

                  <div className="absolute top-4 left-4 bg-zinc-950/80 text-amber-500 rounded-xl w-9 h-9 flex items-center justify-center text-sm backdrop-blur-md border border-zinc-800/50 font-mono shadow-md">
                    {service.icon}
                  </div>
                  <div className="absolute top-4 right-4 bg-zinc-950/80 text-zinc-400 px-2.5 py-1 rounded-lg text-[9px] font-mono uppercase tracking-wider border border-zinc-800/50 backdrop-blur-sm">
                    {service.category}
                  </div>
                  
                  <div className="absolute bottom-0 left-0 w-full h-[3px] bg-zinc-800 z-10">
                    <div 
                      className="h-full bg-amber-500 transition-all duration-500" 
                      style={{ width: `${service.operationalCapacity}%` }}
                    />
                  </div>
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
                  <div className="space-y-2">
                    <h3 className="text-base font-medium tracking-tight group-hover:text-amber-500 transition-colors duration-300">
                      {service.title}
                    </h3>
                    <p className="text-xs font-light leading-relaxed opacity-70">
                      {service.description}
                    </p>
                  </div>

                  <div className="space-y-4">
                    <div className="flex flex-wrap gap-1">
                      {service.highlights.map((tag, i) => (
                        <span 
                          key={i} 
                          className={`text-[9px] font-mono px-2 py-0.5 rounded-md ${
                            isDarkMode ? "bg-zinc-800/50 text-zinc-400 border border-zinc-800/30" : "bg-stone-100 text-stone-600 border border-stone-200/40"
                          }`}
                        >
                          ▪ {tag}
                        </span>
                      ))}
                    </div>

                    <div className={`pt-3.5 border-t flex items-center justify-between ${isDarkMode ? "border-zinc-900" : "border-stone-100"}`}>
                      <div className="flex flex-col">
                        <span className="text-[10px] font-mono text-amber-500 font-bold">{service.metrics}</span>
                        <span className="text-[8px] font-mono opacity-40 uppercase tracking-tighter">Capacity Load: {service.operationalCapacity}%</span>
                      </div>
                      <button 
                        onClick={() => {
                          window.location.hash = service.id;
                          setActiveSubViewId(service.id);
                          setSubViewImgIndex(0);
                        }}
                        className="bg-transparent border-none p-0 cursor-pointer text-[11px] font-bold tracking-tight group-hover:translate-x-1 transition-transform duration-300 flex items-center gap-1 text-inherit"
                      >
                        System Matrix <span className="text-amber-500 text-xs">→</span>
                      </button>
                    </div>
                  </div>
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </div>
  );
}