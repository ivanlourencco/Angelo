"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

function FloatingPaths({ position }: { position: number }) {
  const paths = Array.from({ length: 36 }, (_, index) => ({
    id: index,
    d: `M-${380 - index * 5 * position} -${189 + index * 6}C-${
      380 - index * 5 * position
    } -${189 + index * 6} -${312 - index * 5 * position} ${216 - index * 6} ${
      152 - index * 5 * position
    } ${343 - index * 6}C${616 - index * 5 * position} ${470 - index * 6} ${
      684 - index * 5 * position
    } ${875 - index * 6} ${684 - index * 5 * position} ${875 - index * 6}`,
    width: 0.5 + index * 0.03,
    opacity: 0.06 + index * 0.012,
    duration: 18 + index * 0.35,
  }));

  return (
    <div className="absolute inset-0 pointer-events-none">
      <svg className="h-full w-full" viewBox="0 0 696 316" fill="none" aria-hidden="true">
        {paths.map((path) => (
          <motion.path
            key={`${position}-${path.id}`}
            d={path.d}
            stroke="currentColor"
            strokeWidth={path.width}
            strokeOpacity={path.opacity}
            initial={{ pathLength: 0.25, opacity: path.opacity * 0.65 }}
            animate={{
              pathLength: 1,
              opacity: [path.opacity * 0.55, path.opacity, path.opacity * 0.55],
              pathOffset: [0, 1, 0],
            }}
            transition={{
              duration: path.duration,
              repeat: Number.POSITIVE_INFINITY,
              ease: 'linear',
            }}
          />
        ))}
      </svg>
    </div>
  );
}

interface BackgroundPathsProps {
  className?: string;
  pathClassName?: string;
}

export function BackgroundPaths({ className, pathClassName }: BackgroundPathsProps) {
  return (
    <div className={cn('absolute inset-0 overflow-hidden pointer-events-none', className)}>
      <div
        className={cn(
          'absolute inset-0 text-cyan-300/60',
          pathClassName
        )}
      >
        <FloatingPaths position={1} />
        <FloatingPaths position={-1} />
      </div>

      <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-[#06111c] via-[#06111c]/82 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#06111c] via-[#06111c]/78 to-transparent" />
      <div className="absolute left-1/2 top-[18%] h-40 w-[46rem] -translate-x-1/2 rounded-full bg-cyan-400/10 blur-3xl" />
      <div className="absolute left-1/2 top-[56%] h-48 w-[56rem] -translate-x-1/2 rounded-full bg-cyan-300/8 blur-3xl" />
    </div>
  );
}
