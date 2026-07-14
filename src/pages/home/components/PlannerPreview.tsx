import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { plannerFeatures } from '@/mocks/homeData';

export default function PlannerPreview() {
  const { t } = useTranslation();

  return (
    <section id="planificador" className="py-16 md:py-24 px-4 md:px-6 bg-background-50">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col lg:flex-row gap-10 md:gap-14 items-center">
          <div className="w-full lg:w-1/2 relative">
            <div className="relative rounded-2xl overflow-hidden">
              <img
                src="https://readdy.ai/api/search-image?query=Modern%20minimalist%20travel%20planning%20workspace%20scene%20with%20a%20laptop%20displaying%20a%20beautifully%20designed%20travel%20itinerary%20interface%20on%20a%20wooden%20desk%2C%20surrounded%20by%20a%20passport%2C%20vintage%20compass%2C%20coffee%20cup%2C%20and%20polaroid%20photos%20from%20travels%2C%20warm%20natural%20lighting%20from%20window%2C%20clean%20and%20organized%20composition%2C%20soft%20shadows&width=900&height=675&seq=planner-preview-01&orientation=landscape"
                alt="Planificador de viajes ViajaPlan"
                className="w-full h-auto rounded-2xl object-cover"
              />
              <div className="absolute top-4 left-4 flex flex-wrap gap-2">
                {plannerFeatures.map((feature) => (
                  <span
                    key={feature.label}
                    className={`px-3 py-1.5 rounded-full text-xs font-medium backdrop-blur-md transition-colors ${
                      feature.active
                        ? 'bg-background-50/90 text-foreground-950'
                        : 'bg-background-50/50 text-foreground-700'
                    }`}
                  >
                    {feature.label}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="w-full lg:w-1/2">
            <h2 className="font-heading text-3xl md:text-5xl font-bold text-foreground-950 leading-tight mb-6">
              {t('home.planner.title1')}
              <br />
              {t('home.planner.title2')}
            </h2>
            <div className="flex flex-wrap gap-3 mb-8">
              {plannerFeatures.map((feature) => (
                <span
                  key={feature.label}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-colors cursor-pointer whitespace-nowrap ${
                    feature.active
                      ? 'border-2 border-primary-500 text-primary-600'
                      : 'text-foreground-500 hover:text-foreground-700'
                  }`}
                >
                  {feature.label}
                </span>
              ))}
            </div>

            <div className="bg-foreground-950 rounded-2xl p-6 md:p-8">
              <div className="flex items-center gap-3 mb-4">
                <span className="text-[11px] uppercase tracking-wider text-accent-400 font-medium bg-accent-500/10 px-2.5 py-1 rounded-full">
                  {t('home.planner.featured')}
                </span>
              </div>
              <h3 className="text-xl md:text-2xl font-heading font-semibold text-background-50 mb-3">
                {t('home.planner.itineraryTitle')}
              </h3>
              <p className="text-sm text-background-50/70 leading-relaxed mb-6">
                {t('home.planner.itineraryDesc')}
              </p>
              <Link
                to="/planificar"
                className="inline-flex items-center gap-2 text-sm font-medium text-accent-400 hover:text-accent-300 transition-colors cursor-pointer whitespace-nowrap"
              >
                {t('home.cta.startPlanning')}
                <i className="ri-arrow-right-line"></i>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}