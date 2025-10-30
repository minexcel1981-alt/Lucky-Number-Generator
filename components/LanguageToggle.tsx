
import React from 'react';

interface LanguageToggleProps {
  language: 'vi' | 'en';
  setLanguage: (lang: 'vi' | 'en') => void;
}

const LanguageToggle: React.FC<LanguageToggleProps> = ({ language, setLanguage }) => {
  const isVietnamese = language === 'vi';

  const toggleLanguage = () => {
    setLanguage(isVietnamese ? 'en' : 'vi');
  };

  return (
    <div
      onClick={toggleLanguage}
      className="relative w-20 h-10 flex items-center bg-purple-200 rounded-full p-1 cursor-pointer select-none transition-colors duration-300 ease-in-out"
    >
      <div
        className={`absolute bg-white w-10 h-8 rounded-full shadow-md transform transition-transform duration-300 ease-in-out ${
          isVietnamese ? 'translate-x-0' : 'translate-x-8'
        }`}
      ></div>
      <div className="w-full flex justify-around">
        <span className={`text-sm font-bold ${isVietnamese ? 'text-purple-700' : 'text-purple-400'}`}>VI</span>
        <span className={`text-sm font-bold ${!isVietnamese ? 'text-purple-700' : 'text-purple-400'}`}>EN</span>
      </div>
    </div>
  );
};

export default LanguageToggle;
