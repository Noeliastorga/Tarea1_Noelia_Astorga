import { useTranslation } from 'react-i18next';
import Navbar from '@/components/feature/Navbar';
import Footer from '@/pages/home/components/Footer';
import { testimonials } from '@/mocks/homeData';

export default function TestimoniosPage() {
  const { t } = useTranslation();

  return (
    <>
      <header>
        <Navbar />
      </header>
      <main>
        <section className="pt-28 md:pt-36 pb-12 md:pb-16 px-4 md:px-6 bg-background-50">
          <div className="max-w-5xl mx-auto text-center">
            <p className="text-sm font-medium tracking-widest uppercase text-primary-500 mb-3">
              {t('testimonios.tagline')}
            </p>
            <h1 className="font-heading text-3xl md:text-5xl font-bold text-foreground-950 mb-4">
              {t('testimonios.title')}
            </h1>
            <p className="text-foreground-600 text-base md:text-lg max-w-xl mx-auto">
              {t('testimonios.subtitle')}
            </p>
          </div>
        </section>

        <section className="py-12 md:py-20 px-4 md:px-6 bg-background-100">
          <div className="max-w-5xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
              {testimonials.map((testimonial) => (
                <div
                  key={testimonial.id}
                  className="bg-background-50 rounded-xl p-6 md:p-7 flex flex-col"
                >
                  <div className="flex items-center gap-1 mb-5">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <i
                        key={i}
                        className={`text-sm ${
                          i < testimonial.rating
                            ? 'ri-star-fill text-amber-400'
                            : 'ri-star-line text-foreground-300'
                        }`}
                      ></i>
                    ))}
                  </div>

                  <blockquote className="text-sm md:text-base text-foreground-700 leading-relaxed italic flex-1 mb-6">
                    &ldquo;{testimonial.text}&rdquo;
                  </blockquote>

                  <div className="flex items-center gap-3 pt-4 border-t border-background-200/70">
                    <img
                      src={testimonial.avatar}
                      alt={testimonial.name}
                      className="w-10 h-10 rounded-full object-cover flex-shrink-0"
                    />
                    <div>
                      <p className="text-sm font-semibold text-foreground-950">{testimonial.name}</p>
                      <p className="text-xs text-foreground-500">{testimonial.location}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-16 md:py-24 px-4 md:px-6 bg-background-50">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="font-heading text-2xl md:text-3xl font-bold text-foreground-950 mb-3">
              {t('testimonios.cta')}
            </h2>
            <p className="text-foreground-600 mb-8">
              {t('testimonios.ctaDesc')}
            </p>
            <a
              href="/planificar"
              className="inline-flex items-center gap-2 bg-primary-500 text-background-50 px-7 py-3.5 rounded-full text-sm font-medium hover:bg-primary-600 transition-colors cursor-pointer whitespace-nowrap"
            >
              {t('testimonios.startPlanning')}
              <i className="ri-arrow-right-line"></i>
            </a>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}