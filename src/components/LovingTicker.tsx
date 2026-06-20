import React, { useState, useEffect } from "react";
import { Heart, Calendar, RefreshCw } from "lucide-react";

export function LovingTicker() {
  // Default is June 13, 2026 as chosen by Kenzu
  const [anniversaryDate, setAnniversaryDate] = useState(() => {
    const saved = localStorage.getItem("kenzu_kysra_anniversary");
    if (!saved || saved === "2025-02-14") {
      return "2026-06-13";
    }
    return saved;
  });

  const [timePassed, setTimePassed] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
    totalDays: 0
  });

  const [showTotalDays, setShowTotalDays] = useState(false);
  const [isEditingDate, setIsEditingDate] = useState(false);

  useEffect(() => {
    localStorage.setItem("kenzu_kysra_anniversary", anniversaryDate);
  }, [anniversaryDate]);

  useEffect(() => {
    const calculateTime = () => {
      const anniversary = new Date(anniversaryDate + "T00:00:00");
      const now = new Date();
      const difference = now.getTime() - anniversary.getTime();

      if (difference <= 0) {
        setTimePassed({ days: 0, hours: 0, minutes: 0, seconds: 0, totalDays: 0 });
        return;
      }

      // Calculations
      const secs = Math.floor(difference / 1000);
      const mins = Math.floor(secs / 60);
      const hrs = Math.floor(mins / 60);
      const dys = Math.floor(hrs / 24);

      setTimePassed({
        days: dys,
        hours: hrs % 24,
        minutes: mins % 60,
        seconds: secs % 60,
        totalDays: dys
      });
    };

    calculateTime();
    const interval = setInterval(calculateTime, 1000);
    return () => clearInterval(interval);
  }, [anniversaryDate]);

  return (
    <div id="loving-ticker" className="glossy-panel p-6 rounded-2xl border border-red-500/20 relative overflow-hidden flex flex-col justify-between">
      {/* Decorative shining overlay */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-red-500/40 to-transparent"></div>
      
      <div className="flex justify-between items-center mb-5 z-10">
        <div className="flex items-center gap-2">
          <Heart className="w-5 h-5 text-rose-500 fill-rose-500 animate-pulse" />
          <h3 className="font-serif text-lg font-bold text-neutral-100 tracking-tight">Our Love Ticker</h3>
        </div>
        
        <button
          id="toggle-ticker-view"
          onClick={() => setShowTotalDays(!showTotalDays)}
          className="text-xs text-rose-400 bg-red-950/40 border border-red-500/25 px-2.5 py-1 rounded-full flex items-center gap-1 hover:bg-red-900/40 transition-colors"
        >
          <RefreshCw className="w-3 h-3" />
          {showTotalDays ? "Show Countdown" : "Show Cumulative"}
        </button>
      </div>

      {/* Floating Sparkles decorative element */}
      <div className="text-center mb-4">
        <span className="text-[11px] uppercase tracking-widest text-neutral-400 font-semibold">
          Time Spent Loving You
        </span>
      </div>

      {/* Ticker Grid Cards with premium glossy count */}
      {!showTotalDays ? (
        <div id="countdown-grid" className="grid grid-cols-4 gap-2 mb-6">
          <div className="bg-neutral-950/50 rounded-xl p-3 border border-red-500/10 text-center relative overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-b from-red-500/5 to-transparent pointer-events-none" />
            <span className="block font-serif text-2xl md:text-3xl font-extrabold text-rose-300 text-glow">
              {timePassed.days}
            </span>
            <span className="block text-[10px] text-neutral-400 uppercase tracking-widest mt-1">Days</span>
          </div>

          <div className="bg-neutral-950/50 rounded-xl p-3 border border-red-500/10 text-center relative overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-b from-red-500/5 to-transparent pointer-events-none" />
            <span className="block font-serif text-2xl md:text-3xl font-extrabold text-neutral-100 text-glow">
              {String(timePassed.hours).padStart(2, "0")}
            </span>
            <span className="block text-[10px] text-neutral-400 uppercase tracking-widest mt-1">Hours</span>
          </div>

          <div className="bg-neutral-950/50 rounded-xl p-3 border border-red-500/10 text-center relative overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-b from-red-500/5 to-transparent pointer-events-none" />
            <span className="block font-serif text-2xl md:text-3xl font-extrabold text-neutral-100 text-glow">
              {String(timePassed.minutes).padStart(2, "0")}
            </span>
            <span className="block text-[10px] text-neutral-400 uppercase tracking-widest mt-1">Mins</span>
          </div>

          <div className="bg-neutral-950/50 rounded-xl p-3 border border-red-500/10 text-center relative overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-b from-red-500/5 to-transparent pointer-events-none" />
            <span className="block font-serif text-2xl md:text-3xl font-extrabold text-red-400 text-glow animate-pulse">
              {String(timePassed.seconds).padStart(2, "0")}
            </span>
            <span className="block text-[10px] text-neutral-400 uppercase tracking-widest mt-1">Secs</span>
          </div>
        </div>
      ) : (
        <div id="cumulative-counter" className="bg-neutral-950/60 rounded-xl p-5 border border-red-500/10 text-center mb-6 relative overflow-hidden">
          <span className="block text-[10px] text-red-400 uppercase tracking-widest mb-1 font-semibold">Total Days of Infinite Love</span>
          <span className="block font-serif text-4xl md:text-5xl font-black text-rose-300 text-glow my-2">
            {timePassed.totalDays} <span className="text-xl font-normal text-rose-400/80">Days</span>
          </span>
          <p className="text-[11px] text-neutral-400">Every single day is a wonderful adventure with you!</p>
        </div>
      )}

      {/* Date settings toggle */}
      <div className="mt-auto border-t border-red-500/10 pt-4 text-center">
        {!isEditingDate ? (
          <p className="text-xs text-neutral-400 flex items-center justify-center gap-1.5">
            <Calendar className="w-3.5 h-3.5 text-neutral-400" />
            <span>Since: <span className="text-rose-300 font-medium">{new Date(anniversaryDate).toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' })}</span></span>
            <button
              id="edit-anniversary-button"
              onClick={() => setIsEditingDate(true)}
              className="text-[10px] text-rose-400 hover:underline ml-1"
            >
              (Edit)
            </button>
          </p>
        ) : (
          <div className="flex items-center justify-center gap-2">
            <input
              id="anniversary-date-input"
              type="date"
              value={anniversaryDate}
              onChange={(e) => setAnniversaryDate(e.target.value)}
              className="bg-neutral-900 border border-red-500/30 text-white rounded-lg text-xs px-2 py-1 focus:outline-none focus:border-red-500"
            />
            <button
              id="confirm-anniversary-button"
              onClick={() => setIsEditingDate(false)}
              className="bg-red-900/60 text-white text-xs px-2.5 py-1 rounded-lg hover:bg-red-800 transition-colors"
            >
              Done
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
