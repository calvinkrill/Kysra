import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";

interface HeartConfettiParticle {
  id: number;
  x: number;
  y: number;
  size: number;
  color: string;
  angle: number;
  rotationSpeed: number;
  speedX: number;
  speedY: number;
  scale: number;
}

export function HeartConfetti() {
  const [particles, setParticles] = useState<HeartConfettiParticle[]>([]);

  useEffect(() => {
    const handleBurst = (e: Event) => {
      const customEvent = e as CustomEvent<{ x?: number; y?: number }>;
      const originX = customEvent.detail?.x ?? window.innerWidth / 2;
      const originY = customEvent.detail?.y ?? window.innerHeight / 2;

      const heartColors = [
        "#ef4444", // red-500
        "#f43f5e", // rose-500
        "#ec4899", // pink-500
        "#fca5a5", // rose-300
        "#fdbcb4", // sweet peach
        "#ffffff", // pure white glow
        "#fda4af"  // rose-300
      ];

      const newParticles: HeartConfettiParticle[] = Array.from({ length: 30 }).map((_, i) => {
        const angle = Math.random() * Math.PI * 2;
        // Explode outward with varied forces
        const speed = Math.random() * 8 + 4;
        
        return {
          id: Date.now() + i + Math.random(),
          x: originX,
          y: originY,
          size: Math.random() * 16 + 12, // 12px to 28px
          color: heartColors[Math.floor(Math.random() * heartColors.length)],
          angle: Math.random() * 360,
          rotationSpeed: (Math.random() - 0.5) * 10,
          speedX: Math.cos(angle) * speed,
          speedY: Math.sin(angle) * speed - (Math.random() * 4 + 2), // tend upwards at launch
          scale: 1
        };
      });

      setParticles((prev) => [...prev, ...newParticles].slice(-100)); // limit active hearts
    };

    window.addEventListener("kenzu-confetti-burst", handleBurst);
    return () => window.removeEventListener("kenzu-confetti-burst", handleBurst);
  }, []);

  // Update loop for custom mechanics
  useEffect(() => {
    if (particles.length === 0) return;

    const frame = requestAnimationFrame(() => {
      setParticles((prev) =>
        prev
          .map((p) => ({
            ...p,
            x: p.x + p.speedX,
            y: p.y + p.speedY,
            speedY: p.speedY + 0.18, // gravity pulls them down gently
            speedX: p.speedX * 0.98, // air drift resistance
            angle: p.angle + p.rotationSpeed,
            scale: Math.max(0, p.scale - 0.015) // fade scale out
          }))
          .filter((p) => p.y < window.innerHeight + 50 && p.scale > 0.05)
      );
    });

    return () => cancelAnimationFrame(frame);
  }, [particles]);

  return (
    <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
      {particles.map((p) => (
        <span
          key={p.id}
          className="absolute select-none transform text-glow"
          style={{
            left: `${p.x}px`,
            top: `${p.y}px`,
            fontSize: `${p.size}px`,
            color: p.color,
            transform: `translate(-50%, -50%) rotate(${p.angle}deg) scale(${p.scale})`,
            textShadow: `0 0 8px ${p.color}40`,
            opacity: p.scale
          }}
        >
          ❤️
        </span>
      ))}
    </div>
  );
}

// Global utility helper to trigger easily
export function triggerHeartBurst(clientX?: number, clientY?: number) {
  const event = new CustomEvent("kenzu-confetti-burst", {
    detail: { x: clientX, y: clientY }
  });
  window.dispatchEvent(event);
}
