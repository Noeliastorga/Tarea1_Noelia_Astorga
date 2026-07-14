import { useState, useRef, useEffect } from 'react';
import { useTranslation } from 'react-i18next';

export default function LanguageSwitcher() {
  const { i18n, t } = useTranslation();
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const currentLang = i18n.language?.startsWith('en') ? 'en' : 'es';

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    if (open) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [open]);

  const switchLanguage = (lang: string) => {
    i18n.changeLanguage(lang);
    setOpen(false);
  };

  return (
    <div ref={containerRef} className="relative">
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-1.5 text-sm font-medium text-foreground-700 hover:text-primary-500 transition-colors cursor-pointer whitespace-nowrap"
        aria-label={t('nav.idioma')}
      >
        <div className="w-5 h-5 flex items-center justify-center">
          <i className="ri-global-line"></i>
        </div>
        <span>{currentLang === 'en' ? 'EN' : 'ES'}</span>
        <div className="w-4 h-4 flex items-center justify-center">
          <i className={`text-xs transition-transform ${open ? 'rotate-180' : ''} ri-arrow-down-s-line`}></i>
        </div>
      </button>

      {open && (
        <div className="absolute right-0 top-full mt-2 w-44 bg-background-50 border border-background-200/70 rounded-lg shadow-sm py-1 z-50">
          <div className="px-3 py-2 text-[10px] font-semibold text-foreground-400 uppercase tracking-wider">
            {t('language.title')}
          </div>
          <button
            onClick={() => switchLanguage('es')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 text-sm transition-colors cursor-pointer ${
              currentLang === 'es'
                ? 'text-primary-600 bg-primary-50 font-medium'
                : 'text-foreground-700 hover:bg-background-100'
            }`}
          >
            <span className="text-base">🇪🇸</span>
            {t('language.spanish')}
            {currentLang === 'es' && (
              <div className="w-4 h-4 flex items-center justify-center ml-auto">
                <i className="ri-check-line text-primary-500"></i>
              </div>
            )}
          </button>
          <button
            onClick={() => switchLanguage('en')}
            className={`w-full flex items-center gap-3 px-3 py-2.5 text-sm transition-colors cursor-pointer ${
              currentLang === 'en'
                ? 'text-primary-600 bg-primary-50 font-medium'
                : 'text-foreground-700 hover:bg-background-100'
            }`}
          >
            <span className="text-base">🇺🇸</span>
            {t('language.english')}
            {currentLang === 'en' && (
              <div className="w-4 h-4 flex items-center justify-center ml-auto">
                <i className="ri-check-line text-primary-500"></i>
              </div>
            )}
          </button>
        </div>
      )}
    </div>
  );
}