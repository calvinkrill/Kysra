import React, { useState, useEffect, useRef } from "react";
import { Play, Pause, Volume2, Music, Sparkles } from "lucide-react";

export function AmbientSoundtrack() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.4);
  const [trackName, setTrackName] = useState("Kenzu's Serenade 💖");
  const audioCtxRef = useRef<AudioContext | null>(null);
  const schedulerIntervalRef = useRef<number | null>(null);
  const nextNoteTimeRef = useRef<number>(0);
  const currentNoteIndexRef = useRef<number>(0);
  const gainNodeRef = useRef<GainNode | null>(null);

  // A warm, pentatonic romantic chord progression & melody (Key of F# / Gb Major)
  // Notes in Hz: F#4(370), G#4(415), A#4(466), C#5(554), D#5(622), F#5(740)
  const scale = [369.99, 415.30, 466.16, 554.37, 622.25, 739.99];
  const chordRoots = [185.00, 220.00, 277.18, 311.13]; // Warm root notes (F#3, A3, C#4, D#4)

  const stopMusic = () => {
    if (schedulerIntervalRef.current) {
      clearInterval(schedulerIntervalRef.current);
      schedulerIntervalRef.current = null;
    }
    // Fade out main master gain before stopping completely
    if (gainNodeRef.current && audioCtxRef.current) {
      try {
        gainNodeRef.current.gain.setValueAtTime(gainNodeRef.current.gain.value, audioCtxRef.current.currentTime);
        gainNodeRef.current.gain.exponentialRampToValueAtTime(0.001, audioCtxRef.current.currentTime + 0.3);
      } catch (e) {
        // ignore state issues
      }
    }
    setIsPlaying(false);
  };

  const playMusic = () => {
    // Lazy initialize standard web audio context safely
    if (!audioCtxRef.current) {
      const AudioCtxClass = window.AudioContext || (window as any).webkitAudioContext;
      if (AudioCtxClass) {
        audioCtxRef.current = new AudioCtxClass();
      }
    }

    if (!audioCtxRef.current) return;

    if (audioCtxRef.current.state === "suspended") {
      audioCtxRef.current.resume();
    }

    // Set up master volume control node if missing
    if (!gainNodeRef.current) {
      gainNodeRef.current = audioCtxRef.current.createGain();
      gainNodeRef.current.connect(audioCtxRef.current.destination);
    }
    
    // Set immediate volume
    gainNodeRef.current.gain.setValueAtTime(volume, audioCtxRef.current.currentTime);

    nextNoteTimeRef.current = audioCtxRef.current.currentTime + 0.05;
    currentNoteIndexRef.current = 0;

    // Sweet cozy synth sequencer
    const scheduleNextNote = () => {
      const audioCtx = audioCtxRef.current;
      const masterNode = gainNodeRef.current;
      if (!audioCtx || !masterNode) return;

      while (nextNoteTimeRef.current < audioCtx.currentTime + 0.1) {
        const time = nextNoteTimeRef.current;
        const index = currentNoteIndexRef.current;

        // Trigger a warm bass pad on count 0 or 4 of every 8-step measure
        if (index % 4 === 0) {
          const rootNote = chordRoots[(index / 4) % chordRoots.length];
          const bassOsc = audioCtx.createOscillator();
          const bassGain = audioCtx.createGain();

          bassOsc.type = "sine";
          bassOsc.frequency.setValueAtTime(rootNote, time);

          bassGain.gain.setValueAtTime(0, time);
          bassGain.gain.linearRampToValueAtTime(0.15, time + 0.2);
          bassGain.gain.exponentialRampToValueAtTime(0.001, time + 1.8);

          bassOsc.connect(bassGain);
          bassGain.connect(masterNode);
          bassOsc.start(time);
          bassOsc.stop(time + 2.0);
        }

        // Trigger starry romantic melody chimes
        if (Math.random() > 0.15) {
          const tipleOsc = audioCtx.createOscillator();
          const tipleGain = audioCtx.createGain();

          tipleOsc.type = "triangle"; // Nice cozy sound
          
          // Select a romantic pentatonic note sequence
          const scaleIndex = (index + Math.floor(Math.random() * 3)) % scale.length;
          const freq = scale[scaleIndex];
          tipleOsc.frequency.setValueAtTime(freq, time);

          // Give a very glassy, bell-like cozy decay response
          tipleGain.gain.setValueAtTime(0, time);
          tipleGain.gain.linearRampToValueAtTime(0.12, time + 0.02);
          tipleGain.gain.exponentialRampToValueAtTime(0.0001, time + 0.8);

          tipleOsc.connect(tipleGain);
          tipleGain.connect(masterNode);
          tipleOsc.start(time);
          tipleOsc.stop(time + 0.9);
        }

        // Advance sequence: each grid unit is 0.4 seconds (warm sweet pace)
        nextNoteTimeRef.current += 0.4;
        currentNoteIndexRef.current = (currentNoteIndexRef.current + 1) % 16;
      }
    };

    // Keep checking every 50ms
    schedulerIntervalRef.current = window.setInterval(scheduleNextNote, 50);
    setIsPlaying(true);
  };

  const handleToggle = () => {
    if (isPlaying) {
      stopMusic();
    } else {
      playMusic();
    }
  };

  useEffect(() => {
    if (gainNodeRef.current && audioCtxRef.current) {
      gainNodeRef.current.gain.setValueAtTime(volume, audioCtxRef.current.currentTime);
    }
  }, [volume]);

  // Cleanup on unmount safely
  useEffect(() => {
    return () => {
      if (schedulerIntervalRef.current) {
        clearInterval(schedulerIntervalRef.current);
      }
    };
  }, []);

  return (
    <div id="ambient-soundtrack" className="glossy-panel p-5 rounded-2xl border border-red-500/20 relative overflow-hidden transition-all duration-300">
      {/* Decorative vector shine and micro glowing sparkles */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-red-600/10 blur-2xl rounded-full pointer-events-none"></div>
      
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className={`p-2.5 rounded-xl ${isPlaying ? "bg-red-500/20 animate-pulse text-red-400" : "bg-neutral-800 text-neutral-400"} border border-red-500/10`}>
            <Music className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[10px] uppercase tracking-widest text-red-400 font-semibold block">Kenzu's Cozy Synth</span>
            <h4 className="text-sm font-semibold text-neutral-100 font-sans tracking-tight">{trackName}</h4>
          </div>
        </div>
        
        {isPlaying && (
          <div className="flex gap-0.5 items-end h-5 px-2">
            <div className="w-[3px] bg-red-500 animate-[bounce_0.8s_infinite_100ms] rounded-full h-3"></div>
            <div className="w-[3px] bg-red-400 animate-[bounce_0.8s_infinite_400ms] rounded-full h-4"></div>
            <div className="w-[3px] bg-orange-400 animate-[bounce_0.8s_infinite_200ms] rounded-full h-2"></div>
            <div className="w-[3px] bg-red-500 animate-[bounce_0.8s_infinite_600ms] rounded-full h-4"></div>
          </div>
        )}
      </div>

      {/* Cassette / Spinning Disk Glossy Animation */}
      <div className="bg-neutral-950/60 rounded-xl p-4 border border-red-500/10 flex flex-col items-center justify-center gap-3 relative">
        <div className="w-16 h-16 rounded-full border-4 border-double border-red-600/30 flex items-center justify-center relative bg-gradient-to-tr from-neutral-900 to-red-950">
          <div className={`w-10 h-10 rounded-full border-2 border-dashed border-red-500/20 flex items-center justify-center ${isPlaying ? "animate-spin" : ""}`} style={{ animationDuration: "10s" }}>
            <span className="text-red-500">❤️</span>
          </div>
          <div className="absolute w-2.5 h-2.5 rounded-full bg-neutral-950 border border-red-500/30"></div>
        </div>
        <p className="text-[11px] text-center text-neutral-400">
          {isPlaying ? "Chiming calming lofi chords in Gb major..." : "Listen to calming procedural chimes"}
        </p>
      </div>

      <div className="mt-4 flex items-center gap-4">
        <button
          id="music-play-toggle"
          onClick={handleToggle}
          className="flex-1 flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl glossy-red-button text-white font-medium text-xs tracking-wider uppercase"
        >
          {isPlaying ? (
            <>
              <Pause className="w-4 h-4" /> Pause
            </>
          ) : (
            <>
              <Play className="w-4 h-4" /> Listen
            </>
          )}
        </button>

        <div className="flex items-center gap-2 bg-neutral-950/40 p-2 rounded-xl border border-red-500/5">
          <Volume2 className="w-4 h-4 text-red-400" />
          <input
            id="synth-volume-slider"
            type="range"
            min="0"
            max="1"
            step="0.05"
            value={volume}
            onChange={(e) => setVolume(parseFloat(e.target.value))}
            className="w-16 h-1 bg-neutral-800 rounded-lg appearance-none cursor-pointer accent-red-500"
          />
        </div>
      </div>
    </div>
  );
}
