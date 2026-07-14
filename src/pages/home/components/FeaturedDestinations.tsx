import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { featuredDestinations } from '@/mocks/homeData';

export default function FeaturedDestinations() {
  const { t } = useTranslation();

  return (
    <section id="destinos" className="py-16 md:py-24 px-4 md:px-6 bg-background-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="font-heading text-3xl md:text-5xl font-bold text-foreground-950 mb-4">
            {t('home.featured.title')}
          </h2>
          <p className="text-foreground-600 text-base md:text-lg max-w-xl mx-auto">
            {t('home.featured.subtitle')}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 md:gap-5">
          {featuredDestinations.map((dest, index) => (
            <Link
              key={dest.id}
              to={`/destino/${dest.id}`}
              className={`group relative rounded-xl overflow-hidden transition-all duration-500 hover:-translate-y-2 cursor-pointer ${
                index === 0 ? 'lg:col-span-2 lg:row-span-2 h-72 lg:h-[500px]' : 'h-72'
              }`}
            >
              <img
                src={dest.image}
                alt={dest.name}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent"></div>
              <div className="absolute bottom-0 left-0 right-0 p-5">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xs font-medium text-background-50/80">{dest.country}</span>
                  <span className="flex items-center gap-0.5 text-xs text-amber-400">
                    <i className="ri-star-fill text-[10px]"></i> {dest.rating}
                  </span>
                </div>
                <h3 className="text-xl md:text-2xl font-heading font-semibold text-background-50 mb-1">
                  {dest.name}
                </h3>
                {index === 0 && (
                  <p className="text-sm text-background-50/80 mt-2 leading-relaxed line-clamp-2">
                    {dest.description}
                  </p>
                )}
                <div className="flex flex-wrap gap-1.5 mt-2">
                  {dest.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[11px] px-2 py-0.5 rounded-full bg-background-50/20 text-background-50 backdrop-blur-sm"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}