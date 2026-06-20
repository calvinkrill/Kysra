import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Heart, Sparkles, X, Gift } from "lucide-react";
import { triggerHeartBurst } from "./HeartConfetti";

export function SurpriseMessage() {
  const [showNotification, setShowNotification] = useState(false);
  const [timerProgress, setTimerProgress] = useState(0);
  const [isDismissed, setIsDismissed] = useState(false);

  // Time in ms: 5 minutes = 300,000 ms
  const TARGET_TIME = 300000;
  const UPDATE_INTERVAL = 1000; // update scale once every second

  useEffect(() => {
    if (isDismissed) return;

    let elapsed = 0;
    const interval = setInterval(() => {
      elapsed += UPDATE_INTERVAL;
      const progress = Math.min((elapsed / TARGET_TIME) * 100, 100);
      setTimerProgress(progress);

      if (elapsed >= TARGET_TIME) {
        setShowNotification(true);
        triggerHeartBurst();
        clearInterval(interval);
      }
    }, UPDATE_INTERVAL);

    return () => clearInterval(interval);
  }, [isDismissed]);

  const handleDismiss = () => {
    setShowNotification(false);
    setIsDismissed(true);
  };

  // Immediate manual unlock for swift preview & debug testing (super intuitive for users!)
  const triggerImmediately = () => {
    setShowNotification(true);
    triggerHeartBurst();
  };

  return (
    <>
      {/* Tiny floating ticker indicator in the footer or corner so she knows a surprise is loading, plus a test trigger */}
      {!showNotification && !isDismissed && (
        <div id="surprise-timer-helper border border-red-500/10" className="fixed bottom-16 right-4 md:right-8 z-40 bg-neutral-950/90 hover:bg-neutral-950 px-3 py-2 rounded-xl border border-red-500/20 shadow-2xl flex items-center gap-2 text-[10px] select-none transition-all group">
          <div className="relative w-4 h-4 flex items-center justify-center">
            {/* Pulsing loading effect */}
            <motion.div 
              className="absolute inset-0 rounded-full bg-rose-500/20 border border-rose-500/40"
              animate={{ scale: [1, 1.3, 1] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            />
            <Heart className="w-2.5 h-2.5 text-rose-400 fill-rose-400" />
          </div>
          <div className="flex flex-col">
            <span className="text-[9px] text-zinc-400 font-normal">Kenzu's Surprise Clock:</span>
            <span className="text-[8px] font-mono text-zinc-500">
              Triggering in {Math.max(0, Math.ceil((100 - timerProgress) * 3))}s
            </span>
          </div>

          {/* Test Trigger Button for immediate validation */}
          <button 
            onClick={triggerImmediately}
            className="ml-1 px-1.5 py-0.5 rounded bg-red-950/60 hover:bg-red-900 border border-red-500/20 text-rose-300 font-bold font-sans cursor-pointer transition-colors"
            title="Trigger surprise immediately for preview"
          >
            Show Now ✨
          </button>
        </div>
      )}

      {/* Pop-up container with gorgeous overlay and animations */}
      <AnimatePresence>
        {showNotification && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-neutral-950/70 backdrop-blur-md">
            <motion.div
              id="surprise-thinking-of-you-card"
              initial={{ scale: 0.9, opacity: 0, y: 30 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, scaleY: 0.8 }}
              className="w-full max-w-sm bg-gradient-to-tr from-[#160606] via-[#0e0303] to-[#120505] p-6 rounded-2xl border-2 border-red-500/40 shadow-[0_0_50px_rgba(239,68,68,0.3)] relative text-center select-none"
            >
              {/* Star sparkles */}
              <Sparkles className="w-5 h-5 text-yellow-400 absolute top-4 left-4 animate-pulse" />
              <Sparkles className="w-5 h-5 text-yellow-400 absolute bottom-4 right-4 animate-bounce" />

              {/* Heart Burst Launcher */}
              <div className="w-16 h-16 rounded-full bg-red-950/80 border border-red-500/30 flex items-center justify-center mx-auto mb-4 relative shadow-[0_0_20px_rgba(239,68,68,0.2)]">
                <Heart className="w-8 h-8 text-rose-500 fill-rose-500 animate-pulse" />
                <motion.div 
                  className="absolute inset-0 rounded-full border border-red-500"
                  animate={{ scale: [1, 1.5, 1], opacity: [1, 0, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                />
              </div>

              {/* Tag header */}
              <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-red-400 font-bold block mb-2">
                💓 Incoming Love Ray 💓
              </span>

              {/* Notification title */}
              <h3 className="font-serif text-lg font-bold text-neutral-100 italic">
                "Just thinking of you, baby!"
              </h3>

              {/* Message text in ultra-simple basic english */}
              <p className="text-xs text-neutral-300 leading-relaxed mt-3 max-w-[280px] mx-auto font-normal">
                Hello baby! I wanted to send you a quick gentle hug through your phone screen. Even though we are far apart right now, I am thinking of your bright smile and beautiful laugh today. You are my favorite person of all! ❤️
              </p>

              {/* Actions */}
              <div className="mt-6 flex flex-col gap-2">
                <button
                  onClick={() => {
                    triggerHeartBurst();
                    // trigger 3 rapid bursts for delightful chaotic satisfaction
                    setTimeout(() => triggerHeartBurst(), 200);
                    setTimeout(() => triggerHeartBurst(), 400);
                  }}
                  className="w-full py-2 px-4 bg-gradient-to-r from-red-600 to-rose-500 hover:from-rose-500 hover:to-red-600 text-white text-xs font-bold rounded-xl shadow-lg transition-all transform hover:scale-105 cursor-pointer flex items-center justify-center gap-1.5"
                >
                  <Gift className="w-3.5 h-3.5" /> Send Love Back 💖
                </button>

                <button
                  onClick={handleDismiss}
                  className="w-full py-1.5 text-[10.5px] text-zinc-500 hover:text-zinc-300 transition-colors"
                >
                  Close Letter
                </button>
              </div>

              {/* Close Button top-right */}
              <button
                onClick={handleDismiss}
                className="absolute top-3.5 right-3.5 text-zinc-600 hover:text-zinc-400"
              >
                <X className="w-4 h-4" />
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
