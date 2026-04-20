'use client';
import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import styles from './LoadingScreen.module.css';

const TECHS = [
  'SQL', 
  'PYTHON', 
  'ETL / ELT',
  'DATA MODELING',
  'SNOWFLAKE', 
  'DATABRICKS', 
  'DBT', 
  'AIRFLOW', 
  'DATA GOVERNANCE',
  'LOOKER',
  'TABLEAU',
  'POWER BI', 
  'ANALYTICS ENGINEERING',
  'MACHINE LEARNING',
  'DATA SCIENCE'
];

export function LoadingScreen({ onComplete }: { onComplete: () => void }) {
  const [activeIndex, setActiveIndex] = useState(-1);
  const [showBloom, setShowBloom] = useState(false);

  const positions = useMemo(() => TECHS.map((_, i) => ({
    y: 20 + (i * (80 / TECHS.length))
  })), []);

  useEffect(() => {
    document.body.classList.add('loading-active');

    const interval = setInterval(() => {
      setActiveIndex(prev => {
        if (prev >= TECHS.length - 1) {
          clearInterval(interval);
          // Final cinematic sequence
          setTimeout(() => setShowBloom(true), 500);
          setTimeout(onComplete, 1000);
          return prev;
        }
        return prev + 1;
      });
    }, 300); // Fine-tuned to 300ms for a slightly faster feel

    return () => {
      document.body.classList.remove('loading-active');
      clearInterval(interval);
    };
  }, [onComplete]);

  // Cinematic Camera Pan offset
  const containerX = useMemo(() => {
    if (activeIndex < 0) return 0;
    const gap = 40;
    const barWidth = 2;
    // Center the current active bar
    return -(activeIndex * (gap + barWidth));
  }, [activeIndex]);

  return (
    <AnimatePresence>
      <motion.div 
        className={styles.loadingContainer}
        exit={{ opacity: 0 }}
      >
        <div 
          className={styles.staircaseContainer}
          style={{ transform: `translateX(calc(20vw + ${containerX}px))` }}
        >
          {TECHS.map((tech, index) => (
            <motion.div
              key={tech}
              className={styles.bar}
              initial={{ height: 0, opacity: 0 }}
              animate={index <= activeIndex ? { 
                height: `${positions[index].y}%`, 
                opacity: 1 
              } : { 
                height: 0, 
                opacity: 0 
              }}
              transition={{ 
                height: { duration: 0.4, ease: [0.16, 1, 0.3, 1] },
                opacity: { duration: 0.4 }
              }}
            >
              <AnimatePresence>
                {index === activeIndex && (
                  <motion.div
                    className={styles.techLabel}
                    initial={{ opacity: 0, clipPath: 'inset(0 100% 0 0)' }}
                    animate={{ 
                      opacity: 1, 
                      clipPath: 'inset(0 0% 0 0)',
                    }}
                    exit={{ opacity: 0.1, filter: 'blur(4px)' }}
                    transition={{ 
                      clipPath: { duration: 0.3, ease: "easeOut" },
                      opacity: { duration: 0.3 }
                    }}
                  >
                    {tech}
                  </motion.div>
                )}
                {index < activeIndex && (
                   <motion.div
                    className={styles.techLabel}
                    style={{ opacity: 0.08, filter: 'blur(2px)', fontSize: '14px', top: '-40px' }}
                  >
                    {tech}
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>

        <motion.div 
          className={styles.brand}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 0.5, x: 0 }}
          transition={{ duration: 1.5 }}
        >
          ÂNGELO PEGHIM
        </motion.div>

        {/* Final Radiant Bloom Transition */}
        {showBloom && (
          <motion.div 
            className={styles.bloomOverlay}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
          />
        )}
      </motion.div>
    </AnimatePresence>
  );
}












