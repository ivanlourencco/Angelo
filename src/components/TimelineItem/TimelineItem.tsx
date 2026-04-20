'use client';
import React from 'react';
import { motion } from 'framer-motion';
import { GlowCard } from '@/components/ui/spotlight-card';
import styles from './TimelineItem.module.css';

interface TimelineItemProps {
  title: string;
  subtitle: string;
  date: string;
  description: React.ReactNode;
  avatar?: React.ReactNode;
}

export function TimelineItem({ title, subtitle, date, description, avatar }: TimelineItemProps) {
  return (
    <motion.div 
      className={styles.timelineItem}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5 }}
    >
      <div className={styles.dot} />
      <GlowCard className={styles.glowCard} glowColor="blue" customSize>
        <div className={styles.content}>
          <div className={styles.header}>
            <div className={styles.headerMain}>
              {avatar ? <div className={styles.avatarWrap}>{avatar}</div> : null}
              <div>
                <h3 className={styles.title}>{title}</h3>
                <div className={styles.company}>{subtitle}</div>
              </div>
            </div>
            <div className={styles.date}>{date}</div>
          </div>
          <div className={styles.description}>
            {description}
          </div>
        </div>
      </GlowCard>
    </motion.div>
  );
}
