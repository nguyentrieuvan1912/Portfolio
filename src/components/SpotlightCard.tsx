import { MouseEvent, ReactNode, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';

interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
  enableTilt?: boolean;
  onClick?: () => void;
}

/**
 * Linear/Vercel-inspired card with subtle cursor spotlight border & 3D tilt.
 * Automatically disables tilt when user prefers reduced motion.
 */
export function SpotlightCard({
  children,
  className = '',
  enableTilt = true,
  onClick,
}: SpotlightCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const [coords, setCoords] = useState({ x: 0, y: 0, active: false });
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    setCoords({ x, y, active: true });

    if (enableTilt && !prefersReducedMotion) {
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateY = ((x - centerX) / centerX) * 3.5;
      const rotateX = -((y - centerY) / centerY) * 3.5;
      setTilt({ rotateX, rotateY });
    }
  };

  const handleMouseLeave = () => {
    setCoords((prev) => ({ ...prev, active: false }));
    setTilt({ rotateX: 0, rotateY: 0 });
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      style={{
        transform:
          enableTilt && !prefersReducedMotion
            ? `perspective(1000px) rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`
            : undefined,
        transition: coords.active
          ? 'transform 120ms ease-out'
          : 'transform 350ms cubic-bezier(0.22, 1, 0.36, 1)',
      }}
      className={`group relative overflow-hidden rounded-2xl border border-slate-200/90 bg-white/90 shadow-sm transition-colors hover:border-indigo-400/50 dark:border-border-dark dark:bg-surface/95 dark:hover:border-indigo-500/40 ${className}`}
    >
      {/* Dynamic cursor spotlight overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-px rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background: coords.active
            ? `radial-gradient(420px circle at ${coords.x}px ${coords.y}px, rgba(99, 102, 241, 0.14), transparent 55%)`
            : undefined,
        }}
      />
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}
