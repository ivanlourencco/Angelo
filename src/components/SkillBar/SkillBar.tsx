'use client';
import React from 'react';
import { motion } from 'framer-motion';
import { Star } from 'lucide-react';
import styles from './SkillBar.module.css';

interface SkillBarProps {
  name: string;
  percentage: number;
}

export function SkillBar({ name, percentage }: SkillBarProps) {
  const rating = Math.max(0, Math.min(10, Math.round(percentage / 10)));

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <span className={styles.name}>{name}</span>
        <span className={styles.rating}>{rating}/10</span>
      </div>
      <div className={styles.stars} aria-label={`${rating} de 10 estrelas`}>
        {Array.from({ length: 10 }, (_, index) => {
          const filled = index < rating;

          return (
            <motion.span
              key={`${name}-${index}`}
              className={styles.starWrap}
              initial={{ opacity: 0, scale: 0.7, y: 8 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true, margin: '-20px' }}
              transition={{
                duration: 0.45,
                ease: 'easeOut',
                delay: index * 0.04,
              }}
            >
              <Star
                className={filled ? styles.starFilled : styles.starEmpty}
                fill={filled ? 'currentColor' : 'none'}
                strokeWidth={1.8}
              />
            </motion.span>
          );
        })}
      </div>
    </div>
  );
}
