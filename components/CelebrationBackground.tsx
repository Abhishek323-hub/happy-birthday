'use client';

import { useEffect, useState } from 'react';

interface Particle {
  id: number;
  left: number;
  delay: number;
  duration: number;
  emoji: string;
}

export default function CelebrationBackground() {
  const [particles, setParticles] = useState<Particle[]>([]);

  useEffect(() => {
    const emojis = ['🎉', '🎊', '💕', '🌹', '✨', '💐', '🎈', '💖'];
    const items = Array.from({ length: 40 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 2,
      duration: 3 + Math.random() * 2,
      emoji: emojis[Math.floor(Math.random() * emojis.length)]
    }));
    setParticles(items);
  }, []);

  if (particles.length === 0) return null;

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden">
      {particles.map((particle) => (
        <div
          key={particle.id}
          className="absolute text-2xl md:text-3xl animate-pulse"
          style={{
            left: `${particle.left}%`,
            top: '-20px',
            animation: `fall ${particle.duration}s linear infinite`,
            animationDelay: `${particle.delay}s`,
            opacity: 0.6,
          }}
        >
          {particle.emoji}
        </div>
      ))}

      <style jsx>{`
        @keyframes fall {
          to {
            transform: translateY(calc(100vh + 20px)) rotate(360deg);
            opacity: 0;
          }
        }
      `}</style>
    </div>
  );
}
