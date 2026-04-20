'use client';
import React from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import { useTranslation } from 'react-i18next';
import { GlowCard } from '@/components/ui/spotlight-card';
import { VerticalImageStack, type VerticalStackImage } from '@/components/ui/vertical-image-stack';
import unicampImage from '@/assets/images/unicamp.png';
import descomplica1Image from '@/assets/images/descomplica1.png';
import descomplica2Image from '@/assets/images/descomplica2.png';
import alura1Image from '@/assets/certifications/alura1.png';
import alura2Image from '@/assets/certifications/alura2.png';
import alura3Image from '@/assets/certifications/alura3.png';
import alura4Image from '@/assets/certifications/alura4.png';
import alura5Image from '@/assets/certifications/alura5.png';
import alura6Image from '@/assets/certifications/alura6.png';
import alura7Image from '@/assets/certifications/alura7.png';
import alura8Image from '@/assets/certifications/alura8.png';
import alura9Image from '@/assets/certifications/alura9.png';
import alura10Image from '@/assets/certifications/alura10.png';
import alura11Image from '@/assets/certifications/alura11.png';
import alura12Image from '@/assets/certifications/alura12.png';
import alura13Image from '@/assets/certifications/alura13.png';
import alura14Image from '@/assets/certifications/alura14.png';
import alura15Image from '@/assets/certifications/alura15.png';
import alura16Image from '@/assets/certifications/alura16.png';
import alura17Image from '@/assets/certifications/alura17.png';
import alura18Image from '@/assets/certifications/alura18.png';
import alura19Image from '@/assets/certifications/alura19.png';
import alura20Image from '@/assets/certifications/alura20.png';
import alura21Image from '@/assets/certifications/alura21.png';
import alura22Image from '@/assets/certifications/alura22.png';
import alura23Image from '@/assets/certifications/alura23.png';
import alura24Image from '@/assets/certifications/alura24.png';
import styles from './Courses.module.css';

interface CourseEntry {
  title: string;
  institution: string;
  type: string;
  period?: string;
}

interface CourseAsset {
  image: typeof unicampImage;
  href: string;
}

export function Courses() {
  const { t } = useTranslation();
  const coursesData = t('courses.items', { returnObjects: true }) as CourseEntry[];
  const courseAssets: CourseAsset[] = [
    { image: unicampImage, href: unicampImage.src },
    { image: descomplica1Image, href: descomplica1Image.src },
    { image: descomplica2Image, href: descomplica2Image.src },
  ];
  const aluraBaseImages = [
    alura1Image,
    alura2Image,
    alura3Image,
    alura4Image,
    alura5Image,
    alura6Image,
    alura7Image,
    alura8Image,
    alura9Image,
    alura10Image,
    alura11Image,
    alura12Image,
    alura13Image,
    alura14Image,
    alura15Image,
    alura16Image,
    alura17Image,
    alura18Image,
    alura19Image,
    alura20Image,
    alura21Image,
    alura22Image,
    alura23Image,
    alura24Image,
  ];

  const aluraImages: VerticalStackImage[] = aluraBaseImages.slice(0, 8).map((image, index) => ({
    id: `alura-${index + 1}`,
    src: image,
    alt: 'Certificado Alura',
  }));

  return (
    <section id="cursos" className={styles.section}>
      <div className={styles.sectionHeader}>
        <motion.h2 
          className={styles.sectionTitle}
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          {t('courses.title')}
        </motion.h2>
      </div>

      <div className={styles.layout}>
        <div className={styles.cardsColumn}>
          {coursesData.map((course, index) => (
            <a
              key={index}
              href={courseAssets[index]?.href}
              target="_blank"
              rel="noreferrer"
              className={styles.cardLink}
              aria-label={`Abrir imagem ampliada de ${course.institution}`}
            >
              <motion.div
                className={styles.cardWrap}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <GlowCard className={styles.card} glowColor="blue" customSize>
                  <div className={styles.cardMedia}>
                    <div className={styles.mediaTop}>
                      <span className={styles.badge}>{course.type}</span>
                    </div>
                    <Image
                      src={courseAssets[index].image}
                      alt={course.institution}
                      fill
                      className={styles.cardImage}
                      sizes="(max-width: 768px) 100vw, 520px"
                    />
                  </div>

                  <div className={styles.cardContent}>
                    <div className={styles.meta}>
                      {course.period ? <span className={styles.period}>{course.period}</span> : null}
                    </div>
                    <h3 className={styles.courseTitle}>{course.title}</h3>
                    <span className={styles.institution}>{course.institution}</span>
                  </div>
                </GlowCard>
              </motion.div>
            </a>
          ))}
        </div>

        <motion.div
          className={styles.sidePanel}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.15 }}
        >
          <h3 className={styles.sideTitle}>Cursos</h3>
          <div className={styles.sphereWrap}>
            <VerticalImageStack
              images={aluraImages}
              cardHeight={580}
              cardWidth={580}
              imageFit="contain"
              className={styles.stack}
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
