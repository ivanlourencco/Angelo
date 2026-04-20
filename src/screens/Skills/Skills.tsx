'use client';

import React from 'react';
import { motion } from 'framer-motion';
import Marquee from 'react-fast-marquee';
import {
  BarChart3,
  BrainCircuit,
  Cloud,
  Database,
  FlaskConical,
  GitBranch,
  LayoutDashboard,
  LineChart,
  Network,
  Search,
  ShieldCheck,
  TableProperties,
  Workflow
} from 'lucide-react';
import { FaPython } from 'react-icons/fa';
import { SiDatabricks } from 'react-icons/si';
import { useTranslation } from 'react-i18next';
import styles from './Skills.module.css';
import { SkillBar } from '@/components/SkillBar/SkillBar';

const allSkills = [
  { name: 'Advanced SQL', icon: <Database color="#7bc3ff" /> },
  { name: 'Python', icon: <FaPython color="#3776AB" /> },
  { name: 'Power BI', icon: <BarChart3 color="#f4c430" /> },
  { name: 'Snowflake', icon: <Cloud color="#8bdcff" /> },
  { name: 'DBT', icon: <GitBranch color="#ff7a59" /> },
  { name: 'ETL / ELT', icon: <Workflow color="#9b8cff" /> },
  { name: 'Data Modeling', icon: <Network color="#78d0ff" /> },
  { name: 'Azure Databricks', icon: <SiDatabricks color="#ff5a36" /> },
  { name: 'Tableau', icon: <LayoutDashboard color="#6cb4ff" /> },
  { name: 'Looker', icon: <Search color="#b29cff" /> },
  { name: 'Redshift', icon: <Database color="#86a9ff" /> },
  { name: 'Excel', icon: <TableProperties color="#53d399" /> },
  { name: 'A/B Tests', icon: <FlaskConical color="#ff9ac5" /> },
  { name: 'Product Analytics', icon: <LineChart color="#83e4ff" /> },
  { name: 'Data Governance', icon: <ShieldCheck color="#7ef0c3" /> },
  { name: 'Data Architecture', icon: <BrainCircuit color="#9cc4ff" /> }
];

const firstRow = allSkills.slice(0, Math.ceil(allSkills.length / 2));
const secondRow = allSkills.slice(Math.ceil(allSkills.length / 2));

interface SkillEntry {
  name: string;
  percentage: number;
}

export function Skills() {
  const { t } = useTranslation();
  const hardSkills = t('skills.hardSkills', { returnObjects: true }) as SkillEntry[];
  const backendSkills = t('skills.backendSkills', { returnObjects: true }) as SkillEntry[];

  return (
    <section id="skills" className={styles.skillsSection}>
      <motion.h2 
        className={styles.title}
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: "-100px" }}
      >
        {t('skills.title')}
      </motion.h2>

      <div className={styles.doubleMarquee}>
        <Marquee 
          gradient={false} 
          speed={85} 
          pauseOnHover={true}
          className={styles.marqueeRow}
        >
          {firstRow.map((skill, idx) => (
            <div key={idx} className={styles.skillTag}>
              {skill.icon}
              <span>{skill.name}</span>
            </div>
          ))}
        </Marquee>

        <Marquee 
          gradient={false} 
          speed={70} 
          pauseOnHover={true}
          direction="left"
          className={styles.marqueeRow}
        >
          {secondRow.map((skill, idx) => (
            <div key={idx} className={styles.skillTag}>
              {skill.icon}
              <span>{skill.name}</span>
            </div>
          ))}
        </Marquee>
      </div>

      <div className={styles.skillsGrid}>
        <div>
          <h3 style={{ marginBottom: '24px', color: 'var(--primary)' }}>{t('skills.frontendArchitecture')}</h3>
          {hardSkills.map((skill, idx) => (
            <SkillBar key={idx} name={skill.name} percentage={skill.percentage} />
          ))}
        </div>
        <div>
          <h3 style={{ marginBottom: '24px', color: 'var(--primary)' }}>{t('skills.backendQuality')}</h3>
          {backendSkills.map((skill, idx) => (
            <SkillBar key={idx} name={skill.name} percentage={skill.percentage} />
          ))}
        </div>
      </div>
    </section>
  );
}
