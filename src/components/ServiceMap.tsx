import React from "react";
import { MapPin, Compass, Crosshair, Grid, Shield, Zap } from "lucide-react";

interface HubLocation {
  id: string;
  name: string;
  region: string;
  lat: string;
  lng: string;
  xPct: number; // percentage coordinate on SVG grid
  yPct: number;
  fleetsCount: number;
  responseHrs: number;
  status: "Active" | "High Capacity" | "Dispatch Normal";
}

const HUBS: HubLocation[] = [
  {
    id: "south-central",
    name: "Dallas Metroplex Hub",
    region: "Texas & South Central Region",
    lat: "32.7767° N",
    lng: "96.7970° W",
    xPct: 52,
    yPct: 68,
    fleetsCount: 14,
    responseHrs: 2,
    status: "Active",
  },
  {
    id: "pacific-nw",
    name: "Seattle Forestry Base",
    region: "Pacific Northwest Sector",
    lat: "47.6062° N",
    lng: "122.3321° W",
    xPct: 18,
    yPct: 22,
    fleetsCount: 8,
    responseHrs: 2,
    status: "Dispatch Normal",
  },
  {
    id: "southwest",
    name: "Denver Canopy Center",
    region: "Rocky Mountain Division",
    lat: "39.7392° N",
    lng: "104.9903° W",
    xPct: 36,
    yPct: 45,
    fleetsCount: 6,
    responseHrs: 2,
    status: "Dispatch Normal",
  },
  {
    id: "southeast",
    name: "Atlanta Arbor Support",
    region: "Southeast Coastal Sector",
    lat: "33.7490° N",
    lng: "84.3880° W",
    xPct: 74,
    yPct: 64,
    fleetsCount: 11,
    responseHrs: 1.5,
    status: "High Capacity",
  },
  {
    id: "northeast",
    name: "Northeast Forest Hub",
    region: "Mid-Atlantic & New England",
    lat: "40.7128° N",
    lng: "74.0060° W",
    xPct: 86,
    yPct: 38,
    fleetsCount: 12,
    responseHrs: 2,
    status: "Active",
  },
  {
    id: "california",
    name: "Bay Area Arbor Base",
    region: "California Coastal Valley",
    lat: "37.7749° N",
    lng: "122.4194° W",
    xPct: 14,
    yPct: 50,
    fleetsCount: 9,
    responseHrs: 2,
    status: "Active",
  }
];

