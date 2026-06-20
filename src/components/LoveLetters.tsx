import React, { useState } from "react";
import { Mail, MailOpen, Heart, X, Sparkles, Feather } from "lucide-react";
import { LoveLetter } from "../types";
import { triggerHeartBurst } from "./HeartConfetti";

export function LoveLetters() {
  const letters: LoveLetter[] = [
    {
      id: "letter-1",
      title: "My Favorite Smile",
      category: "Sweet Thoughts",
      peekText: "A short reminder of why you make me so incredibly happy...",
      fullText: "Dear baby Kysra, \n\nEvery time I see you, or even when I just think of you, my face smiles immediately. You have the most beautiful smile in the whole world. Even though we are far apart right now in an LDR, talking to you makes everything feel easy and happy. Thank you for being yourself and choosing to be my baby. You are my favorite person, forever. \n\nI love you always,\nKenzu ❤️",
      emoji: "🌸"
    },
    {
      id: "letter-2",
      title: "By Your Side, Always",
      category: "A Loving Promise",
      peekText: "A promise about our future and how I will protect you...",
      fullText: "To my sweet baby, \n\nI want to make a simple promise to you today. In good times and in bad times, when you are super excited or when you are feeling sad and tired, I will always be right next to you. Even though we are long distance, I will hold your hand through our calls and listen to your thoughts. I am your biggest fan and your safest place. Never forget that you have me, and I will always love you, no matter what. \n\nWith all my love,\nKenzu ❤️",
      emoji: "🧸"
    },
    {
      id: "letter-3",
      title: "Distance Means Nothing",
      category: "Cute Moments",
      peekText: "How we conquer the distance together every single day...",
      fullText: "Hey baby, \n\nYou know what? The distance between us is just a small test. It is not just the big things that made me love you, it's the cute tiny things we share through our phone screens. The way you laugh at stupid jokes, how cute you look when you are sleepy on camera, and how kind you are. You make my world a warmer place. I appreciate every little text message, every sweet call, and every second we spend together. You are my true blessing. \n\nYours truly,\nKenzu ❤️",
      emoji: "🌟"
    }
  ];

  const [selectedLetter, setSelectedLetter] = useState<LoveLetter | null>(null);

  const handleOpenLetter = (letter: LoveLetter, e: React.MouseEvent) => {
    setSelectedLetter(letter);
    triggerHeartBurst(e.clientX, e.clientY);
  };

  return (
    <div id="love-letters-module" className="glossy-panel p-6 rounded-2xl border border-red-500/20 relative flex flex-col justify-between">
      <div>
        <div className="flex items-center gap-2 mb-4">
          <Feather className="w-5 h-5 text-red-400" />
          <h3 className="font-serif text-lg font-bold text-neutral-100 tracking-tight">Kenzu's Love Letters</h3>
        </div>

        <p className="text-xs text-neutral-400 mb-5 leading-relaxed">
          Kenzu wrote some sweet letters for you. Choose an envelope below to open and read them.
        </p>

        {/* Custom Letter Grid */}
        <div id="letters-grid" className="grid grid-cols-1 gap-3">
          {letters.map((letter) => {
            return (
              <div
                id={`letter-card-${letter.id}`}
                key={letter.id}
                onClick={(e) => handleOpenLetter(letter, e)}
                className="bg-neutral-950/40 hover:bg-red-950/20 p-4 rounded-xl border border-red-500/10 hover:border-red-500/40 transition-all duration-300 cursor-pointer flex items-center justify-between group"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-red-950/60 border border-red-500/10 flex items-center justify-center text-xl group-hover:scale-110 transition-transform">
                    {letter.emoji}
                  </div>
                  <div>
                    <span className="text-[9px] uppercase tracking-wider text-rose-400 font-semibold block mb-0.5">
                      {letter.category}
                    </span>
                    <h4 className="text-sm font-semibold text-neutral-200 group-hover:text-red-300 transition-colors">
                      {letter.title}
                    </h4>
                    <p className="text-[11px] text-neutral-400/80 line-clamp-1 mt-0.5">
                      {letter.peekText}
                    </p>
                  </div>
                </div>
                
                <div className="text-red-400/60 group-hover:text-red-400 transition-colors pl-2">
                  <Mail className="w-5 h-5 block group-hover:hidden" />
                  <MailOpen className="w-5 h-5 hidden group-hover:block" />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Decorative Stamp created by Kenzu subtle hint */}
      <div className="mt-5 text-center bg-red-950/20 border border-red-500/10 rounded-lg p-2">
        <p className="text-[10px] text-neutral-400">
          📨 Click any letter to unfold Kenzu's sweet promises.
        </p>
      </div>

      {/* Detailed overlay/modal for reading letter */}
      {selectedLetter && (
        <div 
          id="letter-reading-overlay"
          className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedLetter(null)}
        >
          <div 
            id="letter-modal-box"
            className="w-full max-w-md glossy-panel rounded-2xl p-6 border border-red-500/40 relative overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top glass glossy gradient line */}
            <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-red-500 to-rose-400"></div>

            <div className="flex justify-between items-start mb-4">
              <div className="flex items-center gap-2">
                <span className="text-2xl">{selectedLetter.emoji}</span>
                <div>
                  <span className="text-[9px] uppercase tracking-widest text-rose-400 font-semibold block">
                    {selectedLetter.category}
                  </span>
                  <h3 className="font-serif text-lg font-bold text-neutral-100">{selectedLetter.title}</h3>
                </div>
              </div>
              <button
                id="close-letter-modal"
                onClick={() => setSelectedLetter(null)}
                className="text-neutral-400 hover:text-white bg-neutral-900 border border-neutral-800 p-1.5 rounded-lg transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Letter Body Paper Sheet Container */}
            <div className="bg-neutral-950/80 rounded-xl p-5 border border-red-500/10 max-h-[300px] overflow-y-auto shadow-inner">
              <div className="text-neutral-200 text-xs leading-relaxed whitespace-pre-wrap font-sans font-normal">
                {selectedLetter.fullText}
              </div>
            </div>

            {/* Modal actions */}
            <div className="mt-5 flex justify-between items-center">
              <div className="flex items-center gap-1.5 text-[11px] text-zinc-400">
                <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" />
                <span>Written with warmth</span>
              </div>
              
              <button
                id="modal-letter-dismiss-button"
                onClick={() => setSelectedLetter(null)}
                className="px-4 py-2 bg-red-950/60 hover:bg-red-900/60 text-red-200 text-xs font-semibold rounded-lg border border-red-500/20 transition-all cursor-pointer"
              >
                Close Letter
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
