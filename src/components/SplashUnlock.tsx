import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Heart, Lock, HelpCircle, ArrowRight, Sparkles } from "lucide-react";

interface SplashUnlockProps {
  onUnlock: () => void;
}

export function SplashUnlock({ onUnlock }: SplashUnlockProps) {
  const [showPrologue, setShowPrologue] = useState(true);
  const [prologueStep, setPrologueStep] = useState(0);
  const [isUnlocked, setIsUnlocked] = useState(false);

  const sweetPrologueMessages = [
    { text: "Connecting Cabadbaran & Toril... 📶❤️", sub: "Linking Cabadbaran, Agusan del Norte to Toril, Davao City" },
    { text: "Bridging the 298 KM LDR gap... 📍", sub: "True love knows no physical borders" },
    { text: "Preparing your custom gift tickets... 🎫✨", sub: "Making sure my sweet promises are packed nicely" },
    { text: "Dusting off my heartfelt letters... 📝🌸", sub: "Simple words written from my heart to yours" },
    { text: "Opening our little private home... 🔑🏡", sub: "Welcome back, baby! Get ready to feel loved" }
  ];

  useEffect(() => {
    // Progress through sweet intro phases every 1 second (5 seconds total)
    const interval = setInterval(() => {
      setPrologueStep((prev) => {
        if (prev < sweetPrologueMessages.length - 1) {
          return prev + 1;
        }
        clearInterval(interval);
        return prev;
      });
    }, 1000);

    const timeout = setTimeout(() => {
      setShowPrologue(false);
    }, 5100);

    return () => {
      clearInterval(interval);
      clearTimeout(timeout);
    };
  }, []);

  const handleUnlockClick = () => {
    setIsUnlocked(true);
    // Play a delightful tiny beep or synth tone for unlocking feedback
    try {
      const AudioCtxClass = window.AudioContext || (window as any).webkitAudioContext;
      if (AudioCtxClass) {
        const ctx = new AudioCtxClass();
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.frequency.setValueAtTime(440, ctx.currentTime); // A4 note
        osc.frequency.exponentialRampToValueAtTime(880, ctx.currentTime + 0.15); // Slide up to A5
        gain.gain.setValueAtTime(0.05, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.25);
        osc.start();
        osc.stop(ctx.currentTime + 0.3);
      }
    } catch (e) {
      // safe fallback
    }

    // Trigger sweet heart confetti burst when unlocked
    const event = new CustomEvent("kenzu-confetti-burst");
    window.dispatchEvent(event);

    setTimeout(() => {
      onUnlock();
    }, 1000);
  };

  return (
    <AnimatePresence mode="wait">
      {showPrologue ? (
        <motion.div
          id="opening-prologue-splash"
          key="prologue"
          className="fixed inset-0 z-50 flex flex-col items-center justify-center p-6 text-center select-none"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 0.95, filter: "blur(8px)" }}
          transition={{ duration: 0.6 }}
          style={{
            background: "radial-gradient(circle at center, rgb(65, 10, 10) 0%, rgb(15, 3, 3) 100%)"
          }}
        >
          {/* Animated red heartbeat light in background */}
          <motion.div
            className="w-80 h-80 rounded-full bg-red-600/10 blur-[80px] absolute"
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 1, repeat: Infinity, ease: "easeInOut" }}
          />

          <div className="relative z-10 max-w-sm flex flex-col items-center">
            {/* Pulsing Loading Heart Logo */}
            <motion.div
              className="w-16 h-16 rounded-full bg-red-600/20 border border-red-500/30 flex items-center justify-center mb-8 relative"
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
            >
              <Heart className="w-8 h-8 text-red-500 fill-red-500" />
            </motion.div>

            {/* Countdown Progress bar */}
            <div className="w-48 h-1.5 bg-neutral-900 border border-red-500/10 rounded-full overflow-hidden mb-6">
              <motion.div
                className="h-full bg-gradient-to-r from-red-600 to-rose-400"
                initial={{ width: "0%" }}
                animate={{ width: `${((prologueStep + 1) / sweetPrologueMessages.length) * 100}%` }}
                transition={{ duration: 1, ease: "linear" }}
              />
            </div>

            {/* Dynamic Step Text */}
            <AnimatePresence mode="wait">
              <motion.div
                key={prologueStep}
                initial={{ y: 15, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -15, opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="space-y-2 h-20"
              >
                <h3 className="font-serif text-lg font-bold text-neutral-100 text-glow">
                  {sweetPrologueMessages[prologueStep].text}
                </h3>
                <p className="text-xs text-neutral-400 font-normal">
                  {sweetPrologueMessages[prologueStep].sub}
                </p>
              </motion.div>
            </AnimatePresence>

            <span className="text-[10px] font-mono text-neutral-500 tracking-[0.25em] uppercase mt-4">
              Step {prologueStep + 1} of 5
            </span>
          </div>
        </motion.div>
      ) : (
        <motion.div
          id="love-gate-splash"
          key="gate"
          className="fixed inset-0 z-50 flex flex-col items-center justify-center p-4 overflow-hidden select-none"
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 1.1, filter: "blur(10px)" }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
          style={{
            background: "radial-gradient(circle at center, rgb(88, 28, 135) 0%, rgb(153, 27, 27) 40%, rgb(24, 9, 9) 100%)"
          }}
        >
          {/* Glowing heart-shaped ambient light rays behind the gate */}
          <div className="absolute w-[35rem] h-[35rem] bg-rose-600/20 blur-[120px] rounded-full top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none" />

          {/* Floating particle sparkles */}
          <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-40">
            {[...Array(12)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute text-rose-400"
                style={{
                  top: `${Math.random() * 100}%`,
                  left: `${Math.random() * 100}%`,
                  fontSize: `${Math.random() * 16 + 12}px`,
                }}
                animate={{
                  y: [0, -30, 0],
                  opacity: [0.1, 0.9, 0.1],
                  scale: [0.8, 1.2, 0.8],
                }}
                transition={{
                  duration: Math.random() * 4 + 3,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: Math.random() * 2,
                }}
              >
                ❤️
              </motion.div>
            ))}
          </div>

          {/* Golden/Red glossy elegant Love Gate container */}
          <motion.div
            id="love-gate-card"
            className="w-full max-w-md glossy-panel rounded-3xl p-8 relative border-2 border-red-500/30 text-center flex flex-col items-center justify-center overflow-hidden"
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.1, type: "spring", stiffness: 60 }}
          >
            {/* Dedicated Sweet Envelope note from Kenzu */}
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="mb-5 w-full p-4 rounded-2xl bg-gradient-to-br from-red-950/70 to-rose-950/60 border border-red-500/20 shadow-[0_0_15px_rgba(239,68,68,0.1)] relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-16 h-16 bg-red-500/5 rounded-full blur-xl pointer-events-none" />
              <p className="text-[10px] text-rose-400 uppercase tracking-widest font-mono font-bold mb-1.5 flex items-center justify-center gap-1">
                <span>💌 Dedicated Sweet Note</span>
              </p>
              <p className="text-xs font-serif italic text-rose-100 leading-relaxed font-semibold">
                "Hi baby this is for you! iloveyousomuch"
              </p>
              <p className="text-right text-[10px] font-mono text-rose-300/80 mt-1 font-bold">
                — Kenzu
              </p>
            </motion.div>

            {/* Glossy Diagonal Reflection Line Accent */}
            <div className="absolute top-0 -left-1/2 w-full h-[300%] bg-gradient-to-r from-transparent via-white/10 to-transparent skew-x-12 translate-y-[-50%] pointer-events-none animate-[pulse_6s_infinite]" />

            {/* Glowing Logo Circle */}
            <div className="w-24 h-24 rounded-full bg-gradient-to-tr from-red-600 to-rose-400 p-1 shadow-[0_0_30px_rgba(239,68,68,0.4)] relative flex items-center justify-center mb-6">
              <div className="absolute inset-0.5 rounded-full bg-neutral-950 flex items-center justify-center">
                <Heart className="w-12 h-12 text-rose-500 animate-pulse fill-rose-500" />
              </div>
              <Sparkles className="absolute -top-1 -right-1 w-6 h-6 text-yellow-300 animate-[bounce_2s_infinite]" />
            </div>

            {/* Primary Branded Title */}
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-transparent bg-clip-text bg-gradient-to-b from-white via-rose-100 to-red-400 tracking-tight text-glow mb-2">
              Kenzu & Kysra
            </h1>
            
            <p className="text-sm font-sans tracking-[0.2em] uppercase text-rose-400/80 mb-6 font-medium">
              Our Little World
            </p>

            <hr className="w-16 border-red-500/30 mb-6" />

            {/* Custom Created Stamp to address requirement: "created by Kenzu" */}
            <div className="text-xs text-neutral-400 bg-red-950/40 px-4 py-2.5 rounded-full border border-red-500/15 mb-8 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-ping"></span>
              <span>Specially created with love by <strong className="text-rose-300 font-semibold">Kenzu</strong> for his baby</span>
            </div>

            {/* Entrance Gate Button */}
            <button
              id="enter-love-vault-button"
              onClick={handleUnlockClick}
              className="w-full flex items-center justify-center gap-3 py-4 px-6 rounded-2xl glossy-red-button text-white font-bold text-base tracking-wider uppercase cursor-pointer relative overflow-hidden"
            >
              <Lock className="w-5 h-5 text-red-200" />
              <span>Unlock My Heart</span>
              <ArrowRight className="w-5 h-5 text-red-200" />
            </button>

            {/* Sweet Basic English Hint */}
            <p className="text-xs text-neutral-400/80 mt-4 leading-relaxed max-w-[280px]">
              Tap the button to unlock the secret love chest Kenzu built for you, baby.
            </p>
          </motion.div>

          {/* Minimalist Footer stamp */}
          <p className="absolute bottom-6 text-neutral-500 text-xs tracking-widest uppercase">
            Made Forever • Since 2026
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
