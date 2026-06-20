import React, { useState, useEffect } from "react";
import { MapPin, ShieldAlert, Heart, Navigation, Plane, Compass } from "lucide-react";

export function DistanceTracker() {
  // Let them configure coordinates/names if they want, but supply elegant default LDR points:
  // e.g., Kenzu in Seattle, WA (US) and Kysra in Manila, Philippines (PH)
  const [cities, setCities] = useState(() => {
    const saved = localStorage.getItem("kenzu_kysra_ldr_cities");
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {}
    }
    return {
      kenzuCity: "Cabadbaran, Agusan del Norte 🇵🇭",
      kysraCity: "Toril, Davao City 🇵🇭",
      distanceKm: 298
    };
  });

  const [planeOffset, setPlaneOffset] = useState(0);

  // Animate the heart / plane along the line loop
  useEffect(() => {
    const interval = setInterval(() => {
      setPlaneOffset((prev) => (prev >= 100 ? 0 : prev + 0.5));
    }, 45);
    return () => clearInterval(interval);
  }, []);

  return (
    <div id="ldr-distance-tracker" className="glossy-panel p-5 rounded-2xl border border-red-500/15 relative overflow-hidden bg-neutral-950/20">
      
      {/* Background neon dots overlay */}
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#ef4444_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none" />

      {/* Header */}
      <div className="flex items-center justify-between pb-3 mb-4 border-b border-red-500/10">
        <div className="flex items-center gap-2">
          <Compass className="w-5 h-5 text-rose-400 rotate-12" />
          <div>
            <h3 className="text-xs uppercase tracking-wider font-bold text-neutral-200">LDR Connection Map</h3>
            <p className="text-[9px] text-zinc-500 font-mono">Pulsing Live Trajectory</p>
          </div>
        </div>
        <div className="bg-red-950/50 border border-red-500/20 px-2 py-0.5 rounded text-[9px] text-rose-300 font-mono">
          Online & Linked
        </div>
      </div>

      {/* Visual Canvas Representation of Map */}
      <div className="relative h-44 w-full bg-neutral-950 rounded-xl border border-red-500/5 flex flex-col justify-between p-3 overflow-hidden">
        
        {/* Abstract World Grid lines */}
        <div className="absolute inset-0 opacity-5 pointer-events-none">
          <svg width="100%" height="100%">
            <defs>
              <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
                <path d="M 20 0 L 0 0 0 20" fill="none" stroke="white" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
          </svg>
        </div>

        {/* Pulsing signal waves from both locations */}
        <div className="absolute top-[30%] left-[15%] -translate-x-1/2 -translate-y-1/2">
          <div className="w-4 h-4 bg-red-500/20 rounded-full animate-ping absolute" />
          <div className="w-8 h-8 bg-red-500/5 rounded-full animate-ping absolute delay-300" />
        </div>

        <div className="absolute bottom-[25%] right-[15%] translate-x-1/2 translate-y-1/2">
          <div className="w-4 h-4 bg-rose-500/20 rounded-full animate-ping absolute" />
          <div className="w-8 h-8 bg-rose-500/5 rounded-full animate-ping absolute delay-500" />
        </div>

        {/* Map SVG Trajectory */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none" xmlns="http://www.w3.org/2000/svg">
          {/* Geodetic Arch Flight path curve */}
          <path
            id="flight-path"
            d="M 50 50 Q 150 -10, 270 120"
            fill="none"
            stroke="url(#pathGradient)"
            strokeWidth="2.5"
            strokeLinecap="round"
            className="stroke-red-500/30"
            style={{
              strokeDasharray: "4 4",
              animation: "dash 30s linear infinite"
            }}
          />

          <defs>
            <linearGradient id="pathGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#ef4444" stopOpacity="0.8" />
              <stop offset="50%" stopColor="#f43f5e" stopOpacity="1" />
              <stop offset="100%" stopColor="#ec4899" stopOpacity="0.8" />
            </linearGradient>
          </defs>

          {/* Running light on path */}
          <circle r="4" fill="#f43f5e" className="shadow-lg animate-pulse" style={{ fillOpacity: 0.9 }}>
            <animateMotion dur="5s" repeatCount="indefinite" path="M 50 50 Q 150 -10, 270 120" />
          </circle>

          {/* Sweet flying heart along the path */}
          <g style={{ transformBox: "fill-box", transformOrigin: "center" }}>
            <animateMotion dur="8s" repeatCount="indefinite" path="M 50 50 Q 150 -10, 270 120" />
            <text x="-4" y="4" fontSize="11" className="select-none pointer-events-none">❤️</text>
          </g>
        </svg>

        {/* Points Display Overlays */}
        {/* Point A: Kenzu */}
        <div className="absolute top-[20%] left-[8%] flex flex-col items-center">
          <div className="flex items-center gap-1 bg-red-950/80 border border-red-500/30 px-2 py-0.5 rounded-md text-[9px] font-bold text-red-200">
            <MapPin className="w-2.5 h-2.5 text-red-400" />
            <span>Kenzu</span>
          </div>
          <span className="text-[8px] text-zinc-500 font-mono mt-0.5">{cities.kenzuCity}</span>
        </div>

        {/* Point B: Kysra */}
        <div className="absolute bottom-[10%] right-[8%] flex flex-col items-center">
          <div className="flex items-center gap-1 bg-rose-950/80 border border-rose-500/30 px-2 py-0.5 rounded-md text-[9px] font-bold text-rose-200">
            <MapPin className="w-2.5 h-2.5 text-rose-400" />
            <span>Kysra 🌸</span>
          </div>
          <span className="text-[8px] text-zinc-500 font-mono mt-0.5">{cities.kysraCity}</span>
        </div>

        {/* Center LDR Badge */}
        <div className="absolute top-[40%] right-[32%] bg-neutral-900/90 border border-red-500/20 px-2.5 py-1 rounded-full flex items-center gap-1.5 shadow-2xl backdrop-blur-sm">
          <Heart className="w-3 h-3 text-red-500 fill-red-500 animate-pulse" />
          <span className="text-[9px] font-serif font-black tracking-wider text-rose-300 uppercase">
            Connected
          </span>
        </div>
      </div>

      {/* Distance Statistics Box */}
      <div className="mt-3.5 grid grid-cols-2 gap-2 text-center">
        <div className="bg-neutral-950/40 p-2 rounded-xl border border-neutral-900">
          <span className="text-[8px] text-zinc-500 uppercase tracking-widest font-mono">Physical Separation</span>
          <p className="text-sm font-bold text-neutral-200 mt-1">
            {cities.distanceKm.toLocaleString()} KM
          </p>
        </div>
        <div className="bg-neutral-950/40 p-2 rounded-xl border border-neutral-900 flex flex-col justify-center items-center">
          <span className="text-[8px] text-zinc-500 uppercase tracking-widest font-mono">Heart Separation</span>
          <p className="text-xs font-bold text-rose-300 mt-0.5 flex items-center gap-1 uppercase">
            <span>0.00 KM</span>
            <span className="text-glow">💫</span>
          </p>
        </div>
      </div>

      {/* Interactive configuration to let them change cities */}
      <div className="mt-3 text-[10px] text-zinc-500 text-center leading-normal">
        "Distance is just a test to see how far love can travel." ❤️
      </div>

    </div>
  );
}
