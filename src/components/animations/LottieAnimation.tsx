'use client';

import { useEffect, useRef } from 'react';

interface LottieAnimationProps {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  animationData?: any;
  className?: string;
  loop?: boolean;
  autoplay?: boolean;
}

export default function LottieAnimation({
  animationData,
  className = '',
  loop = true,
  autoplay = true,
}: LottieAnimationProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Placeholder for Lottie integration
    // In production, you would use lottie-react here
    if (containerRef.current && animationData) {
      // Load and play animation
    }
  }, [animationData, loop, autoplay]);

  // Fallback animated gradient
  return (
    <div
      ref={containerRef}
      className={`relative ${className}`}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 via-purple-500/20 to-pink-500/20 animate-gradient rounded-full blur-3xl" />
      <div className="relative flex items-center justify-center h-full">
        <div className="w-32 h-32 bg-gradient-to-br from-blue-400 to-purple-600 rounded-full animate-float" />
      </div>
    </div>
  );
}

