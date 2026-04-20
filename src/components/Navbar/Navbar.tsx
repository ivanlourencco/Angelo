'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { FaWhatsapp } from 'react-icons/fa';
import { Menu, X } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import styles from './Navbar.module.css';
import angeloImg from '@/assets/images/angelo2.png';
import { LanguageSwitcher } from '@/components/LanguageSwitcher/LanguageSwitcher';

export function Navbar() {
  const { t } = useTranslation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollTo = (id: string) => {
    setIsMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className={styles.navbarContainer}>
      <div className={styles.profileAnchor}>
        <div className={styles.avatar}>
          <Image
            src={angeloImg}
            alt="Angelo"
            width={34}
            height={34}
            style={{ objectFit: 'cover' }}
          />
        </div>
      </div>

      <nav className={styles.navGroup}>
        <div className={styles.navLinks}>
          <a href="#inicio" onClick={(e) => { e.preventDefault(); scrollTo('inicio'); }} className={styles.navLink}>{t('navbar.home')}</a>
          <a href="#about" onClick={(e) => { e.preventDefault(); scrollTo('about'); }} className={styles.navLink}>{t('navbar.journey')}</a>
          <a href="#skills" onClick={(e) => { e.preventDefault(); scrollTo('skills'); }} className={styles.navLink}>{t('navbar.skills')}</a>
          <a href="#cursos" onClick={(e) => { e.preventDefault(); scrollTo('cursos'); }} className={styles.navLink}>{t('navbar.courses')}</a>
          <a href="#contato" onClick={(e) => { e.preventDefault(); scrollTo('contato'); }} className={styles.navLink}>{t('navbar.contact')}</a>
        </div>
      </nav>

      <div className={styles.actionCluster}>
        <div className={styles.utilityGroup}>
          <LanguageSwitcher />
        </div>

        <a href="https://wa.me/5519993220731" target="_blank" rel="noreferrer" className={styles.ctaLink}>
          {t('navbar.letsTalk')} <span style={{ fontSize: '16px', lineHeight: 1 }}>↗</span>
        </a>

        <button
          className={styles.menuToggle}
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Toggle menu"
        >
          {isMenuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      <div className={`${styles.mobilePanel} ${isMenuOpen ? styles.mobilePanelOpen : ''}`}>
        <a href="#inicio" onClick={(e) => { e.preventDefault(); scrollTo('inicio'); }} className={styles.mobileLink}>{t('navbar.home')}</a>
        <a href="#about" onClick={(e) => { e.preventDefault(); scrollTo('about'); }} className={styles.mobileLink}>{t('navbar.journey')}</a>
        <a href="#skills" onClick={(e) => { e.preventDefault(); scrollTo('skills'); }} className={styles.mobileLink}>{t('navbar.skills')}</a>
        <a href="#cursos" onClick={(e) => { e.preventDefault(); scrollTo('cursos'); }} className={styles.mobileLink}>{t('navbar.courses')}</a>
        <a href="#contato" onClick={(e) => { e.preventDefault(); scrollTo('contato'); }} className={styles.mobileLink}>{t('navbar.contact')}</a>
        <a href="https://wa.me/5519993220731" target="_blank" rel="noreferrer" className={styles.mobileLink}>
          <FaWhatsapp size={16} /> WhatsApp
        </a>
      </div>
    </div>
  );
}
