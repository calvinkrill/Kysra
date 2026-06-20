import React, { useState, useEffect } from "react";
import { SplashUnlock } from "./components/SplashUnlock";
import { LovingTicker } from "./components/LovingTicker";
import { AmbientSoundtrack } from "./components/AmbientSoundtrack";
import { LoveLetters } from "./components/LoveLetters";
import { ReasonsDeck } from "./components/ReasonsDeck";
import { HeartConfetti, triggerHeartBurst } from "./components/HeartConfetti";
import { KenzusSpecialLetter } from "./components/KenzusSpecialLetter";
import { SharedThoughts } from "./components/SharedThoughts";
import { DailyLoveNote } from "./components/DailyLoveNote";
import { SurpriseMessage } from "./components/SurpriseMessage";
import { DistanceTracker } from "./components/DistanceTracker";
import { CozyCallRoom } from "./components/CozyCallRoom";
import { Heart, Sparkles, Info, Star, Bookmark, Moon, Sun } from "lucide-react";

export default function App() {
  const [isUnlocked, setIsUnlocked] = useState(() => {
    return sessionStorage.getItem("kenzu_kysra_unlocked") === "true";
  });

  // Track if it is late night local time (> 10 PM or < 5 AM)
  const [isLateNight, setIsLateNight] = useState(() => {
    const hours = new Date().getHours();
    return hours >= 22 || hours < 5;
  });

  const [role, setRole] = useState<"kenzu" | "kysra">(() => {
    return (localStorage.getItem("kenzu_kysra_role") as "kenzu" | "kysra") || "kysra";
  });

  const [isShaking, setIsShaking] = useState(false);
  const [isFlashing, setIsFlashing] = useState(false);
  const [incomingMissYou, setIncomingMissYou] = useState<{ sender: string; time: number } | null>(null);

  // Synchronize role across tabs/re-renders
  useEffect(() => {
    const checkRole = () => {
      const savedRole = (localStorage.getItem("kenzu_kysra_role") as "kenzu" | "kysra") || "kysra";
      setRole(savedRole);
    };
    window.addEventListener("storage", checkRole);
    return () => window.removeEventListener("storage", checkRole);
  }, []);

  // Sweet soft chime sound helper
  const playMissYouTone = () => {
    try {
      const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
      const ctx = new AudioContextClass();
      if (ctx.state === "suspended") {
        ctx.resume();
      }
      
      const playFreq = (freq: number, start: number, duration: number) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.frequency.setValueAtTime(freq, start);
        gain.gain.setValueAtTime(0.06, start);
        gain.gain.exponentialRampToValueAtTime(0.001, start + duration);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(start);
        osc.stop(start + duration);
      };

      const now = ctx.currentTime;
      playFreq(523.25, now, 0.45);      // C5
      playFreq(659.25, now + 0.12, 0.45); // E5
      playFreq(783.99, now + 0.24, 0.6); // G5
    } catch (e) {}
  };

  // Monitor for "Miss You" signals
  useEffect(() => {
    const handleStorage = (e: StorageEvent) => {
      if (e.key === "kenzu_kysra_miss_you_trigger" && e.newValue) {
        try {
          const data = JSON.parse(e.newValue);
          // Only show/sound if the trigger event has a new time and is from the other person
          if (data.time && data.sender !== role) {
            setIsShaking(true);
            setIsFlashing(true);
            setIncomingMissYou(data);
            playMissYouTone();
            
            // Multiple rapid bursts on receiving end for lovely impact
            triggerHeartBurst();
            setTimeout(() => triggerHeartBurst(), 200);
            setTimeout(() => triggerHeartBurst(), 400);
          }
        } catch (err) {}
      }
    };
    window.addEventListener("storage", handleStorage);
    return () => window.removeEventListener("storage", handleStorage);
  }, [role]);

  // Clean animation timers
  useEffect(() => {
    if (isShaking) {
      const t = setTimeout(() => setIsShaking(false), 600);
      return () => clearTimeout(t);
    }
  }, [isShaking]);

  useEffect(() => {
    if (isFlashing) {
      const t = setTimeout(() => {
        setIsFlashing(false);
      }, 1500);
      return () => clearTimeout(t);
    }
  }, [isFlashing]);

  // Handle manual "Miss You" trigger click
  const sendMissYouSignal = (e: React.MouseEvent) => {
    const payload = { sender: role, time: Date.now() };
    localStorage.setItem("kenzu_kysra_miss_you_trigger", JSON.stringify(payload));
    
    // Also run on current device for immediate tactile satisfaction
    setIsShaking(true);
    setIsFlashing(true);
    playMissYouTone();
    triggerHeartBurst(e.clientX, e.clientY);
  };


  const handleUnlock = () => {
    setIsUnlocked(true);
    sessionStorage.setItem("kenzu_kysra_unlocked", "true");
  };

  const handleLock = () => {
    setIsUnlocked(false);
    sessionStorage.removeItem("kenzu_kysra_unlocked");
  };

  // Auto-scroll helper for easy navigation
  const scrollToWidget = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  if (!isUnlocked) {
    return <SplashUnlock onUnlock={handleUnlock} />;
  }

  const sweetSimpleReminders = [
    { title: "You are my favorite thought 💭", desc: "No matter what I am doing during the day, my mind always goes back to you. You are my happy place." },
    { title: "We are under the same sky 🌌", desc: "Whenever you feel lonely or miss me, look up at the stars. We look at the same sky, and I love you so much." },
    { title: "I am always a call away 📱", desc: "If you have a bad day or feel tired, call me. I will listen to your voice and hold your hand through the screen." },
    { title: "My future is with you 🏡", desc: "Our long distance is temporary, but my love for you is forever. I cannot wait to build our cozy home together." }
  ];

  const themeBgColor = isLateNight ? "bg-[#050814]" : "bg-[#0c0505]";
  const themeGlowStyles = isLateNight 
    ? "bg-[radial-gradient(circle_at_top_right,rgba(30,58,138,0.25),transparent_50%),radial-gradient(circle_at_bottom_left,rgba(67,56,202,0.15),transparent_60%)]"
    : "bg-[radial-gradient(circle_at_top_right,rgba(153,27,27,0.2),transparent_50%),radial-gradient(circle_at_bottom_left,rgba(88,28,135,0.1),transparent_60%)]";

  return (
    <div className={`min-h-screen text-neutral-100 font-sans antialiased relative selection:bg-indigo-950 selection:text-indigo-200 ${themeBgColor} transition-colors duration-1000 overflow-x-hidden ${isShaking ? "animate-shake" : ""}`}>
      
      {/* Visual Screen Flash overlay */}
      {isFlashing && (
        <div 
          className={`fixed inset-0 z-[100] pointer-events-none transition-all duration-1000 ${
            isLateNight ? "animate-flash-indigo" : "animate-flash-red"
          }`} 
        />
      )}

      {/* Floating Sparkly "Miss You" Alert Banner */}
      {incomingMissYou && (
        <div className="fixed top-8 left-1/2 -translate-x-1/2 z-[110] w-[90%] max-w-sm bg-neutral-950/95 border-2 border-red-500/40 rounded-2xl p-4 shadow-[0_0_40px_rgba(239,68,68,0.35)] flex items-center justify-between gap-3 animate-bounce">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-full bg-red-950/80 border border-red-500/30 flex items-center justify-center animate-pulse">
              <Heart className="w-5 h-5 text-red-500 fill-red-500" />
            </div>
            <div>
              <p className="text-[10px] uppercase font-bold tracking-widest text-[#ef4444]">Sweet Alert</p>
              <h4 className="text-xs font-bold text-neutral-100">
                {incomingMissYou.sender === "kenzu" ? "Kenzu misses you so much! 🥺" : "Baby Kysra misses you so much! 🌸"}
              </h4>
              <p className="text-[9px] text-zinc-500 font-mono">Sent just now</p>
            </div>
          </div>
          <button
            onClick={(e) => {
              sendMissYouSignal(e);
              setIncomingMissYou(null);
            }}
            className="px-2.5 py-1.5 rounded-xl bg-gradient-to-r from-red-600 to-rose-500 text-white text-[10px] font-bold shadow-md hover:scale-105 transition-transform"
          >
            Miss Back 💖
          </button>
        </div>
      )}

      {/* Global Heart Confetti particles anchor */}
      <HeartConfetti />

      {/* 5-minute timer based Surprise Popup */}
      <SurpriseMessage />

      {/* Immersive background - dark velvet gradient red glossy tone or midnight blue based on time */}
      <div className={`fixed inset-0 z-0 ${themeGlowStyles} transition-colors duration-1000 pointer-events-none`} />

      {/* FLOATING SPARKLES (Micro ambient lights) */}
      <div className="absolute top-1/4 left-1/12 animate-pulse text-red-500/10 select-none text-2xl direct-none pointer-events-none">❤️</div>
      <div className="absolute top-2/3 right-1/10 animate-pulse text-red-500/5 select-none text-3xl direct-none pointer-events-none">❤️</div>

      {/* ==================== WEB DESKTOP LAYOUT ==================== */}
      <div className="hidden md:block relative z-10 max-w-7xl mx-auto px-6 py-8">
        
        {/* Header Navigation with glossy borders */}
        <header className="glossy-panel rounded-2xl p-4 mb-8 flex justify-between items-center border border-red-500/15">
          <div className="flex items-center gap-3">
            {/* Glossy Red Logo */}
            <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-red-600 to-rose-400 p-[1.5px] shadow-[0_0_15px_rgba(239,68,68,0.25)]">
              <div className="w-full h-full rounded-xl bg-neutral-950 flex items-center justify-center">
                <span className="font-serif font-black text-rose-400 text-glow tracking-tighter text-base">K&K</span>
              </div>
            </div>
            <div>
              <h1 className="font-serif font-extrabold text-2xl text-transparent bg-clip-text bg-gradient-to-r from-white via-rose-100 to-red-300">
                Kenzu & Kysra
              </h1>
              <p className="text-[10px] uppercase tracking-widest text-red-400 font-medium">Inside our private love garden</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            {/* Miss You Interactive Chime */}
            <button
              onClick={sendMissYouSignal}
              className="text-xs flex items-center gap-1.5 px-3 py-2 rounded-xl bg-gradient-to-r from-red-600 to-rose-500 text-white font-semibold shadow-[0_0_15px_rgba(239,68,68,0.2)] hover:scale-105 active:scale-95 transition-all cursor-pointer"
              title="Send a physically responsive 'Miss You' screen shake to partner!"
            >
              <Heart className="w-3.5 h-3.5 fill-white animate-pulse" />
              <span>Miss You, Baby! 🥺</span>
            </button>

            {/* Late Night Cozy Theme Toggle */}
            <button
              onClick={() => setIsLateNight(prev => !prev)}
              className="text-xs flex items-center gap-1.5 px-3 py-2 rounded-xl bg-neutral-900 border border-neutral-800 hover:border-red-500/20 text-neutral-300 transition-all cursor-pointer"
              title="Manual theme change (Simulate late night calls)"
            >
              {isLateNight ? (
                <>
                  <Moon className="w-3.5 h-3.5 text-indigo-400 fill-indigo-400/20" />
                  <span className="font-semibold text-indigo-300 font-mono">Late Night Blue</span>
                </>
              ) : (
                <>
                  <Sun className="w-3.5 h-3.5 text-rose-400 animate-spin-slow" />
                  <span className="font-semibold text-rose-300 font-mono">Cozy Red</span>
                </>
              )}
            </button>

            <div className="bg-red-950/40 border border-red-500/10 px-4 py-2 rounded-xl text-xs flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-red-400 animate-ping"></span>
              <span className="text-neutral-300">Handcrafted by <strong className="text-rose-300">Kenzu</strong> for my baby</span>
            </div>

            <button
              onClick={handleLock}
              className="text-xs text-neutral-400 hover:text-red-400 bg-neutral-900 border border-neutral-800 hover:border-red-500/20 px-3 py-2 rounded-xl transition-all cursor-pointer"
            >
              Lock Vault 🔐
            </button>
          </div>
        </header>

        {/* Bento Grid Body */}
        <main className="grid grid-cols-12 gap-6 items-start">
          
          {/* LEFT SIDEBAR: Dynamic Stats & Music Player (col-span-4) */}
          <section className="col-span-4 space-y-6">
            {/* Hero Card Accent */}
            <div className="glossy-panel p-6 rounded-2xl border border-red-500/25 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-red-600/10 to-transparent rounded-full blur-xl"></div>
              <Heart className="w-8 h-8 text-rose-500 mb-3 fill-rose-500/20" />
              <h2 className="font-serif text-xl font-bold text-neutral-100 mb-2">Welcome Back, My Baby</h2>
              <p className="text-xs text-neutral-400 leading-relaxed font-normal">
                Even though we are far apart in a Long Distance Relationship (LDR), our hearts are super close. I built this special cabinet so you can always read sweet reminders, listen to warm music, and feel loved.
              </p>
            </div>

            {/* Daily Love Note of 24h reset */}
            <DailyLoveNote />

            {/* Kenzu's Quick Sweet Reminders Box */}
            <div className="glossy-panel p-5 rounded-2xl border border-red-500/10 space-y-4">
              <div className="flex items-center gap-2 pb-2 border-b border-red-500/10">
                <Bookmark className="w-4 h-4 text-rose-400" />
                <h3 className="text-xs uppercase tracking-wider font-bold text-neutral-200">Sweet Reminders For Kysra</h3>
              </div>
              <div className="space-y-3">
                {sweetSimpleReminders.map((reminder, idx) => (
                  <div key={idx} className="bg-neutral-950/30 p-3 rounded-xl border border-neutral-900">
                    <h4 className="text-xs font-bold text-rose-300 flex items-center gap-1">
                      {reminder.title}
                    </h4>
                    <p className="text-[11px] text-neutral-400 mt-1 leading-normal font-normal">
                      {reminder.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Our Relationship Live Ticker widget */}
            <LovingTicker />

            {/* Procedural Web Synth Cassette Player widget */}
            <AmbientSoundtrack />
          </section>

          {/* RIGHT VIEW column: Core Content (col-span-8) */}
          <section className="col-span-8 space-y-6 pb-12">
            
            {/* Kenzu's Beautiful Dedicated Special Message */}
            <KenzusSpecialLetter />

            {/* Real-time Call Cabin and Distance Connection Map */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <CozyCallRoom />
              <DistanceTracker />
            </div>

            {/* Two-Column split for Reasons Carousel and Daily Logs Interaction Panel */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <ReasonsDeck />
              <SharedThoughts />
            </div>

            {/* Love Letters Accordion Grid */}
            <LoveLetters />
            
            {/* Gentle aesthetic signoff credits */}
            <footer className="text-center pt-8 text-[11px] text-zinc-500 tracking-wider">
              <p>Forever Yours • Created with premium love by Kenzu</p>
              <p className="mt-1">"No distance can change how much I love you, baby."</p>
            </footer>
          </section>

        </main>
      </div>

      {/* ==================== WEB MOBILE LAYOUT ==================== */}
      <div className="block md:hidden relative z-10 pb-24">
        
        {/* Compact Mobile Header */}
        <header className="sticky top-0 bg-[#0c0505]/95 backdrop-blur-md border-b border-red-500/10 px-4 py-3 flex justify-between items-center z-40">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-red-600 to-rose-400 p-[1px]">
              <div className="w-full h-full rounded-lg bg-neutral-950 flex items-center justify-center font-serif text-xs font-black text-rose-400">
                KK
              </div>
            </div>
            <span className="font-serif font-bold text-base text-neutral-200">Kenzu & Kysra</span>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-[10px] text-zinc-400 bg-red-950/20 border border-red-500/10 px-2 py-1 rounded-full">
              By Kenzu
            </span>
            <button
              onClick={handleLock}
              className="text-[11px] text-zinc-400 hover:text-red-400 bg-neutral-950 p-1 px-2 rounded-lg border border-neutral-900"
            >
              Lock
            </button>
          </div>
        </header>

        {/* Scrolling Mobile Deck components stack with clean spacing */}
        <div className="px-4 py-5 space-y-6">
          
          {/* Welcome Banner */}
          <div className="glossy-panel p-5 rounded-2xl border border-red-500/20 text-center relative overflow-hidden">
            <Star className="w-6 h-6 text-yellow-400 mx-auto mb-2 animate-pulse" />
            <h2 className="font-serif font-bold text-sm text-[#ef4444] tracking-widest uppercase">My Baby Kysra's LDR Lounge</h2>
            <p className="text-xs text-neutral-300 leading-relaxed mt-2 max-w-[280px] mx-auto font-normal">
              No matter the distance, I am always here for you, baby. Scroll down or tap the quick links below to explore our private world.
            </p>

            {/* Mobile Miss You Click Button */}
            <div className="mt-3">
              <button
                onClick={sendMissYouSignal}
                className="w-full py-2.5 px-4 bg-gradient-to-r from-red-600 to-rose-500 hover:from-rose-500 hover:to-red-600 text-white font-semibold text-xs rounded-xl shadow-md border border-red-500/15 active:scale-95 transition-transform flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Heart className="w-4 h-4 fill-white animate-pulse" />
                <span>
                  {role === "kenzu" ? "Tell Kysra I Miss Her! 🌸" : "Tell Kenzu I Miss Him! 🥺"}
                </span>
              </button>
            </div>

            {/* Quick Link Navigation shortcuts for mobile thumbs */}
            <div className="mt-4 pt-4 border-t border-red-500/5 grid grid-cols-5 gap-1">
              <button
                onClick={() => scrollToWidget("kenzu-special-letter-module")}
                className="text-[9px] py-1 bg-red-950/30 border border-red-500/10 rounded-lg text-rose-300"
              >
                Our Message
              </button>
              <button
                onClick={() => scrollToWidget("cozy-call-room")}
                className="text-[9px] py-1 bg-rose-950/40 border border-rose-500/20 rounded-lg text-rose-300 font-bold"
              >
                📞 Call
              </button>
              <button
                onClick={() => scrollToWidget("shared-thoughts-module")}
                className="text-[9px] py-1 bg-red-950/30 border border-red-500/10 rounded-lg text-rose-300"
              >
                Logs
              </button>
              <button
                onClick={() => scrollToWidget("love-letters-module")}
                className="text-[9px] py-1 bg-red-950/30 border border-red-500/10 rounded-lg text-rose-300"
              >
                Letters
              </button>
              <button
                onClick={() => scrollToWidget("loving-ticker")}
                className="text-[9px] py-1 bg-red-950/30 border border-red-500/10 rounded-lg text-rose-300"
              >
                Ticker
              </button>
            </div>
          </div>

          {/* Daily 24h note */}
          <DailyLoveNote />

          {/* Kenzu's Beautiful Dedicated Special Message */}
          <KenzusSpecialLetter />

          {/* Real-time Call Cabin and Distance Connection Map */}
          <CozyCallRoom />
          <DistanceTracker />

          {/* Daily interactive logs wall */}
          <SharedThoughts />

          {/* Mobile Quick Sweet Reminders */}
          <div className="glossy-panel p-4 rounded-xl border border-red-500/10 space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-rose-400 flex items-center gap-1.5">
              <Bookmark className="w-3.5 h-3.5" />
              Kenzu's Simple Reminders
            </h3>
            <div className="grid grid-cols-1 gap-2.5">
              {sweetSimpleReminders.slice(0, 3).map((reminder, idx) => (
                <div key={idx} className="bg-neutral-950/20 p-3 rounded-lg border border-neutral-900">
                  <h4 className="text-xs font-bold text-rose-300">{reminder.title}</h4>
                  <p className="text-[11px] text-neutral-400 mt-1 leading-normal font-normal">
                    {reminder.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Relationship clock */}
          <LovingTicker />

          {/* Procedural soundplayer (with a neat cassette UI) */}
          <AmbientSoundtrack />

          {/* Letters category selector */}
          <LoveLetters />

          {/* Interactive Reasons Decks list carousel */}
          <ReasonsDeck />

        </div>

        {/* Simple Mobile Footer stamp */}
        <footer className="text-center pt-6 pb-[4.5rem] mt-4 border-t border-red-500/5 text-[11px] text-zinc-500 block">
          <p>Handcraft with all my soul 💖</p>
          <p className="text-[10px] mt-1 text-rose-400/70 font-semibold">Created with endless care by Kenzu for his baby</p>
        </footer>
      </div>

    </div>
  );
}
