'use client';
import React from 'react';
import { motion } from 'framer-motion';
import { Trans, useTranslation } from 'react-i18next';
import { BackgroundPaths } from '@/components/ui/background-paths';
import styles from './About.module.css';

export function About() {
  const { t } = useTranslation();

  return (
    <section id="about" className={styles.aboutSection}>
      <BackgroundPaths className={styles.backgroundLayer} pathClassName={styles.pathTone} />

      <div className={styles.contentShell}>
        <motion.h2
          className={styles.title}
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
        >
          {t('about.title')}
        </motion.h2>

        <div className={styles.content}>
          <motion.div
            className={styles.text}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
          >
            <p>
              <Trans
                i18nKey="about.paragraph1"
                components={{ highlight: <span className={styles.highlight} /> }}
              />
            </p>
            <p>
              <Trans
                i18nKey="about.paragraph2"
                components={{ highlight: <span className={styles.highlight} /> }}
              />
            </p>
            <p>
              {t('about.paragraph3')}
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
