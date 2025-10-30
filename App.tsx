import React, { useState, useCallback, useMemo } from 'react';
import { translations } from './constants/translations';
import LanguageToggle from './components/LanguageToggle';
import Confetti from './components/Confetti';
import { CopyIcon, ResetIcon, CheckIcon } from './components/Icons';

type Language = 'vi' | 'en';

const App: React.FC = () => {
  const [minVal, setMinVal] = useState<string>('1');
  const [maxVal, setMaxVal] = useState<string>('100');
  const [luckyNumber, setLuckyNumber] = useState<number | null>(null);
  const [language, setLanguage] = useState<Language>('vi');
  const [history, setHistory] = useState<number[]>([]);
  
  const [isShaking, setIsShaking] = useState<boolean>(false);
  const [showConfetti, setShowConfetti] = useState<boolean>(false);
  const [copied, setCopied] = useState<boolean>(false);

  const t = useCallback((key: keyof typeof translations.vi) => {
    return translations[language][key] || translations['en'][key];
  }, [language]);

  const handleGenerate = () => {
    setLuckyNumber(null);
    setShowConfetti(false);
    
    const min = parseInt(minVal, 10);
    const max = parseInt(maxVal, 10);

    if (isNaN(min) || isNaN(max) || min > max) {
      return;
    }
    
    const lastNumber = history.length > 0 ? history[0] : null;

    if (min === max && min === lastNumber) {
        alert(t('errorRange'));
        return;
    }

    let generatedNumber;
    do {
      generatedNumber = Math.floor(Math.random() * (max - min + 1)) + min;
    } while (min !== max && generatedNumber === lastNumber);
    
    setTimeout(() => {
        setLuckyNumber(generatedNumber);
        const newHistory = [generatedNumber, ...history].slice(0, 10);
        setHistory(newHistory);
        
        const isSpecial = generatedNumber === 69 || generatedNumber === 99 || generatedNumber % 7 === 0;
        
        if (isSpecial) {
            setIsShaking(true);
            setShowConfetti(true);
            setTimeout(() => setIsShaking(false), 300);
            setTimeout(() => setShowConfetti(false), 3000);
        }
    }, 200);
  };

  const handleCopy = () => {
    if (luckyNumber !== null) {
      navigator.clipboard.writeText(luckyNumber.toString());
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleReset = () => {
    setMinVal('1');
    setMaxVal('100');
    setLuckyNumber(null);
    setShowConfetti(false);
    setIsShaking(false);
    setCopied(false);
    setHistory([]);
  };

  const numberDisplayClass = useMemo(() => {
    let baseClass = 'font-bold text-center text-purple-700';
    if (luckyNumber !== null) {
        baseClass += ' text-7xl md:text-9xl animate-bounce-in';
    } else {
        baseClass += ' text-6xl md:text-8xl opacity-0';
    }
    if (isShaking) {
        baseClass += ' animate-shake';
    }
    return baseClass;
  }, [luckyNumber, isShaking]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-100 via-purple-100 to-violet-200 flex items-center justify-center p-4 font-sans antialiased">
      <Confetti show={showConfetti} />
      <div className="w-full max-w-md mx-auto bg-white/70 backdrop-blur-xl rounded-3xl shadow-lg p-6 md:p-8 space-y-4 relative">
        <div className="absolute top-4 right-4">
            <LanguageToggle language={language} setLanguage={setLanguage} />
        </div>
        
        <h1 className="text-3xl font-bold text-center text-purple-800 tracking-wide">{t('title')}</h1>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label htmlFor="min" className="block text-sm font-medium text-purple-700 mb-1">{t('minLabel')}</label>
            <input
              type="number"
              id="min"
              value={minVal}
              onChange={(e) => setMinVal(e.target.value)}
              className="w-full px-4 py-2 text-purple-800 bg-white/50 border-2 border-purple-200 rounded-2xl focus:ring-2 focus:ring-pink-400 focus:border-pink-400 outline-none transition-colors duration-300"
            />
          </div>
          <div>
            <label htmlFor="max" className="block text-sm font-medium text-purple-700 mb-1">{t('maxLabel')}</label>
            <input
              type="number"
              id="max"
              value={maxVal}
              onChange={(e) => setMaxVal(e.target.value)}
              className="w-full px-4 py-2 text-purple-800 bg-white/50 border-2 border-purple-200 rounded-2xl focus:ring-2 focus:ring-pink-400 focus:border-pink-400 outline-none transition-colors duration-300"
            />
          </div>
        </div>

        <div className="h-32 flex items-center justify-center">
            {luckyNumber !== null && (
                 <div className={numberDisplayClass}>
                    ✨{luckyNumber}✨
                 </div>
            )}
        </div>

        <button
          onClick={handleGenerate}
          className="w-full bg-pink-400 text-white font-bold py-4 px-6 rounded-2xl text-lg shadow-lg hover:bg-pink-500 transform hover:scale-105 active:scale-100 transition-all duration-300 ease-in-out"
        >
          {t('generateButton')}
        </button>

        <div className="flex items-center justify-center gap-4">
          <button
            onClick={handleCopy}
            disabled={luckyNumber === null}
            className={`flex items-center justify-center gap-2 w-32 py-2 px-4 rounded-xl text-sm font-semibold transition-all duration-200 ${
              luckyNumber === null 
                ? 'bg-gray-200 text-gray-400 cursor-not-allowed' 
                : copied 
                ? 'bg-green-400 text-white' 
                : 'bg-violet-400 text-white hover:bg-violet-500'
            }`}
          >
            {copied ? <CheckIcon/> : <CopyIcon />}
            {copied ? t('copiedMessage') : t('copyButton')}
          </button>
          <button
            onClick={handleReset}
            className="flex items-center justify-center gap-2 w-32 py-2 px-4 bg-purple-200 text-purple-800 rounded-xl text-sm font-semibold hover:bg-purple-300 transition-colors duration-200"
          >
            <ResetIcon />
            {t('resetButton')}
          </button>
        </div>

        <div className="pt-2 space-y-3">
            <h2 className="text-center text-sm font-bold text-purple-700 tracking-wider uppercase">{t('historyTitle')}</h2>
            {history.length > 0 ? (
                <div className="bg-purple-50 rounded-2xl p-2 flex items-center gap-3 overflow-x-auto h-[72px]">
                {history.map((num, index) => (
                    <div
                    key={`${num}-${index}`}
                    className={`flex-shrink-0 w-12 h-12 flex items-center justify-center rounded-full font-bold text-xl shadow-inner transition-all duration-300 ease-in-out ${
                        index === 0
                        ? 'bg-pink-400 text-white transform scale-110 shadow-lg'
                        : 'bg-white text-purple-600'
                    }`}
                    >
                    {num}
                    </div>
                ))}
                </div>
            ) : (
                <div className="h-[72px] flex items-center justify-center bg-purple-50 rounded-2xl">
                <p className="text-center text-sm text-purple-400 italic">{t('emptyHistory')}</p>
                </div>
            )}
        </div>
        
        <p className="text-center text-xs text-purple-500 pt-2">{t('footer')}</p>
      </div>
    </div>
  );
};

export default App;