import React, { useState } from "react";
import { Sparkles, Heart, Sun, ChevronRight } from "lucide-react";
import { triggerHeartBurst } from "./HeartConfetti";

export function DailyLoveNote() {
  const loveNotes = [
    "I love the way your eyes shine when you laugh on camera. You are the most beautiful girl, baby.",
    "No matter how far away we are, you are always the first beautiful thing on my mind when I wake up.",
    "Every day with you is a gorgeous gift. Just seeing a short text message from you makes my whole day happy!",
    "You make me want to be the best boy in the world. I am so extremely lucky to call you my baby.",
    "Distance means absolutely nothing because our love is so strong. You are always right next to my heart.",
    "I love listening to you tell me stories about your day. I cherish every cute video and voice note you send me.",
    "Thank you for choosing to be my girl. I promise to protect you and love you more and more every single day!",
    "You have the sweetest, most special voice. Talking or listening to you sing is my favorite escape.",
    "Even on busy or hard days, thinking of your cute face gives me all the strength I need. You are my bright sunshine.",
    "I love you more than yesterday, but not as much as tomorrow, my sweet baby Kysra! 💖",
    "You are my favorite everyday adventure. No kilometers can change how deeply I care about you.",
    "I love everything about you—from your beautiful smile to your sweet kindness and cute little habits."
  ];

  // Calculate index deterministically based on date (changes every 24 hours)
  const today = new Date();
  const dateString = `${today.getFullYear()}-${today.getMonth() + 1}-${today.getDate()}`;
  
  // A simple string hash to pick a deterministic index 0 to loveNotes.length - 1
  let hash = 0;
  for (let i = 0; i < dateString.length; i++) {
    hash = dateString.charCodeAt(i) + ((hash << 5) - hash);
  }
  const noteIndex = Math.abs(hash) % loveNotes.length;
  const noteOfTheDay = loveNotes[noteIndex];

  const [isRevealed, setIsRevealed] = useState(false);

  const handleReveal = (e: React.MouseEvent) => {
    setIsRevealed(true);
    triggerHeartBurst(e.clientX, e.clientY);
  };

  return (
    <div id="daily-love-note-module" className="glossy-panel p-5 rounded-2xl border border-red-500/20 relative overflow-hidden bg-gradient-to-br from-[#120707] to-neutral-950">
      {/* Decorative sun glow in corner */}
      <div className="absolute -top-6 -right-6 w-16 h-16 bg-rose-500/10 rounded-full blur-xl animate-pulse" />

      <div className="flex items-center gap-2 mb-3.5">
        <div className="w-8 h-8 rounded-full bg-rose-950/50 flex items-center justify-center border border-red-500/20">
          <Sun className="w-4 h-4 text-rose-400 animate-spin-slow" />
        </div>
        <div>
          <h3 className="text-xs uppercase tracking-wider font-bold text-neutral-200">Daily Love Note</h3>
          <p className="text-[9px] text-zinc-500 font-mono">Resets every 24 hours</p>
        </div>
      </div>

      {!isRevealed ? (
        <div 
          onClick={handleReveal}
          className="border border-dashed border-red-500/20 hover:border-red-500/40 bg-red-950/20 p-6 rounded-xl text-center cursor-pointer transition-all hover:bg-red-950/30 group"
        >
          <Sparkles className="w-5 h-5 text-rose-400 mx-auto mb-2 group-hover:scale-125 transition-transform" />
          <p className="text-xs text-rose-200 font-medium">You have a new custom note for today! 🌸</p>
          <span className="inline-flex items-center gap-1 text-[10px] text-zinc-500 mt-2 font-mono uppercase tracking-wider group-hover:text-rose-300 transition-colors">
            Tap to open <ChevronRight className="w-3 h-3" />
          </span>
        </div>
      ) : (
        <div className="bg-neutral-900/60 p-4 rounded-xl border border-red-500/10 text-center relative overflow-hidden animate-fade-in">
          {/* Subtle heartbeat symbol */}
          <Heart className="w-4 h-4 text-red-500/20 mx-auto absolute inset-x-0 bottom-2" />
          
          <p className="font-serif italic text-sm text-neutral-100 leading-relaxed max-w-[300px] mx-auto z-10 relative">
            "{noteOfTheDay}"
          </p>

          <div className="mt-3 pt-2.5 border-t border-red-500/5 flex items-center justify-center gap-1.5 text-[10.5px] text-zinc-500">
            <span>Sent with endless love from Kenzu</span>
            <span className="text-xs">✨</span>
          </div>
        </div>
      )}
    </div>
  );
}