export default function ServiceMap() {
  return (
    <div className="w-full bg-stone-950 border border-stone-850 rounded-[32px] p-6 sm:p-8 lg:p-10 relative overflow-hidden shadow-2xl">
      {/* Decorative Technical Background Grids */}
      <div className="absolute inset-0 opacity-15 pointer-events-none select-none">
        {/* Repeating Grid Pattern */}
        <div 
          className="w-full h-full" 
          style={{
            backgroundImage: "radial-gradient(circle, #3a473d 1.2px, transparent 1.2px)",
            backgroundSize: "24px 24px"
          }} 
        />
      </div>

      {/* Outer Coordinate Lines */}
      <div className="absolute top-4 left-6 right-6 flex justify-between text-[9px] font-mono text-[#8D9977]/60 pointer-events-none select-none tracking-widest uppercase">
        <span>Lng Tracker // 130° W — 65° W</span>
        <span>LAT RANGE // 24° N — 49° N</span>
      </div>
      
      <div className="absolute bottom-4 left-6 right-6 flex justify-between text-[9px] font-mono text-[#8D9977]/60 pointer-events-none select-none tracking-widest uppercase mb-1">
        <span>Arbor Telemetry Node v4.0</span>
        <span>Secured Grid Sync Status: Active</span>
      </div>

      {/* Layout Content */}
      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        
        {/* Left Side: Technical Map Display and Coordinate Plots */}
        <div className="lg:col-span-8 flex flex-col space-y-4">
          <div className="relative w-full aspect-[16/10] bg-stone-900/85 border border-stone-800 rounded-2xl overflow-hidden shadow-inner group">
            
            {/* Coordinate Grid Lines in Backdrop */}
            <div className="absolute inset-0 flex flex-col justify-between p-4 pointer-events-none">
              <div className="h-[1px] w-full bg-stone-800/60 mt-12" />
              <div className="h-[1px] w-full bg-stone-800/60" />
              <div className="h-[1px] w-full bg-stone-850/60" />
              <div className="h-[1px] w-full bg-stone-800/60 mb-12" />
            </div>
            
            <div className="absolute inset-0 flex justify-between p-4 pointer-events-none">
              <div className="w-[1px] h-full bg-stone-800/60 ml-16" />
              <div className="w-[1px] h-full bg-stone-850/60" />
              <div className="w-[1px] h-full bg-stone-800/60" />
              <div className="w-[1px] h-full bg-stone-800/60 mr-16" />
            </div>

            {/* Radar Sweep Effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/0 via-emerald-500/2 to-emerald-500/0 w-[200%] h-full animate-[pulse_6s_infinite] -translate-x-1/2 pointer-events-none" />

            {/* Simulated Land/Water Boundary Aesthetic via Light Minimal Vector Curves */}
            <div className="absolute inset-0 opacity-10 pointer-events-none">
              <svg className="w-full h-full text-emerald-400" viewBox="0 0 1000 600" fill="none" stroke="currentColor">
                {/* Coastal mimic outline */}
                <path d="M 50,150 Q 80,180 120,130 T 200,100 T 300,120 T 400,200 T 500,250 T 600,220 T 750,300 T 850,280 T 950,350 L 990,380 L 990,590 L 100,590 Z" strokeWidth="1" />
                <path d="M 120,400 Q 180,480 300,420 T 520,380 T 700,490 T 900,460" strokeWidth="0.8" strokeDasharray="3,3" />
                {/* Compass graphic */}
                <circle cx="880" cy="120" r="40" strokeWidth="0.5" strokeDasharray="2,4" />
                <line x1="880" y1="70" x2="880" y2="170" strokeWidth="0.5" />
                <line x1="830" y1="120" x2="930" y2="120" strokeWidth="0.5" />
              </svg>
            </div>

            {/* Visual Header Grid Panel */}
            <div className="absolute top-3 left-3 bg-stone-950/90 border border-stone-800 px-3 py-1.5 rounded-lg flex items-center space-x-2 text-[10px] font-mono text-[#8D9977]">
              <Crosshair className="h-3 w-3 text-emerald-500 animate-spin" style={{ animationDuration: '8s' }} />
              <span className="text-white tracking-wider uppercase font-bold">Logistical Hub Core Grid</span>
            </div>

            <div className="absolute top-3 right-3 bg-stone-950/90 border border-stone-800 px-3 py-1.5 rounded-lg flex items-center space-x-1.5 text-[9px] font-mono text-stone-400">
              <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" />
              <span>Telemetry Sync v26.6</span>
            </div>

            {/* Service Hub Coordinates Interactive Plot Markers */}
            {HUBS.map((hub) => (
              <div
                key={hub.id}
                className="absolute -translate-x-1/2 -translate-y-1/2 group/pin"
                style={{ left: `${hub.xPct}%`, top: `${hub.yPct}%` }}
              >
                {/* Multi-layered Pulsing Radar Ring */}
                <div className="absolute -inset-4 rounded-full bg-emerald-500/10 animate-ping opacity-45 pointer-events-none" style={{ animationDuration: '3s' }} />
                <div className="absolute -inset-2 rounded-full bg-[#8D9977]/25 animate-pulse pointer-events-none" />

                {/* Pin Base Marker */}
                <div className="relative flex items-center justify-center cursor-help bg-stone-950 border-2 border-emerald-500 text-[#F9FAF7] rounded-xl p-1.5 shadow-lg group-hover/pin:scale-110 transition-all duration-300">
                  <MapPin className="h-4.5 w-4.5 text-emerald-400" />
                  
                  {/* Subtle hover mini badge details */}
                  <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 bg-stone-950 border border-stone-750 px-3 py-2 rounded-xl text-[11px] font-sans w-48 sm:w-56 pointer-events-none select-none opacity-0 group-hover/pin:opacity-100 transition-opacity duration-300 shadow-xl z-20">
                    <div className="flex items-center justify-between border-b border-stone-800 pb-1 mb-1.5">
                      <span className="font-bold text-white text-xs leading-none">{hub.name}</span>
                      <span className="font-mono text-[9px] text-[#8D9977] leading-none">{hub.status}</span>
                    </div>
                    <div className="space-y-1 text-stone-400 font-sans text-[10.5px]">
                      <p className="flex justify-between">
                        <span>Coordinates:</span>
                        <span className="font-mono text-[#D1D8C5]">{hub.lat}, {hub.lng}</span>
                      </p>
                      <p className="flex justify-between">
                        <span>Direct Fleet Units:</span>
                        <span className="font-mono text-emerald-400 font-bold">{hub.fleetsCount} Chipping Fleets</span>
                      </p>
                      <p className="flex justify-between">
                        <span>Response Target:</span>
                        <span className="font-mono text-white font-bold">&lt; {hub.responseHrs} hours guaranteed</span>
                      </p>
                    </div>
                    <div className="absolute top-full left-1/2 -translate-x-1/2 border-8 border-transparent border-t-stone-950" />
                  </div>
                </div>

                {/* Pin Permanent Text Badge for desktop layout visibility */}
                <div className="absolute top-6 left-1/2 -translate-x-1/2 whitespace-nowrap bg-stone-900/90 border border-stone-800 px-2 py-0.5 rounded-md shadow-md sm:block pointer-events-none">
                  <span className="block font-sans text-[9px] font-bold text-white tracking-tight leading-none text-center">
                    {hub.name.split(" ")[0]}
                  </span>
                  <span className="block text-[8px] font-mono text-[#8D9977] text-center mt-0.5 leading-none">
                    {hub.lat.split(".")[0]}°N, {hub.lng.split(".")[0]}°W
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Side: Legend, Regional Statistics Panel */}
        <div className="lg:col-span-4 text-left flex flex-col justify-between h-full space-y-6">
          <div className="space-y-4">
            <div className="inline-flex items-center space-x-1.5 px-3 py-1 bg-emerald-900/30 border border-emerald-800/40 rounded-full text-emerald-400 text-[10px] font-mono tracking-widest uppercase">
              <Grid className="h-3 w-3 animate-pulse text-[#8D9977]" />
              <span>National Operations Hubs</span>
            </div>
            
            <h4 className="font-serif text-[#F9FAF7] text-xl sm:text-2xl font-normal leading-tight">
              Grid-Synchronized Fleet Deployment
            </h4>
            
            <p className="font-sans text-stone-400 text-xs sm:text-sm leading-relaxed">
              Our national footprint is map-routed across major regional dispatch bases equipped with high-impact organic grinding machinery, tree cranes, and emergency response teams.
            </p>
          </div>

          {/* Service Statistics Ledger */}
          <div className="bg-stone-900/60 border border-stone-850 p-4.5 rounded-2xl space-y-3.5">
            <span className="font-mono text-[9px] text-[#8D9977] uppercase tracking-wider block">
              Deployment Capacity Summary
            </span>

            <div className="grid grid-cols-2 gap-3.5 pt-1">
              <div className="bg-stone-950 p-2.5 rounded-xl border border-stone-850">
                <span className="text-[10px] font-sans text-stone-500 block">Total Active Fleet Units</span>
                <span className="font-serif text-lg font-bold text-emerald-400 block mt-0.5">62 Heavy Trucks</span>
              </div>
              <div className="bg-stone-950 p-2.5 rounded-xl border border-stone-850">
                <span className="text-[10px] font-sans text-stone-500 block">Certified ISA Arborists</span>
                <span className="font-serif text-lg font-bold text-emerald-400 block mt-0.5">38 Specialists</span>
              </div>
            </div>

            <div className="border-t border-stone-850 pb-1 mt-1" />

            <div className="space-y-2.5 text-xs">
              <div className="flex items-center justify-between text-stone-300">
                <div className="flex items-center space-x-2">
                  <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full" />
                  <span className="font-serif">Emergency Team Response</span>
                </div>
                <span className="font-mono font-bold text-white">Under 2 Hours</span>
              </div>
              <div className="flex items-center justify-between text-stone-300">
                <div className="flex items-center space-x-2">
                  <div className="w-1.5 h-1.5 bg-[#8D9977] rounded-full" />
                  <span className="font-serif">Council Council Filings</span>
                </div>
                <span className="font-mono font-bold text-white">Fully Managed</span>
              </div>
              <div className="flex items-center justify-between text-stone-300">
                <div className="flex items-center space-x-2">
                  <div className="w-1.5 h-1.5 bg-sky-400 rounded-full" />
                  <span className="font-serif">Logistics Range Limit</span>
                </div>
                <span className="font-mono font-bold text-white">Zero Extra Mileage</span>
              </div>
            </div>
          </div>

          {/* Fast Booking CTA */}
          <div className="bg-gradient-to-r from-emerald-950/20 to-stone-950 border border-[#8D9977]/20 p-4.5 rounded-2xl flex items-center justify-between gap-3">
            <div className="flex items-center space-x-3">
              <div className="w-9 h-9 bg-[#1B3022] rounded-xl flex items-center justify-center shrink-0 border border-emerald-800">
                <Shield className="h-4.5 w-4.5 text-emerald-400" />
              </div>
              <div className="text-left">
                <span className="text-[11px] font-sans font-bold text-white block">Insured & ISA Custom Protocols</span>
                <span className="text-[10px] text-stone-400 leading-none">Every operation holds $5M general liability cover.</span>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
