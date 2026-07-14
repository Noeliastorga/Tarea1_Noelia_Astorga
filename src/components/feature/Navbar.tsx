import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useAuth } from '@/contexts/AuthContext';
import LanguageSwitcher from '@/components/feature/LanguageSwitcher';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const { user, signOut } = useAuth();
  const { t } = useTranslation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isHome = location.pathname === '/';

  const handleSignOut = async () => {
    await signOut();
    setMobileMenuOpen(false);
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled || !isHome
          ? 'bg-background-50/95 backdrop-blur-md shadow-sm'
          : 'bg-transparent'
      }`}
    >
      <div className="w-full px-4 md:px-6">
        <div className="flex items-center justify-between h-16 md:h-18">
          <Link to="/" className="flex items-center gap-2 whitespace-nowrap">
            <span className="font-heading text-xl md:text-2xl font-bold text-foreground-950">
              Viaja<span className="text-primary-500">Plan</span>
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            <Link
              to="/destinos"
              className="text-sm font-medium text-foreground-700 hover:text-primary-500 transition-colors cursor-pointer whitespace-nowrap"
            >
              {t('nav.destinos')}
            </Link>
            <Link
              to="/como-funciona"
              className="text-sm font-medium text-foreground-700 hover:text-primary-500 transition-colors cursor-pointer whitespace-nowrap"
            >
              {t('nav.comoFunciona')}
            </Link>
            <Link
              to="/planificar"
              className="text-sm font-medium text-foreground-700 hover:text-primary-500 transition-colors cursor-pointer whitespace-nowrap"
            >
              {t('nav.planificar')}
            </Link>
            <Link
              to="/testimonios"
              className="text-sm font-medium text-foreground-700 hover:text-primary-500 transition-colors cursor-pointer whitespace-nowrap"
            >
              {t('nav.testimonios')}
            </Link>
          </div>

          <div className="hidden md:flex items-center gap-3">
            <LanguageSwitcher />

            {user ? (
              <>
                <span className="text-sm font-medium text-foreground-600 whitespace-nowrap max-w-[120px] truncate">
                  {user.user_metadata?.full_name || user.email}
                </span>
                <button
                  onClick={handleSignOut}
                  className="text-sm font-medium text-foreground-700 hover:text-primary-500 transition-colors cursor-pointer whitespace-nowrap"
                >
                  {t('nav.cerrarSesion')}
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  className="text-sm font-medium text-foreground-700 hover:text-primary-500 transition-colors cursor-pointer whitespace-nowrap"
                >
                  {t('nav.login')}
                </Link>
                <Link
                  to="/registro"
                  className="bg-primary-500 text-background-50 px-5 py-2.5 rounded-md text-sm font-medium hover:bg-primary-600 transition-colors cursor-pointer whitespace-nowrap"
                >
                  {t('nav.registro')}
                </Link>
              </>
            )}
          </div>

          <button
            className="md:hidden w-10 h-10 flex items-center justify-center text-foreground-950 cursor-pointer"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={t('nav.menu')}
          >
            <i className={`text-xl ${mobileMenuOpen ? 'ri-close-line' : 'ri-menu-line'}`}></i>
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden pb-4 border-t border-background-200/70">
            <div className="flex flex-col gap-3 pt-4">
              <Link
                to="/destinos"
                className="text-sm font-medium text-foreground-700 hover:text-primary-500 transition-colors px-2 py-2 cursor-pointer"
                onClick={() => setMobileMenuOpen(false)}
              >
                {t('nav.destinos')}
              </Link>
              <Link
                to="/como-funciona"
                className="text-sm font-medium text-foreground-700 hover:text-primary-500 transition-colors px-2 py-2 cursor-pointer"
                onClick={() => setMobileMenuOpen(false)}
              >
                {t('nav.comoFunciona')}
              </Link>
              <Link
                to="/planificar"
                className="text-sm font-medium text-foreground-700 hover:text-primary-500 transition-colors px-2 py-2 cursor-pointer"
                onClick={() => setMobileMenuOpen(false)}
              >
                {t('nav.planificar')}
              </Link>
              <Link
                to="/testimonios"
                className="text-sm font-medium text-foreground-700 hover:text-primary-500 transition-colors px-2 py-2 cursor-pointer"
                onClick={() => setMobileMenuOpen(false)}
              >
                {t('nav.testimonios')}
              </Link>
              <div className="px-2 py-1">
                <LanguageSwitcher />
              </div>
              <div className="flex gap-3 pt-2 px-2">
                {user ? (
                  <button
                    onClick={handleSignOut}
                    className="flex-1 text-center bg-primary-500 text-background-50 rounded-md py-2.5 text-sm font-medium hover:bg-primary-600 transition-colors cursor-pointer"
                  >
                    {t('nav.cerrarSesion')}
                  </button>
                ) : (
                  <>
                    <Link
                      to="/login"
                      className="flex-1 text-center text-sm font-medium text-foreground-700 border border-foreground-300 rounded-md py-2.5 hover:bg-background-100 transition-colors cursor-pointer"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      {t('nav.login')}
                    </Link>
                    <Link
                      to="/registro"
                      className="flex-1 text-center bg-primary-500 text-background-50 rounded-md py-2.5 text-sm font-medium hover:bg-primary-600 transition-colors cursor-pointer"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      {t('nav.registro')}
                    </Link>
                  </>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}