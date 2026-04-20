'use client';

import React from 'react';
import { useTranslation } from 'react-i18next';
import styles from './LanguageSwitcher.module.css';
import { LANGUAGE_STORAGE_KEY, languageOptions, type AppLanguage } from '@/i18n/resources';

export function LanguageSwitcher() {
  const { i18n } = useTranslation();

  const currentLanguage = languageOptions.some(({ code }) => code === i18n.language)
    ? (i18n.language as AppLanguage)
    : ((i18n.language || 'pt').slice(0, 2) as AppLanguage);

  const handleLanguageChange = (language: AppLanguage) => {
    window.localStorage.setItem(LANGUAGE_STORAGE_KEY, language);
    void i18n.changeLanguage(language);
  };

  return (
    <div className={styles.switcher} aria-label="Language selector">
      {languageOptions.map(({ code, label }) => (
        <button
          key={code}
          type="button"
          className={`${styles.button} ${currentLanguage === code ? styles.active : ''}`}
          onClick={() => handleLanguageChange(code)}
          aria-pressed={currentLanguage === code}
        >
          {label}
        </button>
      ))}
    </div>
  );
}
