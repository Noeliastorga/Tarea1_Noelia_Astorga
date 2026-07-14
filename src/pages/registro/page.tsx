import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { supabase } from '@/lib/supabase';
import { useAuth } from '@/contexts/AuthContext';

export default function Registro() {
  const navigate = useNavigate();
  const { user, loading: authLoading } = useAuth();
  const { t } = useTranslation();
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  useEffect(() => {
    if (!authLoading && user) {
      navigate('/planificar', { replace: true });
    }
  }, [user, authLoading, navigate]);

  const validatePassword = (pwd: string): string | null => {
    if (pwd.length < 8) return t('register.errorPasswordLength');
    if (!/[A-Z]/.test(pwd)) return t('register.errorPasswordUppercase');
    if (!/[0-9]/.test(pwd)) return t('register.errorPasswordNumber');
    return null;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!fullName.trim() || !email.trim() || !password || !confirmPassword) {
      setError(t('register.errorEmpty'));
      return;
    }

    if (fullName.trim().length < 2) {
      setError(t('register.errorNameLength'));
      return;
    }

    const passwordError = validatePassword(password);
    if (passwordError) {
      setError(passwordError);
      return;
    }

    if (password !== confirmPassword) {
      setError(t('register.errorPasswordMismatch'));
      return;
    }

    setSubmitting(true);
    try {
      const { error: signUpError } = await supabase.auth.signUp({
        email: email.trim(),
        password,
        options: {
          data: { full_name: fullName.trim() },
        },
      });

      if (signUpError) {
        if (signUpError.message.includes('already registered')) {
          setError(t('register.errorAlreadyRegistered'));
        } else {
          setError(signUpError.message);
        }
        setSubmitting(false);
        return;
      }

      navigate('/planificar', { replace: true });
    } catch {
      setError(t('register.errorGeneric'));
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
          src="https://readdy.ai/api/search-image?query=Serene%20travel%20adventure%20scene%20with%20winding%20mountain%20road%20leading%20to%20distant%20peaks%2C%20warm%20sunset%20light%20casting%20long%20shadows%2C%20wildflowers%20in%20foreground%2C%20artistic%20photography%20with%20soft%20dreamy%20tones%2C%20cream%20and%20sage%20green%20color%20palette%2C%20inspirational%20and%20hopeful%20mood&width=1400&height=1600&seq=register-hero-2026&orientation=portrait"
          alt="ViajaPlan"
          className="absolute inset-0 w-full h-full object-cover object-top"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/25 to-black/5"></div>
        <div className="relative z-10 flex flex-col justify-between p-12 w-full">
          <Link to="/" className="flex items-center gap-2 whitespace-nowrap">
            <span className="font-heading text-2xl font-bold text-white">
              Viaja<span className="text-primary-400">Plan</span>
            </span>
          </Link>
          <div className="mb-12">
            <p className="font-heading text-4xl font-semibold text-white leading-tight max-w-md">
              &ldquo;{t('register.quote')}&rdquo;
            </p>
            <p className="text-white/70 mt-4 text-sm">&mdash; Anónimo</p>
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
            <h1 className="font-heading text-3xl font-bold text-foreground-950">{t('register.title')}</h1>
            <p className="text-foreground-600 mt-2 text-sm">
              {t('register.subtitle')}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5" noValidate>
            <div>
              <label htmlFor="fullName" className="block text-sm font-medium text-foreground-800 mb-1.5">
                {t('register.fullName')}
              </label>
              <input
                id="fullName"
                name="fullName"
                type="text"
                autoComplete="name"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder={t('register.fullNamePlaceholder')}
                className="w-full px-4 py-3 rounded-md border border-background-300 bg-background-50 text-foreground-950 text-sm placeholder:text-foreground-400 focus:outline-none focus:ring-2 focus:ring-primary-400 focus:border-transparent transition-all"
              />
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-medium text-foreground-800 mb-1.5">
                {t('register.email')}
              </label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={t('register.emailPlaceholder')}
                className="w-full px-4 py-3 rounded-md border border-background-300 bg-background-50 text-foreground-950 text-sm placeholder:text-foreground-400 focus:outline-none focus:ring-2 focus:ring-primary-400 focus:border-transparent transition-all"
              />
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-medium text-foreground-800 mb-1.5">
                {t('register.password')}
              </label>
              <div className="relative">
                <input
                  id="password"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="new-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder={t('register.passwordPlaceholder')}
                  className="w-full px-4 py-3 rounded-md border border-background-300 bg-background-50 text-foreground-950 text-sm placeholder:text-foreground-400 focus:outline-none focus:ring-2 focus:ring-primary-400 focus:border-transparent transition-all pr-12"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 w-8 h-8 flex items-center justify-center text-foreground-500 hover:text-foreground-700 transition-colors cursor-pointer"
                  aria-label={showPassword ? t('register.hidePassword') : t('register.showPassword')}
                >
                  <i className={`text-lg ${showPassword ? 'ri-eye-off-line' : 'ri-eye-line'}`}></i>
                </button>
              </div>
              <p className="text-xs text-foreground-500 mt-1.5">
                {t('register.passwordHint')}
              </p>
            </div>

            <div>
              <label htmlFor="confirmPassword" className="block text-sm font-medium text-foreground-800 mb-1.5">
                {t('register.confirmPassword')}
              </label>
              <div className="relative">
                <input
                  id="confirmPassword"
                  name="confirmPassword"
                  type={showConfirmPassword ? 'text' : 'password'}
                  autoComplete="new-password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder={t('register.confirmPasswordPlaceholder')}
                  className="w-full px-4 py-3 rounded-md border border-background-300 bg-background-50 text-foreground-950 text-sm placeholder:text-foreground-400 focus:outline-none focus:ring-2 focus:ring-primary-400 focus:border-transparent transition-all pr-12"
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 w-8 h-8 flex items-center justify-center text-foreground-500 hover:text-foreground-700 transition-colors cursor-pointer"
                  aria-label={showConfirmPassword ? t('register.hidePassword') : t('register.showPassword')}
                >
                  <i className={`text-lg ${showConfirmPassword ? 'ri-eye-off-line' : 'ri-eye-line'}`}></i>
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
                  {t('register.submitting')}
                </>
              ) : (
                t('register.submit')
              )}
            </button>
          </form>

          <div className="mt-8 text-center">
            <p className="text-sm text-foreground-600">
              {t('register.hasAccount')}{' '}
              <Link to="/login" className="text-primary-500 hover:text-primary-600 font-medium transition-colors cursor-pointer">
                {t('register.login')}
              </Link>
            </p>
          </div>

          <div className="mt-6 pt-6 border-t border-background-200/70">
            <Link
              to="/"
              className="flex items-center justify-center gap-2 text-sm text-foreground-500 hover:text-foreground-700 transition-colors cursor-pointer"
            >
              <i className="ri-arrow-left-line"></i>
              {t('register.backHome')}
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}