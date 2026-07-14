import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { supabase } from '@/lib/supabase';
import { useAuth } from '@/contexts/AuthContext';

export default function Login() {
  const navigate = useNavigate();
  const { user, loading: authLoading } = useAuth();
  const { t } = useTranslation();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  useEffect(() => {
    if (!authLoading && user) {
      navigate('/planificar', { replace: true });
    }
  }, [user, authLoading, navigate]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!email.trim() || !password.trim()) {
      setError(t('login.errorEmpty'));
      return;
    }

    setSubmitting(true);
    try {
      const { error: loginError } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });

      if (loginError) {
        if (loginError.message.includes('Invalid login credentials')) {
          setError(t('login.errorInvalid'));
        } else {
          setError(loginError.message);
        }
      }
    } catch {
      setError(t('login.errorGeneric'));
    } finally {
      setSubmitting(false);
    }
  };

  if (authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background-50">
        <div className="w-10 h-10 border-2 border-primary-500 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  if (user) return null;

  return (
    <div className="min-h-screen flex bg-background-50">
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden">
        <img
          src="https://readdy.ai/api/search-image?query=Dreamy%20travel%20scene%20with%20warm%20golden%20hour%20light%20over%20rolling%20hills%20and%20distant%20mountains%2C%20soft%20atmospheric%20haze%2C%20artistic%20landscape%20photography%20with%20film%20grain%20texture%2C%20warm%20terracotta%20and%20cream%20tones%2C%20serene%20and%20inspirational%20mood%2C%20composition%20with%20open%20sky%20and%20gentle%20curves&width=1400&height=1600&seq=login-hero-2026&orientation=portrait"
          alt="ViajaPlan"
          className="absolute inset-0 w-full h-full object-cover object-top"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/20 to-black/5"></div>
        <div className="relative z-10 flex flex-col justify-between p-12 w-full">
          <Link to="/" className="flex items-center gap-2 whitespace-nowrap">
            <span className="font-heading text-2xl font-bold text-white">
              Viaja<span className="text-primary-400">Plan</span>
            </span>
          </Link>
          <div className="mb-12">
            <p className="font-heading text-4xl font-semibold text-white leading-tight max-w-md">
              &ldquo;{t('login.quote')}&rdquo;
            </p>
            <p className="text-white/70 mt-4 text-sm">&mdash; San Agustín</p>
          </div>
        </div>
      </div>

      <div className="flex-1 flex items-center justify-center px-4 py-12 sm:px-6 lg:px-8">
        <div className="w-full max-w-md">
          <div className="lg:hidden mb-10 text-center">
            <Link to="/" className="inline-flex items-center gap-2 whitespace-nowrap">
              <span className="font-heading text-2xl font-bold text-foreground-950">
                Viaja<span className="text-primary-500">Plan</span>
              </span>
            </Link>
          </div>

          <div className="mb-8">
            <h1 className="font-heading text-3xl font-bold text-foreground-950">{t('login.title')}</h1>
            <p className="text-foreground-600 mt-2 text-sm">
              {t('login.subtitle')}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5" noValidate>
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-foreground-800 mb-1.5">
                {t('login.email')}
              </label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={t('login.emailPlaceholder')}
                className="w-full px-4 py-3 rounded-md border border-background-300 bg-background-50 text-foreground-950 text-sm placeholder:text-foreground-400 focus:outline-none focus:ring-2 focus:ring-primary-400 focus:border-transparent transition-all"
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label htmlFor="password" className="block text-sm font-medium text-foreground-800">
                  {t('login.password')}
                </label>
                <button
                  type="button"
                  className="text-xs text-primary-500 hover:text-primary-600 transition-colors cursor-pointer whitespace-nowrap"
                >
                  {t('login.forgotPassword')}
                </button>
              </div>
              <div className="relative">
                <input
                  id="password"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder={t('login.passwordPlaceholder')}
                  className="w-full px-4 py-3 rounded-md border border-background-300 bg-background-50 text-foreground-950 text-sm placeholder:text-foreground-400 focus:outline-none focus:ring-2 focus:ring-primary-400 focus:border-transparent transition-all pr-12"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 w-8 h-8 flex items-center justify-center text-foreground-500 hover:text-foreground-700 transition-colors cursor-pointer"
                  aria-label={showPassword ? t('login.hidePassword') : t('login.showPassword')}
                >
                  <i className={`text-lg ${showPassword ? 'ri-eye-off-line' : 'ri-eye-line'}`}></i>
                </button>
              </div>
            </div>

            {error && (
              <div className="bg-red-50 border border-red-200 rounded-md px-4 py-3 flex items-start gap-3">
                <div className="w-5 h-5 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <i className="ri-error-warning-line text-red-500"></i>
                </div>
                <p className="text-sm text-red-700">{error}</p>
              </div>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="w-full bg-primary-500 text-background-50 py-3 rounded-md text-sm font-medium hover:bg-primary-600 transition-colors disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer whitespace-nowrap flex items-center justify-center gap-2"
            >
              {submitting ? (
                <>
                  <div className="w-4 h-4 border-2 border-background-50 border-t-transparent rounded-full animate-spin"></div>
                  {t('login.submitting')}
                </>
              ) : (
                t('login.submit')
              )}
            </button>
          </form>

          <div className="mt-8 text-center">
            <p className="text-sm text-foreground-600">
              {t('login.noAccount')}{' '}
              <Link to="/registro" className="text-primary-500 hover:text-primary-600 font-medium transition-colors cursor-pointer">
                {t('login.register')}
              </Link>
            </p>
          </div>

          <div className="mt-6 pt-6 border-t border-background-200/70">
            <Link
              to="/"
              className="flex items-center justify-center gap-2 text-sm text-foreground-500 hover:text-foreground-700 transition-colors cursor-pointer"
            >
              <i className="ri-arrow-left-line"></i>
              {t('login.backHome')}
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}