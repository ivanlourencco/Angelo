'use client';
import React from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import { useTranslation } from 'react-i18next';
import styles from './Experience.module.css';
import { TimelineItem } from '@/components/TimelineItem/TimelineItem';
import beesLogo from '@/assets/images/bees.png';
import cpflLogo from '@/assets/images/cpfl.png';

interface ExperienceEntry {
  title: string;
  company: string;
  date: string;
  bullets: string[];
  companyKey?: 'anp' | 'bees' | 'cpfl';
}

export function Experience() {
  const { t } = useTranslation();
  const experiences = t('experience.items', { returnObjects: true }) as ExperienceEntry[];

  const renderAvatar = (companyKey?: ExperienceEntry['companyKey']) => {
    if (companyKey === 'bees') {
      return <Image src={beesLogo} alt="BEES logo" width={52} height={52} style={{ objectFit: 'cover' }} />;
    }

    if (companyKey === 'cpfl') {
      return (
        <Image
          src={cpflLogo}
          alt="CPFL logo"
          width={52}
          height={52}
          className={styles.cpflLogo}
          style={{ objectFit: 'cover' }}
        />
      );
    }

    return <span className={styles.initialsAvatar}>ANP</span>;
  };

  return (
    <section id="experience" className={styles.experienceSection}>
      <motion.h2 
        className={styles.title}
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: "-100px" }}
      >
        {t('experience.title')}
      </motion.h2>

      <div className={styles.timelineContainer}>
        {experiences.map((exp, index) => (
          <TimelineItem 
            key={index}
            title={exp.title}
            subtitle={exp.company}
            date={exp.date}
            avatar={renderAvatar(exp.companyKey)}
            description={(
              <ul>
                {exp.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            )}
          />
        ))}
      </div>
    </section>
  );
}
