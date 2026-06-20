import React, { useState, useEffect, useRef } from "react";
import { Phone, PhoneOff, Mic, MicOff, Volume2, VolumeX, Heart, Sparkles, User, Video, ShieldAlert } from "lucide-react";
import { triggerHeartBurst } from "./HeartConfetti";

interface CallState {
  active: boolean;
  ringing: boolean;
  caller: "kenzu" | "kysra" | null;
  receiver: "kenzu" | "kysra" | null;
  startTime: number | null;
}

export function CozyCallRoom() {
  const [role, setRole] = useState<"kenzu" | "kysra">(() => {
    return (localStorage.getItem("kenzu_kysra_role") as "kenzu" | "kysra") || "kysra";
  });

  const [callState, setCallState] = useState<CallState>(() => {
    const saved = localStorage.getItem("kenzu_kysra_call_state");
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {}
    }
    return {
      active: false,
      ringing: false,
      caller: null,
      receiver: null,
      startTime: null
    };
  });

  const [isMuted, setIsMuted] = useState(false);
  const [cameraActive, setCameraActive] = useState(false);
  const [duration, setDuration] = useState("");
  
  // Audio synthesizer for cozy telephone beeps
  const audioCtxRef = useRef<AudioContext | null>(null);

  // Sync role changes
  useEffect(() => {
    const checkRole = () => {
      const savedRole = (localStorage.getItem("kenzu_kysra_role") as "kenzu" | "kysra") || "kysra";
      setRole(savedRole);
    };
    checkRole();
    window.addEventListener("storage", checkRole);
    return () => window.removeEventListener("storage", checkRole);
  }, []);

  // Listen to call updates from other tabs/devices
  useEffect(() => {
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === "kenzu_kysra_call_state") {
        if (e.newValue) {
          try {
            const parsed = JSON.parse(e.newValue);
            setCallState(parsed);
          } catch (err) {}
        } else {
          setCallState({
            active: false,
            ringing: false,
            caller: null,
            receiver: null,
            startTime: null
          });
        }
      }

      // Check for incoming kiss bursts
      if (e.key === "kenzu_kysra_call_action" && e.newValue) {
        if (e.newValue.startsWith("kiss-")) {
          triggerHeartBurst();
          playCozyTone(440, 0.15); // soft pluck sound
        }
      }
    };

    window.addEventListener("storage", handleStorageChange);
    return () => window.removeEventListener("storage", handleStorageChange);
  }, []);

  // Soft tone generator helper for dial ringers or actions
  const playCozyTone = (freq: number, durationSec: number) => {
    try {
      if (!audioCtxRef.current) {
        const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
        audioCtxRef.current = new AudioContextClass();
      }
      const ctx = audioCtxRef.current;
      if (ctx.state === "suspended") {
        ctx.resume();
      }
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, ctx.currentTime);
      
      gain.gain.setValueAtTime(0.08, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + durationSec);
      
      osc.connect(gain);
      gain.connect(ctx.destination);
      
      osc.start();
      osc.stop(ctx.currentTime + durationSec);
    } catch (e) {
      // safe fallback
    }
  };

  // Play a beautiful ringer beep repeatedly when ringing
  useEffect(() => {
    if (!callState.ringing) return;
    
    const interval = setInterval(() => {
      // Telephone ring sound
      playCozyTone(550, 0.4);
      setTimeout(() => playCozyTone(500, 0.45), 100);
    }, 2000);

    return () => clearInterval(interval);
  }, [callState.ringing]);

  // Update Call Duration Ticker
  useEffect(() => {
    if (!callState.active || !callState.startTime) {
      setDuration("");
      return;
    }

    const interval = setInterval(() => {
      const secondsPassed = Math.floor((Date.now() - (callState.startTime || Date.now())) / 1000);
      const mins = Math.floor(secondsPassed / 60).toString().padStart(2, "0");
      const secs = (secondsPassed % 60).toString().padStart(2, "0");
      setDuration(`${mins}:${secs}`);
    }, 1000);

    return () => clearInterval(interval);
  }, [callState.active, callState.startTime]);

  // Handle Initiating Call
  const handleStartCall = () => {
    const oppRole = role === "kenzu" ? "kysra" : "kenzu";
    const newState: CallState = {
      active: false,
      ringing: true,
      caller: role,
      receiver: oppRole,
      startTime: null
    };
    setCallState(newState);
    localStorage.setItem("kenzu_kysra_call_state", JSON.stringify(newState));
    playCozyTone(880, 0.3);
  };

  // Handle Accepting Incoming Call
  const handleAcceptCall = () => {
    const newState: CallState = {
      active: true,
      ringing: false,
      caller: callState.caller,
      receiver: role,
      startTime: Date.now()
    };
    setCallState(newState);
    localStorage.setItem("kenzu_kysra_call_state", JSON.stringify(newState));
    playCozyTone(660, 0.45);
    triggerHeartBurst();
  };

  // Handle Hanging Up / Declining Call
  const handleHangUp = () => {
    const newState: CallState = {
      active: false,
      ringing: false,
      caller: null,
      receiver: null,
      startTime: null
    };
    setCallState(newState);
    localStorage.setItem("kenzu_kysra_call_state", JSON.stringify(newState));
    playCozyTone(350, 0.4);
  };

  // Quick shared kiss action
  const sendVirtualKiss = (e: React.MouseEvent) => {
    localStorage.setItem("kenzu_kysra_call_action", `kiss-${Date.now()}`);
    triggerHeartBurst(e.clientX, e.clientY);
    playCozyTone(480, 0.2);
  };

  return (
    <div id="cozy-call-room" className="glossy-panel p-6 rounded-2xl border border-red-500/15 bg-neutral-950/20 relative overflow-hidden">
      
      {/* Decorative pulse glow */}
      <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-rose-600/5 to-transparent rounded-full blur-xl" />

      {/* Top Header */}
      <div className="flex items-center justify-between pb-3 mb-4 border-b border-red-500/10">
        <div className="flex items-center gap-2">
          <Phone className="w-5 h-5 text-rose-400 rotate-12" />
          <div>
            <h2 className="font-serif text-base font-bold text-neutral-100">Live Cozy Call Cabin</h2>
            <p className="text-[10px] text-neutral-400 font-normal">Connect & talk across your screens</p>
          </div>
        </div>

        {/* Sync Status Badge */}
        <span className="text-[9px] font-mono uppercase bg-neutral-900 border border-neutral-800 text-rose-400 px-2 py-0.5 rounded">
          Role: {role === "kenzu" ? "Kenzu" : "Kysra Baby 🌸"}
        </span>
      </div>

      {/* 1. STANDBY SCREEN (Not in Call) */}
      {!callState.active && !callState.ringing && (
        <div className="text-center py-6 space-y-4">
          <div className="w-14 h-14 rounded-full bg-neutral-950 flex items-center justify-center mx-auto border border-neutral-800 relative group">
            <Phone className="w-6 h-6 text-zinc-500 group-hover:text-red-400 transition-colors" />
            <span className="absolute inset-0 rounded-full bg-red-500/10 scale-110 opacity-0 group-hover:opacity-100 transition-opacity animate-pulse" />
          </div>

          <div className="space-y-1">
            <h3 className="text-xs font-bold text-neutral-200">Start a cozy call session</h3>
            <p className="text-[11px] text-zinc-400 max-w-[280px] mx-auto leading-relaxed">
              Open another tab as Kenzu or Kysra to test the physical telephone ringing!
            </p>
          </div>

          <button
            onClick={handleStartCall}
            className="px-5 py-2 whitespace-nowrap bg-gradient-to-r from-red-600 to-rose-500 text-white font-bold text-xs rounded-xl shadow-lg hover:from-rose-500 hover:to-red-600 cursor-pointer transition-all flex items-center gap-2 mx-auto"
          >
            <Phone className="w-3.5 h-3.5" /> Call Baby {role === "kenzu" ? "Kysra" : "Kenzu"}
          </button>
        </div>
      )}

      {/* 2. RINGING SCREEN */}
      {callState.ringing && (
        <div className="text-center py-6 space-y-5 animate-pulse bg-red-950/20 rounded-xl border border-red-500/10">
          
          <div className="space-y-1">
            <span className="text-[9px] font-bold text-rose-400 uppercase tracking-widest block mb-1">
              {callState.caller === role ? "Outgoing Ringing..." : "💓 Incoming Sweet Call 💓"}
            </span>
            <h3 className="font-serif text-base font-bold text-neutral-100">
              {callState.caller === role 
                ? `Calling ${role === "kenzu" ? "Baby Kysra" : "Kenzu"}` 
                : `${callState.caller === "kenzu" ? "Kenzu" : "Baby Kysra"} is calling you!`}
            </h3>
            <p className="text-[11px] text-zinc-400">
              {callState.caller === role 
                ? "Waiting for her to accept..." 
                : "Accept the call to talk right now sweet and simple!"}
            </p>
          </div>

          {/* Pulsing Dialer wave layout */}
          <div className="flex items-center justify-center gap-2 h-8">
            <span className="w-1 bg-red-500 h-2 rounded animate-bounce delay-100" />
            <span className="w-1 bg-rose-400 h-5 rounded animate-bounce delay-200" />
            <span className="w-1 bg-red-500 h-3 rounded animate-bounce" />
            <span className="w-1 bg-rose-400 h-6 rounded animate-bounce delay-300" />
            <span className="w-1 bg-red-500 h-1 rounded animate-bounce delay-100" />
          </div>

          {/* Action Row */}
          <div className="flex justify-center gap-3">
            <button
              onClick={handleHangUp}
              className="py-2 px-4 rounded-xl bg-neutral-900 hover:bg-neutral-800 text-zinc-300 border border-neutral-800 text-xs font-bold cursor-pointer transition-all"
            >
              Cancel
            </button>

            {callState.caller !== role && (
              <button
                onClick={handleAcceptCall}
                className="py-2 px-5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-500 hover:from-teal-500 hover:to-emerald-600 text-white text-xs font-bold cursor-pointer shadow-lg animate-bounce transition-all flex items-center gap-1.5"
              >
                <Phone className="w-3.5 h-3.5" /> Accept Call
              </button>
            )}
          </div>
        </div>
      )}

      {/* 3. ACTIVE CALL SCREEN */}
      {callState.active && (
        <div className="bg-neutral-950/60 p-5 rounded-xl border border-red-500/10 space-y-4">
          
          {/* Avatar and Time row */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-full bg-red-950/80 border border-red-500/30 flex items-center justify-center">
                <User className="w-4 h-4 text-rose-300 animate-pulse" />
              </div>
              <div className="text-left">
                <span className="text-[10px] text-zinc-500 block leading-none">In active call with</span>
                <span className="text-xs font-bold text-neutral-200 block mt-0.5">
                  {role === "kenzu" ? "Baby Kysra 🌸" : "My Kenzu ❤️"}
                </span>
              </div>
            </div>

            <div className="bg-red-950/60 border border-red-500/20 px-2 py-1 rounded text-xs font-mono text-rose-300 flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-ping" />
              <span>{duration || "00:00"}</span>
            </div>
          </div>

          {/* Active Speaking Waveform simulation */}
          <div className="bg-neutral-950 p-4 rounded-xl border border-neutral-900/60 flex flex-col items-center justify-center space-y-3 relative">
            
            {/* Waveform layout */}
            <div className={`flex items-center justify-center gap-1.5 h-12 transition-opacity ${isMuted ? "opacity-30" : "opacity-100"}`}>
              <span className="w-1.5 bg-red-500 h-3 rounded animate-bounce delay-100" />
              <span className="w-1.5 bg-rose-400 h-8 rounded animate-bounce delay-300" />
              <span className="w-1.5 bg-red-500 h-5 rounded animate-bounce" />
              <span className="w-1.5 bg-rose-400 h-9 rounded animate-bounce delay-500" />
              <span className="w-1.5 bg-pink-400 h-4 rounded animate-bounce delay-200" />
              <span className="w-1.5 bg-rose-400 h-10 rounded animate-bounce delay-150" />
              <span className="w-1.5 bg-red-500 h-2 rounded animate-bounce delay-400" />
            </div>

            {isMuted && (
              <span className="absolute text-[10px] uppercase font-mono tracking-widest text-red-400 bg-neutral-900 px-3 py-1 rounded border border-red-500/20">
                Microphone Muted
              </span>
            )}

            <span className="text-[9px] font-mono text-zinc-500 tracking-wider">
              {isMuted ? "Ssshh... resting" : "Listening to your beautiful voice..."}
            </span>
          </div>

          {/* Trigger interactive bursts during calls */}
          <div className="flex gap-2">
            <button
              onClick={sendVirtualKiss}
              style={{ contentVisibility: "auto" }}
              className="flex-1 py-1.5 px-3 rounded-lg bg-red-950/40 hover:bg-red-900/30 text-rose-300 border border-red-500/15 text-[11px] font-bold transition-all cursor-pointer flex items-center justify-center gap-1"
            >
              <Heart className="w-3.5 h-3.5 fill-rose-400 text-rose-400" /> Send a Kiss 💋
            </button>
            <button
              onClick={(e) => {
                triggerHeartBurst(e.clientX, e.clientY);
                playCozyTone(587.33, 0.45); // D5 musical note
              }}
              style={{ contentVisibility: "auto" }}
              className="py-1.5 px-3 rounded-lg bg-neutral-900 hover:bg-neutral-800 text-neutral-300 border border-neutral-800 text-[11px] transition-all cursor-pointer"
            >
              💝 Ring Bell
            </button>
          </div>

          {/* Control bar */}
          <div className="flex justify-between items-center bg-neutral-950/90 border border-neutral-900/60 p-2 rounded-xl">
            {/* Mic mute */}
            <button
              onClick={() => setIsMuted(prev => !prev)}
              className={`p-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                isMuted 
                  ? "bg-red-950/60 text-red-400 border border-red-500/20"
                  : "bg-neutral-900 text-zinc-400 hover:text-zinc-200"
              }`}
              title={isMuted ? "Unmute" : "Mute mic"}
            >
              {isMuted ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
            </button>

            {/* Video sim */}
            <button
              onClick={() => {
                setCameraActive(prev => !prev);
                triggerHeartBurst();
              }}
              className={`p-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                cameraActive 
                  ? "bg-rose-950/60 text-rose-400 border border-red-200/20"
                  : "bg-neutral-900 text-zinc-400 hover:text-zinc-200"
              }`}
              title="Toggle Cozy Stream Filter"
            >
              <Video className="w-4 h-4" />
            </button>

            {/* Hold and hang up button */}
            <button
              onClick={handleHangUp}
              className="py-1.5 px-4 rounded-lg bg-red-600 hover:bg-red-700 text-white font-bold text-xs transition-colors flex items-center gap-1 text-[11px] cursor-pointer shadow-md"
            >
              <PhoneOff className="w-3.5 h-3.5" /> End Call
            </button>
          </div>

        </div>
      )}

    </div>
  );
}
