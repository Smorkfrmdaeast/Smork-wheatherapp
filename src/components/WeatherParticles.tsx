import React, { useMemo } from 'react';

interface Particle {
  id: number;
  left: string;
  duration: string;
  delay: string;
  opacity: number;
  scale: number;
  size: number;
}

export const WeatherParticles: React.FC = () => {
  const particles = useMemo<Particle[]>(() => {
    return Array.from({ length: 28 }, (_, i) => ({
      id: i,
      left: `${(i * 3.7 + Math.random() * 5) % 100}%`,
      duration: `${6 + (i % 7) * 1.5}s`,
      delay: `${-(i % 8) * 1.2}s`,
      opacity: 0.15 + (i % 5) * 0.12,
      scale: 0.8 + (i % 4) * 0.4,
      size: 4 + (i % 3) * 3,
    }));
  }, []);

  return (
    <div className="weather-bg" id="particles" aria-hidden="true">
      {particles.map((p) => (
        <div
          key={p.id}
          className="bubble"
          style={{
            left: p.left,
            width: `${p.size}px`,
            height: `${p.size}px`,
            animationDuration: p.duration,
            animationDelay: p.delay,
            opacity: p.opacity,
            transform: `scale(${p.scale})`,
          }}
        />
      ))}
    </div>
  );
};
