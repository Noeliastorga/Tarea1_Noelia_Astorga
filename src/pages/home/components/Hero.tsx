import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { featuredDestinations } from '@/mocks/homeData';

export default function Hero() {
  const { t } = useTranslation();

  return (
    <section className="relative w-full min-h-screen flex flex-col items-center justify-center overflow-hidden">
      <div className="absolute inset-0">
        <img
          src="https://readdy.ai/api/search-image?query=Artistic%20abstract%20world%20map%20illustration%20with%20warm%20earthy%20terracotta%20and%20cream%20tones%2C%20soft%20watercolor%20style%2C%20delicate%20compass%20rose%20and%20travel%20icons%20subtly%20integrated%2C%20light%20airy%20background%20with%20textured%20paper%20feel%2C%20minimalist%20elegant%20travel%20theme%2C%20gentle%20gradient%20from%20cream%20to%20warm%20beige&width=1800&height=1200&seq=hero-bg-2026&orientation=landscape"
          alt="ViajaPlan - Planifica tus viajes"
          className="w-full h-full object-cover object-top"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/10 to-background-50"></div>
      </div>

      <div className="relative z-10 w-full max-w-4xl mx-auto text-center px-4 pt-24 md:pt-32 pb-8">
        <p className="text-sm md:text-base font-medium tracking-widest uppercase text-background-50/90 mb-6">
          {t('hero.tagline')}
        </p>
        <h1 className="font-heading text-4xl md:text-6xl lg:text-7xl font-bold text-background-50 leading-tight mb-6">
          {t('hero.title1')}
          <br />
          {t('hero.title2')}
        </h1>
        <p className="text-base md:text-lg text-background-50/80 max-w-xl mx-auto mb-8">
          {t('hero.subtitle')}
        </p>
        <Link
          to="/destinos"
          className="inline-flex items-center gap-2 bg-primary-500 text-background-50 px-8 py-4 rounded-full text-base font-medium hover:bg-primary-600 transition-all duration-300 cursor-pointer whitespace-nowrap"
        >
          {t('hero.cta')}
          <i className="ri-arrow-right-line"></i>
        </Link>
      </div>

      <div className="relative z-10 w-full max-w-5xl mx-auto px-4 pb-12 md:pb-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
          {featuredDestinations.slice(0, 3).map((dest, index) => (
            <Link
              key={dest.id}
              to={`/destino/${dest.id}`}
              className={`group relative rounded-xl overflow-hidden h-48 md:h-56 transition-all duration-500 hover:-translate-y-1 cursor-pointer ${
                index === 1 ? 'md:scale-105 md:-mt-6 z-20' : 'z-10'
              }`}
            >
              <img
                src={dest.image}
                alt={dest.name}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>
              <div className="absolute bottom-0 left-0 right-0 p-4 md:p-5">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xs font-medium text-background-50/80">{dest.country}</span>
                  <span className="flex items-center gap-0.5 text-xs text-amber-400">
                    <i className="ri-star-fill text-[10px]"></i>
                    {dest.rating}
                  </span>
                </div>
                <h3 className="text-lg md:text-xl font-heading font-semibold text-background-50">{dest.name}</h3>
              </div>
            </Link>
          ))}
        </div>

        <div className="flex justify-center mt-8 md:mt-10">
          <button
            onClick={() => {
              document.getElementById('destinos')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="flex flex-col items-center gap-1 text-background-50/60 hover:text-background-50 transition-colors cursor-pointer group"
            aria-label={t('hero.discover')}
          >
            <span className="text-[11px] uppercase tracking-widest font-medium">{t('hero.discover')}</span>
            <i className="ri-arrow-down-line text-lg animate-bounce"></i>
          </button>
        </div>
      </div>
    </section>
  );
}