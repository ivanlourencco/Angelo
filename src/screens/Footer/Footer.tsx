'use client';
import React from 'react';
import { FaWhatsapp, FaLinkedin, FaEnvelope } from 'react-icons/fa';
import { useTranslation } from 'react-i18next';
import styles from './Footer.module.css';

export function Footer() {
  const { t } = useTranslation();

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer id="contato" className={styles.footerContainer}>
      <div className={styles.footerGrid}>
        
        {/* Coluna 1: Logo e Descrição */}
        <div className={styles.logoColumn}>
          <span className={styles.logo}>Angelo Peghim</span>
          <p className={styles.subtitle}>
            {t('footer.subtitle')}
          </p>
          <div className={styles.socialRow}>
            <a
              href="https://wa.me/5519993220731"
              target="_blank"
              rel="noreferrer"
              className={styles.socialIconLink}
              aria-label="WhatsApp"
            >
              <FaWhatsapp size={18} />
            </a>
            <a
              href="https://www.linkedin.com/in/angelopeghim/"
              target="_blank"
              rel="noreferrer"
              className={styles.socialIconLink}
              aria-label="LinkedIn"
            >
              <FaLinkedin size={18} />
            </a>
            <a
              href="mailto:angelo.npeghim@gmail.com"
              className={styles.socialIconLink}
              aria-label="E-mail"
            >
              <FaEnvelope size={18} />
            </a>
          </div>
        </div>

        {/* Coluna 2: Navegação */}
        <div className={styles.navColumn}>
          <h4 className={styles.title}>{t('footer.navigation')}</h4>
          <div className={styles.linkList}>
            <a href="#about" onClick={(e) => { e.preventDefault(); scrollTo('about'); }} className={styles.navLink}>{t('navbar.journey')}</a>
            <a href="#skills" onClick={(e) => { e.preventDefault(); scrollTo('skills'); }} className={styles.navLink}>{t('navbar.skills')}</a>
            <a href="#cursos" onClick={(e) => { e.preventDefault(); scrollTo('cursos'); }} className={styles.navLink}>{t('navbar.courses')}</a>
            <a href="#contato" onClick={(e) => { e.preventDefault(); scrollTo('contato'); }} className={styles.navLink}>{t('navbar.contact')}</a>
          </div>
        </div>

        {/* Coluna 3: Contatos Diretos */}
        <div className={styles.contactColumn}>
          <h4 className={styles.title}>{t('footer.contactTitle')}</h4>
          <div className={styles.linkList}>
            <a href="https://wa.me/5519993220731" target="_blank" rel="noreferrer" className={styles.contactLink}>
              <FaWhatsapp size={18} /> (19) 99322-0731
            </a>
            <a href="https://www.linkedin.com/in/angelopeghim/" target="_blank" rel="noreferrer" className={styles.contactLink}>
              <FaLinkedin size={18} /> LinkedIn: /angelopeghim
            </a>
            <a href="mailto:angelo.npeghim@gmail.com" className={styles.contactLink}>
              <FaEnvelope size={18} /> angelo.npeghim@gmail.com
            </a>
          </div>
        </div>

      </div>
    </footer>
  );
}
