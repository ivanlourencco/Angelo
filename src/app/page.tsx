'use client';

import React, { useState } from 'react';
import { Hero } from '@/screens/Hero/Hero';
import { About } from '@/screens/About/About';
import { Experience } from '@/screens/Experience/Experience';
import { Courses } from '@/screens/Courses/Courses';
import { Skills } from '@/screens/Skills/Skills';
import { Footer } from '@/screens/Footer/Footer';
import { LoadingScreen } from '@/screens/LoadingScreen/LoadingScreen';
import { NeuralBackground } from '@/components/NeuralBackground/NeuralBackground';
import styles from './page.module.css';

export default function Home() {
  const [loading, setLoading] = useState(true);

  return (
    <>
      {loading ? (
        <LoadingScreen onComplete={() => setLoading(false)} />
      ) : (
        <div className={styles.contentWrapper}>
          <Hero />
          <div className={styles.afterHeroSection}>
            <About />
          </div>
          <div className={styles.neuralSection}>
            <NeuralBackground speedMultiplier={1.75} />
            <div className={styles.neuralContent}>
              <Experience />
              <Courses />
              <Skills />
              <div className={styles.footerWrap}>
                <Footer />
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
