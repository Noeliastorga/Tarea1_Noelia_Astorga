import { useTranslation } from 'react-i18next';
import Navbar from '@/components/feature/Navbar';
import Footer from '@/pages/home/components/Footer';
import { howItWorksSteps } from '@/mocks/homeData';

const iconBgMap: Record<string, string> = {
  rose: 'bg-rose-50 text-rose-600',
  emerald: 'bg-emerald-50 text-emerald-600',
  amber: 'bg-amber-50 text-amber-600',
  sky: 'bg-sky-50 text-sky-600',
};

const borderMap: Record<string, string> = {
  rose: 'border-rose-200/60',
  emerald: 'border-emerald-200/60',
  amber: 'border-amber-200/60',
  sky: 'border-sky-200/60',
};

const numberMap: Record<string, string> = {
  rose: 'text-rose-200',
  emerald: 'text-emerald-200',
  amber: 'text-amber-200',
  sky: 'text-sky-200',
};

export default function ComoFuncionaPage() {
  const { t } = useTranslation();

  return (
    <>
      <header>
        <Navbar />
      </header>
      <main>
        <section className="pt-28 md:pt-36 pb-12 md:pb-16 px-4 md:px-6 bg-background-50">
          <div className="max-w-4xl mx-auto text-center">
            <p className="text-sm font-medium tracking-widest uppercase text-primary-500 mb-3">
              {t('comoFunciona.tagline')}
            </p>
            <h1 className="font-heading text-3xl md:text-5xl font-bold text-foreground-950 mb-4">
              {t('comoFunciona.title')}
            </h1>
            <p className="text-foreground-600 text-base md:text-lg max-w-xl mx-auto">
              {t('comoFunciona.subtitle')}
            </p>
          </div>
        </section>

        <section className="py-16 md:py-24 px-4 md:px-6 bg-background-100">
          <div className="max-w-4xl mx-auto">
            <div className="flex flex-col gap-6">
              {howItWorksSteps.map((step, index) => (
                <div
                  key={step.id}
                  className={`group flex items-start gap-5 md:gap-7 bg-background-50 rounded-xl p-5 md:p-7 border ${borderMap[step.color]} transition-all duration-300 hover:-translate-x-0.5`}
                >
                  <div className="flex-shrink-0 flex flex-col items-center">
                    <div className="relative">
                      <div className={`w-14 h-14 md:w-16 md:h-16 flex items-center justify-center rounded-xl ${iconBgMap[step.color]} transition-transform duration-300 group-hover:scale-110`}>
                        <i className={`${step.icon} text-xl md:text-2xl`}></i>
                      </div>
                    </div>
                    {index < howItWorksSteps.length - 1 && (
                      <div className="w-px h-8 md:h-10 bg-foreground-200 mt-3"></div>
                    )}
                  </div>

                  <div className="flex-1 pt-1">
                    <div className="flex items-center gap-3 mb-2">
                      <span className={`text-2xl md:text-3xl font-heading font-bold ${numberMap[step.color]}`}>
                        {String(step.id).padStart(2, '0')}
                      </span>
                      <h3 className="text-lg md:text-xl font-heading font-semibold text-foreground-950">
                        {step.title}
                      </h3>
                    </div>
                    <p className="text-sm md:text-base text-foreground-600 leading-relaxed max-w-lg">
                      {step.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16 md:py-24 px-4 md:px-6 bg-background-50">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="font-heading text-2xl md:text-3xl font-bold text-foreground-950 mb-3">
              {t('comoFunciona.cta')}
            </h2>
            <p className="text-foreground-600 mb-8">
              {t('comoFunciona.ctaDesc')}
            </p>
            <a
              href="/planificar"
              className="inline-flex items-center gap-2 bg-primary-500 text-background-50 px-7 py-3.5 rounded-full text-sm font-medium hover:bg-primary-600 transition-colors cursor-pointer whitespace-nowrap"
            >
              {t('comoFunciona.startPlanning')}
              <i className="ri-arrow-right-line"></i>
            </a>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}