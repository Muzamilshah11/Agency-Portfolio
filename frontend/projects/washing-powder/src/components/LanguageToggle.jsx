import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';

const LanguageToggle = () => {
  const { language, toggleLanguage } = useLanguage();

  return (
    <button
      onClick={toggleLanguage}
      className="flex items-center space-x-2 px-3 py-2 rounded-lg bg-white/10 hover:bg-white/20 transition-colors duration-200"
      aria-label={`Switch to ${language === 'en' ? 'Urdu' : 'English'}`}
    >
      <span className="text-lg">
        {language === 'en' ? '🇵🇰' : '🇬🇧'}
      </span>
      <span className="text-sm font-medium">
        {language === 'en' ? 'اردو' : 'English'}
      </span>
    </button>
  );
};

export default LanguageToggle;
