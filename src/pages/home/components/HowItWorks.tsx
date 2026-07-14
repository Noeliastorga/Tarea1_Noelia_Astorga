import { useTranslation } from 'react-i18next';
import { howItWorksSteps } from '@/mocks/homeData';

const colorMap: Record<string, string> = {
  rose: 'bg-rose-100',
  emerald: 'bg-emerald-100',
  amber: 'bg-amber-100',
  sky: 'bg-sky-100',
};

const iconColorMap: Record<string, string> = {
  rose: 'text-rose-600',
  emerald: 'text-emerald-600',
  amber: 'text-amber-600',
  sky: 'text-sky-600',
};

export default function HowItWorks() {
  const { t } = useTranslation();

  return (
    <section id="como-funciona" className="py-16 md:py-24 px-4 md:px-6 bg-background-100">
      <div className="max-w-7xl mx-auto">
        <div className="mb-14 md:mb-20">
          <p className="text-sm font-medium tracking-widest uppercase text-primary-500 mb-3">
            {t('home.howItWorks.tag')}
          </p>
          <h2 className="font-heading text-3xl md:text-5xl font-bold text-foreground-950 leading-tight max-w-2xl">
            {t('home.howItWorks.title')} <span className="italic font-normal" style={{ fontFamily: "'Caveat', cursive", fontSize: '1.2em' }}>ViajaPlan</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {howItWorksSteps.map((step) => (
            <div key={step.id} className="group">
              <div
                className={`relative rounded-2xl overflow-hidden ${colorMap[step.color]} aspect-[3/4] mb-4`}
              >
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className={`w-20 h-20 md:w-24 md:h-24 flex items-center justify-center rounded-full bg-background-50/80 ${iconColorMap[step.color]}`}>
                    <i className={`${step.icon} text-3xl md:text-4xl`}></i>
                  </div>
                </div>
                <div className="absolute top-4 left-4">
                  <span className="text-5xl md:text-6xl font-heading font-bold text-foreground-950/8">
                    {String(step.id).padStart(2, '0')}
                  </span>
                </div>
              </div>
              <h3 className="text-lg font-heading font-semibold text-foreground-950 mb-1">
                {step.title}
              </h3>
              <p className="text-sm text-foreground-600 leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}