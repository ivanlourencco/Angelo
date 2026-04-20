'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

export function LampContainer({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const pageBackgroundStyle = { background: 'var(--page-background-solid)' };

  return (
    <div
      className={cn(
        'relative z-0 flex min-h-screen w-full flex-col items-center justify-center overflow-hidden rounded-md',
        className,
      )}
      style={pageBackgroundStyle}
    >
      <div className="relative isolate z-0 flex w-full flex-1 scale-y-125 items-center justify-center">
        <motion.div
          initial={{ opacity: 0.5, width: '22rem' }}
          whileInView={{ opacity: 1, width: '44rem' }}
          transition={{
            delay: 0.3,
            duration: 0.8,
            ease: 'easeInOut',
          }}
          style={{
            backgroundImage:
              'conic-gradient(var(--conic-position), var(--tw-gradient-stops))',
          }}
          className="absolute inset-auto right-1/2 h-64 w-[44rem] overflow-visible bg-gradient-conic from-cyan-500 via-transparent to-transparent text-white [--conic-position:from_70deg_at_center_top]"
        >
          <div
            className="absolute bottom-0 left-0 z-20 h-44 w-full [mask-image:linear-gradient(to_top,white,transparent)]"
            style={pageBackgroundStyle}
          />
          <div
            className="absolute bottom-0 left-0 z-20 h-full w-44 [mask-image:linear-gradient(to_right,white,transparent)]"
            style={pageBackgroundStyle}
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0.5, width: '22rem' }}
          whileInView={{ opacity: 1, width: '44rem' }}
          transition={{
            delay: 0.3,
            duration: 0.8,
            ease: 'easeInOut',
          }}
          style={{
            backgroundImage:
              'conic-gradient(var(--conic-position), var(--tw-gradient-stops))',
          }}
          className="absolute inset-auto left-1/2 h-64 w-[44rem] bg-gradient-conic from-transparent via-transparent to-cyan-500 text-white [--conic-position:from_290deg_at_center_top]"
        >
          <div
            className="absolute bottom-0 right-0 z-20 h-full w-44 [mask-image:linear-gradient(to_left,white,transparent)]"
            style={pageBackgroundStyle}
          />
          <div
            className="absolute bottom-0 right-0 z-20 h-44 w-full [mask-image:linear-gradient(to_top,white,transparent)]"
            style={pageBackgroundStyle}
          />
        </motion.div>

        <div
          className="absolute top-1/2 h-48 w-full translate-y-12 scale-x-150 blur-2xl"
          style={pageBackgroundStyle}
        />
        <div className="absolute top-1/2 z-50 h-48 w-full bg-transparent opacity-10 backdrop-blur-md" />
        <div className="absolute inset-auto z-50 h-40 w-[42rem] -translate-y-1/2 rounded-full bg-cyan-500 opacity-55 blur-3xl" />

        <motion.div
          initial={{ width: '12rem' }}
          whileInView={{ width: '24rem' }}
          transition={{
            delay: 0.3,
            duration: 0.8,
            ease: 'easeInOut',
          }}
          className="absolute inset-auto z-30 h-40 w-96 -translate-y-[6rem] rounded-full bg-cyan-400 blur-2xl"
        />

        <motion.div
          initial={{ width: '24rem' }}
          whileInView={{ width: '76rem' }}
          transition={{
            delay: 0.3,
            duration: 0.8,
            ease: 'easeInOut',
          }}
          className="absolute inset-auto z-50 h-0.5 w-[76rem] -translate-y-[7rem] bg-cyan-400"
        />

        <div
          className="absolute inset-auto z-40 h-44 w-full -translate-y-[12.5rem]"
          style={pageBackgroundStyle}
        />
      </div>

      <div className="relative z-50 flex -translate-y-80 flex-col items-center px-5">
        {children}
      </div>
    </div>
  );
}
