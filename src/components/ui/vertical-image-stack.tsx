"use client";

import { useState, useCallback, useEffect, useRef } from 'react';
import { motion, type PanInfo } from 'framer-motion';
import Image, { type StaticImageData } from 'next/image';

export interface VerticalStackImage {
  id: string | number;
  src: string | StaticImageData;
  alt: string;
}

interface VerticalImageStackProps {
  images: VerticalStackImage[];
  className?: string;
  cardHeight?: number;
  cardWidth?: number;
  imageFit?: 'cover' | 'contain';
}

export function VerticalImageStack({
  images,
  className = '',
  cardHeight = 360,
  cardWidth = 240,
  imageFit = 'cover',
}: VerticalImageStackProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const lastNavigationTime = useRef(0);
  const navigationCooldown = 400;

  const navigate = useCallback((newDirection: number) => {
    const now = Date.now();
    if (now - lastNavigationTime.current < navigationCooldown) {
      return;
    }

    lastNavigationTime.current = now;

    setCurrentIndex((prev) => {
      if (newDirection > 0) {
        return prev === images.length - 1 ? 0 : prev + 1;
      }

      return prev === 0 ? images.length - 1 : prev - 1;
    });
  }, [images.length]);

  const handleDragEnd = (_event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    const threshold = 50;
    if (info.offset.y < -threshold) {
      navigate(1);
    } else if (info.offset.y > threshold) {
      navigate(-1);
    }
  };

  const handleWheel = useCallback((event: WheelEvent) => {
    if (Math.abs(event.deltaY) <= 30) {
      return;
    }

    if (event.deltaY > 0) {
      navigate(1);
    } else {
      navigate(-1);
    }
  }, [navigate]);

  useEffect(() => {
    window.addEventListener('wheel', handleWheel, { passive: true });
    return () => window.removeEventListener('wheel', handleWheel);
  }, [handleWheel]);

  const getCardStyle = (index: number) => {
    const total = images.length;
    let diff = index - currentIndex;
    if (diff > total / 2) diff -= total;
    if (diff < -total / 2) diff += total;

    if (diff === 0) {
      return { y: 0, scale: 1, opacity: 1, zIndex: 5, rotateX: 0 };
    }
    if (diff === -1) {
      return { y: -108, scale: 0.86, opacity: 0.58, zIndex: 4, rotateX: 8 };
    }
    if (diff === -2) {
      return { y: -196, scale: 0.74, opacity: 0.25, zIndex: 3, rotateX: 15 };
    }
    if (diff === 1) {
      return { y: 108, scale: 0.86, opacity: 0.58, zIndex: 4, rotateX: -8 };
    }
    if (diff === 2) {
      return { y: 196, scale: 0.74, opacity: 0.25, zIndex: 3, rotateX: -15 };
    }

    return {
      y: diff > 0 ? 280 : -280,
      scale: 0.64,
      opacity: 0,
      zIndex: 0,
      rotateX: diff > 0 ? -20 : 20,
    };
  };

  const isVisible = (index: number) => {
    const total = images.length;
    let diff = index - currentIndex;
    if (diff > total / 2) diff -= total;
    if (diff < -total / 2) diff += total;
    return Math.abs(diff) <= 2;
  };

  return (
    <div className={`relative flex w-full items-center justify-center overflow-hidden ${className}`.trim()}>
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-300/[0.04] blur-3xl" />
      </div>

      <div
        className="relative flex items-center justify-center"
        style={{ height: `${cardHeight + 140}px`, width: `${cardWidth + 96}px`, perspective: '1200px' }}
      >
        {images.map((image, index) => {
          if (!isVisible(index)) return null;
          const style = getCardStyle(index);
          const isCurrent = index === currentIndex;

          return (
            <motion.div
              key={image.id}
              className="absolute cursor-grab active:cursor-grabbing"
              animate={{
                y: style.y,
                scale: style.scale,
                opacity: style.opacity,
                rotateX: style.rotateX,
                zIndex: style.zIndex,
              }}
              transition={{
                type: 'spring',
                stiffness: 300,
                damping: 30,
                mass: 1,
              }}
              drag={isCurrent ? 'y' : false}
              dragConstraints={{ top: 0, bottom: 0 }}
              dragElastic={0.2}
              onDragEnd={handleDragEnd}
              style={{
                transformStyle: 'preserve-3d',
                zIndex: style.zIndex,
              }}
            >
              <div
                className="relative overflow-hidden rounded-[28px] border border-white/8 bg-[#081523] ring-1 ring-white/10"
                style={{
                  height: `${cardHeight}px`,
                  width: `${cardWidth}px`,
                  boxShadow: isCurrent
                    ? '0 25px 50px -12px rgba(0, 0, 0, 0.24), 0 0 0 1px rgba(255,255,255,0.05)'
                    : '0 10px 30px -10px rgba(0, 0, 0, 0.18)',
                }}
              >
                <div className="absolute inset-0 z-[1] rounded-[28px] bg-gradient-to-b from-white/10 via-transparent to-transparent" />
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  className={imageFit === 'contain' ? 'h-full w-full object-contain p-3' : 'h-full w-full object-cover'}
                  draggable={false}
                  priority={isCurrent}
                  sizes={`${cardWidth}px`}
                />
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
