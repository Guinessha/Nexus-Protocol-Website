'use client';
import { useEffect, useRef } from 'react';
import { useInView, useAnimation, motion } from 'motion/react';

interface AnimatedCounterProps {
  end: number;
  duration?: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
}

export default function AnimatedCounter({
  end,
  duration = 2,
  prefix = '',
  suffix = '',
  decimals = 0,
}: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });
  const controls = useAnimation();

  useEffect(() => {
    if (inView) {
      let startTime: number | null = null;
      let animationFrameId: number;

      const animate = (timestamp: number) => {
        if (!startTime) startTime = timestamp;
        const progress = Math.min((timestamp - startTime) / (duration * 1000), 1);
        
        // Easing out function
        const easeOutQuad = (t: number) => t * (2 - t);
        const currentProgress = easeOutQuad(progress);

        if (ref.current) {
          const currentValue = (end * currentProgress).toFixed(decimals);
          ref.current.textContent = `${prefix}${currentValue}${suffix}`;
        }

        if (progress < 1) {
          animationFrameId = requestAnimationFrame(animate);
        } else if (ref.current) {
           ref.current.textContent = `${prefix}${end.toFixed(decimals)}${suffix}`;
        }
      };

      animationFrameId = requestAnimationFrame(animate);

      return () => {
        if (animationFrameId) {
          cancelAnimationFrame(animationFrameId);
        }
      };
    }
  }, [end, duration, prefix, suffix, decimals, inView]);

  return <span ref={ref} className="font-space tabular-nums">{prefix}0{suffix}</span>;
}
