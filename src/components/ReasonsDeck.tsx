import React, { useState } from "react";
import { Heart, ChevronLeft, ChevronRight, Sparkles, Smile } from "lucide-react";
import { ReasonType } from "../types";

export function ReasonsDeck() {
  const reasons: ReasonType[] = [
    {
      id: 1,
      title: "Your Warm Heart",
      description: "You care so much about everyone around you. You are genuinely kind, and you have the softest soul.",
      emoji: "💖"
    },
    {
      id: 2,
      title: "The Way You Laugh",
      description: "When you laugh, the entire room gets brighter. Your sweet laugh is my absolute favorite sound in the world.",
      emoji: "🥰"
    },
    {
      id: 3,
      title: "You Are My Safe Space",
      description: "Whenever I have a long, stressful day, hugging you makes everything disappear. You feel like a warm, cozy home.",
      emoji: "🧸"
    },
    {
      id: 4,
      title: "Your Clumsy Silly Jokes",
      description: "You say the funniest, cute silly things that make me forget my worries immediately. We have so much fun together.",
      emoji: "😜"
    },
    {
      id: 5,
      title: "How Supportive You Are",
      description: "You always believe in me, even when I forget to believe in myself. You make me want to be a better person daily.",
      emoji: "🌱"
    }
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  const prevReason = () => {
    setCurrentIndex(prev => (prev === 0 ? reasons.length - 1 : prev - 1));
  };

  const nextReason = () => {
    setCurrentIndex(prev => (prev === reasons.length - 1 ? 0 : prev + 1));
  };

  const current = reasons[currentIndex];

  return (
    <div id="reasons-deck-module" className="glossy-panel p-6 rounded-2xl border border-red-500/20 relative flex flex-col justify-between">
      <div>
        <div className="flex items-center gap-2 mb-4">
          <Smile className="w-5 h-5 text-rose-500" />
          <h3 className="font-serif text-lg font-bold text-neutral-100 tracking-tight">Reasons I Love You</h3>
        </div>

        <p className="text-xs text-neutral-400 mb-5 leading-relaxed">
          Kenzu wrote down some simple reasons why you are the most special baby in his entire life.
        </p>

        {/* Carousel Deck Face */}
        <div 
          id="reasons-carousel-box" 
          className="relative bg-gradient-to-tr from-neutral-950 to-red-950/60 rounded-xl p-5 border border-red-500/20 shadow-[0_8px_32px_rgba(0,0,0,0.5)] min-h-[170px] flex flex-col justify-center items-center text-center overflow-hidden"
        >
          {/* Glowing heart watermarks */}
          <div className="absolute top-2 right-2 text-4xl opacity-10 select-none">❤️</div>
          <div className="absolute bottom-2 left-2 text-4xl opacity-10 select-none">❤️</div>

          <span className="text-3xl block mb-2 select-none">{current.emoji}</span>
          
          <h4 className="text-sm font-bold text-rose-200 tracking-wide mb-1.5 font-serif uppercase">
            Reason #{current.id}: {current.title}
          </h4>
          
          <p className="text-xs text-neutral-200 max-w-[280px] leading-relaxed">
            "{current.description}"
          </p>
        </div>

        {/* Carousel controls */}
        <div className="flex items-center justify-between mt-5">
          <button
            id="prev-reason-control"
            onClick={prevReason}
            className="p-2 rounded-lg bg-neutral-950/60 hover:bg-red-950/40 text-rose-400 border border-red-500/10 hover:border-red-500/30 transition-all cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <span className="text-xs text-neutral-400 tracking-wider font-mono">
            {currentIndex + 1} of {reasons.length}
          </span>

          <button
            id="next-reason-control"
            onClick={nextReason}
            className="p-2 rounded-lg bg-neutral-950/60 hover:bg-red-950/40 text-rose-400 border border-red-500/10 hover:border-red-500/30 transition-all cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>

      <div className="mt-5 text-center">
        <p className="text-[10px] text-zinc-500 italic">
          "I discover new reasons to adore you every single minute."
        </p>
      </div>
    </div>
  );
}
