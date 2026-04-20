'use client';
import { motion } from 'framer-motion';
import Image from 'next/image';
import { LampContainer } from '@/components/ui/lamp';
import styles from './Hero.module.css';
import angeloImg from '@/assets/images/angelo.png';

const titleContainer = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.1,
    },
  },
};

const titleItem = {
  hidden: {
    opacity: 0,
    y: -54,
    scale: 0.96,
    filter: 'blur(10px)',
  },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    filter: 'blur(0px)',
    transition: {
      duration: 0.95,
      ease: [0.16, 1, 0.3, 1] as const,
    },
  },
};

const photoAnimation = {
  hidden: {
    opacity: 0,
    y: 88,
    scale: 0.94,
    filter: 'blur(12px)',
  },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    filter: 'blur(0px)',
    transition: {
      duration: 1.05,
      delay: 0.2,
      ease: [0.16, 1, 0.3, 1] as const,
    },
  },
};

export function Hero() {
  return (
    <section id="inicio" className={styles.heroSection}>
      <div className={styles.lampLayer} aria-hidden="true">
        <LampContainer className="min-h-full rounded-none bg-transparent">
          <div />
        </LampContainer>
      </div>

      <motion.div
        className={styles.bgTypography}
        variants={titleContainer}
        initial="hidden"
        animate="show"
      >
        <motion.span
          className={styles.solidText}
          variants={titleItem}
        >
          Ângelo
        </motion.span>
        <motion.span
          className={styles.outlineText}
          variants={titleItem}
        >
          Peghim
        </motion.span>
      </motion.div>

      <div className={styles.photoContainer}>
        <motion.div
          className={styles.photoMotion}
          variants={photoAnimation}
          initial="hidden"
          animate="show"
        >
          <Image
            src={angeloImg}
            alt="Ângelo Peghim"
            className={styles.heroPhoto}
            priority
          />
        </motion.div>
      </div>
    </section>
  );
}
