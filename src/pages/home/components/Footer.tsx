import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

export default function Footer() {
  const { t } = useTranslation();
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubscribe = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const honeypot = (form.elements.namedItem('website_alt') as HTMLInputElement)?.value?.trim();
    if (honeypot) {
      setStatus('success');
      setEmail('');
      setTimeout(() => setStatus('idle'), 3000);
      return;
    }

    setStatus('loading');
    setErrorMsg('');

    try {
      const formData = new FormData(form);
      const res = await fetch('https://readdy.ai/api/form/d97furfpg5pqhofcv34g', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams(formData as unknown as Record<string, string>).toString(),
      });
      const responseText = await res.text();
      let parsed: Record<string, unknown> | null = null;
      try { parsed = JSON.parse(responseText); } catch { parsed = null; }
      const code = (parsed as Record<string, unknown> | null)?.['code'];
      const serverMsg = ((parsed as Record<string, unknown> | null)?.['meta'] as Record<string, unknown> | undefined)?.['message'] as string || '';

      if (res.ok && code === 'OK') {
        setStatus('success');
        setEmail('');
      } else {
        const msg = serverMsg || t('footer.subscribeError');
        setStatus('error');
        setErrorMsg(msg);
      }
    } catch {
      setStatus('error');
      setErrorMsg(t('footer.connectionError'));
    }
  };

  return (
    <footer className="relative bg-accent-900 overflow-hidden">
      <div className="absolute inset-0 opacity-[0.06]">
        <div className="w-full h-full" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 800 500'%3E%3Cpath fill='none' stroke='white' stroke-width='0.8' d='M50 250 Q200 150 350 250 T650 250'/%3E%3Ccircle cx='400' cy='150' r='2' fill='white'/%3E%3Ccircle cx='200' cy='250' r='1.5' fill='white'/%3E%3Ccircle cx='550' cy='200' r='2' fill='white'/%3E%3Ccircle cx='100' cy='300' r='1.5' fill='white'/%3E%3Ccircle cx='600' cy='320' r='1.5' fill='white'/%3E%3C/svg%3E")`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-6 py-16 md:py-20">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-20">
          <div className="w-full lg:w-2/5">
            <Link to="/" className="inline-block mb-6">
              <span className="font-heading text-2xl font-bold text-background-50">
                Viaja<span className="text-accent-300">Plan</span>
              </span>
            </Link>
            <p className="text-sm text-background-50/70 leading-relaxed mb-8 max-w-sm">
              {t('footer.tagline')}
            </p>
            <form
              onSubmit={handleSubscribe}
              data-readdy-form
              className="flex gap-2"
            >
              <input
                type="text"
                name="website_alt"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                readOnly
                className="honeypot-field"
              />
              <input
                type="email"
                name="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={t('footer.placeholder')}
                className="flex-1 bg-transparent border border-background-50/20 rounded-lg px-4 py-2.5 text-sm text-background-50 placeholder:text-background-50/40 outline-none focus:border-accent-400 transition-colors"
              />
              <button
                type="submit"
                disabled={status === 'loading'}
                className="w-11 h-11 flex items-center justify-center rounded-lg bg-accent-500 hover:bg-accent-400 transition-colors cursor-pointer flex-shrink-0 disabled:opacity-60"
              >
                <i className={`${status === 'loading' ? 'ri-loader-4-line animate-spin' : 'ri-notification-3-line'} text-background-50 text-lg`}></i>
              </button>
            </form>
            {status === 'success' && (
              <p className="text-xs text-accent-300 mt-2">{t('footer.subscribeSuccess')}</p>
            )}
            {status === 'error' && (
              <p className="text-xs text-red-400 mt-2">{errorMsg}</p>
            )}
            <p className="font-heading text-xl md:text-2xl text-background-50 font-semibold mt-8 leading-snug">
              {t('footer.motto1')}
              <br />
              {t('footer.motto2')}
            </p>
          </div>

          <div className="w-full lg:w-3/5 grid grid-cols-2 sm:grid-cols-4 gap-8">
            <div>
              <h4 className="text-sm font-semibold text-background-50 mb-4">{t('footer.explore')}</h4>
              <div className="flex flex-col gap-2.5">
                <Link to="/destinos" className="text-sm text-background-50/60 hover:text-background-50/90 transition-colors cursor-pointer">{t('nav.destinos')}</Link>
                <a href="#como-funciona" className="text-sm text-background-50/60 hover:text-background-50/90 transition-colors cursor-pointer">{t('nav.comoFunciona')}</a>
                <a href="#testimonios" className="text-sm text-background-50/60 hover:text-background-50/90 transition-colors cursor-pointer">{t('nav.testimonios')}</a>
                <Link to="/planificar" className="text-sm text-background-50/60 hover:text-background-50/90 transition-colors cursor-pointer">{t('nav.planificar')}</Link>
              </div>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-background-50 mb-4">{t('footer.destinations')}</h4>
              <div className="flex flex-col gap-2.5">
                <Link to="/destino/kyoto" className="text-sm text-background-50/60 hover:text-background-50/90 transition-colors cursor-pointer">Kioto</Link>
                <Link to="/destino/santorini" className="text-sm text-background-50/60 hover:text-background-50/90 transition-colors cursor-pointer">Santorini</Link>
                <Link to="/destino/cuzco" className="text-sm text-background-50/60 hover:text-background-50/90 transition-colors cursor-pointer">Cusco</Link>
                <Link to="/destino/bali" className="text-sm text-background-50/60 hover:text-background-50/90 transition-colors cursor-pointer">Bali</Link>
              </div>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-background-50 mb-4">{t('footer.account')}</h4>
              <div className="flex flex-col gap-2.5">
                <Link to="/login" className="text-sm text-background-50/60 hover:text-background-50/90 transition-colors cursor-pointer">{t('nav.login')}</Link>
                <Link to="/registro" className="text-sm text-background-50/60 hover:text-background-50/90 transition-colors cursor-pointer">{t('nav.registro')}</Link>
              </div>
            </div>
            <div>
              <h4 className="text-sm font-semibold text-background-50 mb-4">{t('footer.legal')}</h4>
              <div className="flex flex-col gap-2.5">
                <a href="#" className="text-sm text-background-50/60 hover:text-background-50/90 transition-colors cursor-pointer">{t('footer.privacy')}</a>
                <a href="#" className="text-sm text-background-50/60 hover:text-background-50/90 transition-colors cursor-pointer">{t('footer.terms')}</a>
                <a href="#" className="text-sm text-background-50/60 hover:text-background-50/90 transition-colors cursor-pointer">{t('footer.cookies')}</a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-14 pt-8 border-t border-background-50/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-background-50/50">
            &copy; {new Date().getFullYear()} {t('footer.copyright')}
          </p>
          <div className="flex items-center gap-3">
            <a href="#" className="w-9 h-9 flex items-center justify-center rounded-md border border-background-50/20 text-background-50/60 hover:text-background-50 hover:border-background-50/40 transition-colors cursor-pointer" aria-label="Instagram">
              <i className="ri-instagram-line"></i>
            </a>
            <a href="#" className="w-9 h-9 flex items-center justify-center rounded-md border border-background-50/20 text-background-50/60 hover:text-background-50 hover:border-background-50/40 transition-colors cursor-pointer" aria-label="Twitter">
              <i className="ri-twitter-x-line"></i>
            </a>
            <a href="#" className="w-9 h-9 flex items-center justify-center rounded-md border border-background-50/20 text-background-50/60 hover:text-background-50 hover:border-background-50/40 transition-colors cursor-pointer" aria-label="Facebook">
              <i className="ri-facebook-line"></i>
            </a>
            <a href="#" className="w-9 h-9 flex items-center justify-center rounded-md border border-background-50/20 text-background-50/60 hover:text-background-50 hover:border-background-50/40 transition-colors cursor-pointer" aria-label="Pinterest">
              <i className="ri-pinterest-line"></i>
            </a>
          </div>
          <a href="#" className="text-xs text-background-50/50 hover:text-background-50/70 transition-colors cursor-pointer">
            {t('footer.privacyPolicy')}
          </a>
        </div>
      </div>
    </footer>
  );
}