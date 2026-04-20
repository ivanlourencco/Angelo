'use client';
import React, { useEffect, useRef, useState } from 'react';
import dynamic from 'next/dynamic';
import type { GlobeMethods } from 'react-globe.gl';
import { CAMPINAS_FOCUS_EVENT } from '@/lib/campinasFocus';

const Globe = dynamic(() => import('react-globe.gl'), { ssr: false });

const DEFAULT_VIEW = { lat: -22.9099, lng: -47.0626, altitude: 2.5 };
const FOCUS_VIEW = { lat: -22.9099, lng: -47.0626, altitude: 1.5 };
const INITIAL_ANIMATION_MS = 2000;
const FOCUS_ANIMATION_MS = 1500;
const RESET_DELAY_MS = 3000;

export function EarthGlobe() {
  const globeEl = useRef<GlobeMethods | undefined>(undefined);
  const initTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const resetTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [isFocused, setIsFocused] = useState(false);
  const [dimensions, setDimensions] = useState({ width: 600, height: 600 });

  useEffect(() => {
    const updateSize = () => {
      const isMobile = window.innerWidth <= 768;
      const size = isMobile ? 360 : 600;
      setDimensions({ width: size, height: size });
    };

    updateSize();
    window.addEventListener('resize', updateSize);
    return () => window.removeEventListener('resize', updateSize);
  }, []);

  useEffect(() => {
    initTimeoutRef.current = setTimeout(() => {
      if (globeEl.current) {
// ... existing logic ...
        globeEl.current.pointOfView(DEFAULT_VIEW, INITIAL_ANIMATION_MS);
      }
    }, 100);

    return () => {
      if (initTimeoutRef.current) {
        clearTimeout(initTimeoutRef.current);
      }
    };
  }, []);

  useEffect(() => {
    const handleCampinasFocus = () => {
      if (!globeEl.current) return;
      globeEl.current.pointOfView(FOCUS_VIEW, FOCUS_ANIMATION_MS);
      setIsFocused(true);

      if (resetTimeoutRef.current) clearTimeout(resetTimeoutRef.current);
      resetTimeoutRef.current = setTimeout(() => {
        globeEl.current?.pointOfView(DEFAULT_VIEW, FOCUS_ANIMATION_MS);
        setIsFocused(false);
      }, RESET_DELAY_MS);
    };

    window.addEventListener(CAMPINAS_FOCUS_EVENT, handleCampinasFocus);
    return () => window.removeEventListener(CAMPINAS_FOCUS_EVENT, handleCampinasFocus);
  }, []);

  return (
    <div
      style={{
        width: `${dimensions.width}px`,
        height: `${dimensions.height}px`,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        opacity: 0.9,
        borderRadius: '50%',
        overflow: 'hidden',
        cursor: 'default',
        transform: isFocused ? 'scale(1.05)' : 'scale(1)',
        transition: 'transform 0.45s ease',
        willChange: 'transform',
        filter: 'grayscale(1) saturate(0) brightness(0.92) contrast(1.05)',
        pointerEvents: 'none',
        touchAction: 'auto'
      }}
    >
      <Globe
        ref={globeEl}
        globeImageUrl="//unpkg.com/three-globe/example/img/earth-blue-marble.jpg"
        backgroundColor="rgba(0,0,0,0)"
        width={dimensions.width}
        height={dimensions.height}
        showAtmosphere={false}
        ringsData={[{
          lat: -22.9099,
          lng: -47.0626,
          maxR: 15,
          propagationSpeed: 2,
          repeatPeriod: 1400
        }]}
        ringColor={() => '#8a8a8a'}
        ringMaxRadius="maxR"
        ringPropagationSpeed="propagationSpeed"
        ringRepeatPeriod="repeatPeriod"
        atmosphereColor="#aaaaaa"
        atmosphereAltitude={0.15}
      />
    </div>
  );
}
