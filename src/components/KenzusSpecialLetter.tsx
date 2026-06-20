import React from "react";
import { motion } from "motion/react";
import { Sparkles, Heart } from "lucide-react";
import { triggerHeartBurst } from "./HeartConfetti";

export function KenzusSpecialLetter() {
  const handleClickLetter = (e: React.MouseEvent) => {
    triggerHeartBurst(e.clientX, e.clientY);
  };

  return (
    <div 
      id="kenzu-special-letter-module" 
      onClick={handleClickLetter}
      className="glossy-panel p-6 md:p-8 rounded-2xl border border-red-500/30 relative overflow-hidden bg-gradient-to-b from-neutral-950/80 to-red-950/20 shadow-[0_4px_30px_rgba(239,68,68,0.15)] cursor-pointer group hover:border-red-500/50 transition-all duration-300"
    >
      {/* Small floating particles within the container */}
      <div className="absolute top-2 right-4 w-12 h-12 bg-red-600/10 blur-xl rounded-full group-hover:scale-150 transition-transform duration-500" />
      <div className="absolute bottom-2 left-4 w-16 h-16 bg-rose-500/5 blur-xl rounded-full" />

      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-full bg-red-950/60 flex items-center justify-center border border-red-500/30">
          <Heart className="w-5 h-5 text-red-400 fill-red-400 animate-pulse" />
        </div>
        <div>
          <h2 className="font-serif text-lg font-bold text-neutral-100 flex items-center gap-2">
            A Special Message from Kenzu <Sparkles className="w-4 h-4 text-rose-300" />
          </h2>
          <p className="text-[10px] text-red-400 font-mono uppercase tracking-widest">My whole heart in words</p>
        </div>
      </div>

      {/* Styled Letter Scroll/Paper */}
      <div className="bg-neutral-950/40 p-5 md:p-6 rounded-xl border border-red-500/10 relative">
        {/* Sweet Ribbon / Seal */}
        <div className="absolute top-3 right-4 flex items-center gap-1.5 bg-red-950/80 border border-red-500/30 px-3 py-1 rounded-full text-[10px] text-rose-300 font-mono">
          <span className="w-1.5 h-1.5 rounded-full bg-rose-400 animate-ping"></span>
          For Kysra
        </div>

        {/* Text paragraph stack with pristine typography */}
        <div className="space-y-4 text-xs md:text-sm text-neutral-200 leading-relaxed font-normal">
          <p className="font-semibold text-rose-300 text-sm">Baby,</p>
          
          <p>
            I know we've only known each other for a short time and we're miles apart, but meeting you has been one of the best things that has happened to me. ❤️
          </p>

          <p>
            Even though we're in a long-distance relationship and we just met, I already know one thing for sure: every day, I'm going to love you more than I did the day before. Distance may keep us apart physically, but it will never change how much I care about you.
          </p>

          <p>
            Thank you for being part of my days, for making me smile, and for giving me something to look forward to every morning and every night. I love hearing your voice, reading your messages, and learning more about you little by little.
          </p>

          <p>
            Baby, if I seem clingy sometimes, it's only because I love being around you. I love talking to you, I love spending time with you, and honestly, all I ever want is you and your attention. You're my favorite person, and every moment with you means so much to me.
          </p>

          <p>
            I love everything about you—your smile, your personality, your voice, your little habits, your kindness, and even the things you might think are flaws. To me, all those little things make you who you are, and that's exactly why I love you.
          </p>

          <p>
            I may not be there to hold your hand, but I'll always be here to support you, listen to you, and remind you how special you are. No matter how far apart we are, my feelings for you will keep growing.
          </p>

          <p>
            I can't promise that every day will be perfect, but I can promise that I'll keep choosing you, caring for you, and loving you with all my heart.
          </p>

          <p className="pt-2 font-serif text-rose-300 text-sm flex items-center justify-between">
            <span>I miss you, baby. And no matter how many kilometers separate us, you're always the closest person to my heart. 🤍✨</span>
          </p>
        </div>

        {/* Heart Seal Indicator */}
        <div className="flex justify-end mt-6 pt-4 border-t border-red-500/5">
          <div className="text-center">
            <span className="block text-[10px] text-neutral-500 font-mono tracking-wider italic">With all my soul,</span>
            <span className="block text-sm font-serif font-bold text-rose-300 mt-0.5">Kenzu ❤️</span>
          </div>
        </div>
      </div>
    </div>
  );
}
