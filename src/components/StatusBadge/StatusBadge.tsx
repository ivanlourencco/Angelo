import React from 'react';
import styles from './StatusBadge.module.css';

interface StatusBadgeProps {
  text?: string;
}

export function StatusBadge({ text = "Disponível para propostas" }: StatusBadgeProps) {
  return (
    <div className={styles.badge}>
      <span className={styles.dot}></span>
      <span className={styles.badgeText}>{text}</span>
    </div>
  );
}
