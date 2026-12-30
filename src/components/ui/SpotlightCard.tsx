import type { ReactNode } from 'react';
import { useSpotlight } from '../../hooks/useSpotlight';

interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
}

export function SpotlightCard({ children, className = '', onClick }: SpotlightCardProps) {
  const { ref, handleMouseMove } = useSpotlight<HTMLDivElement>();

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onClick={onClick}
      className={`spotlight-card relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#080B14]/80 backdrop-blur-md transition-colors duration-300 hover:border-[#00F0FF]/35 ${className}`}
    >
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}
