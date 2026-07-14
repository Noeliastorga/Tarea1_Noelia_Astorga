import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { testimonials } from '@/mocks/homeData';

export default function Testimonials() {
  const { t } = useTranslation();
  const [currentIndex, setCurrentIndex] = useState(0);
  const current = testimonials[currentIndex];

  const goNext = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const goPrev = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const goTo = (index: number) => {
    setCurrentIndex(index);
  };

  useEffect(() => {
    const timer = setInterval(() => {
      goNext();
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="testimonios" className="py-16 md:py-24 px-4 md:px-6 bg-background-100">
      <div className="max-w-3xl mx-auto">
        <div className="relative">
          <div className="flex items-start gap-6">
            <div className="flex-1">
              <blockquote className="font-heading text-lg md:text-2xl text-foreground-950 leading-relaxed italic mb-8 transition-opacity duration-500">
                &ldquo;{current.text}&rdquo;
              </blockquote>

              <div className="flex items-center gap-4 transition-opacity duration-500">
                <img
                  src={current.avatar}
                  alt={current.name}
                  className="w-12 h-12 md:w-14 md:h-14 rounded-full object-cover flex-shrink-0"
                />
                <div>
                  <p className="text-sm font-semibold text-foreground-950">{current.name}</p>
                  <p className="text-xs text-foreground-500">{current.location}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 mt-10">
            <button
              onClick={goPrev}
              className="w-10 h-10 flex items-center justify-center rounded-md border border-foreground-300 hover:bg-background-200 transition-colors cursor-pointer"
              aria-label={t('home.testimonials.prev')}
            >
              <i className="ri-arrow-left-line text-foreground-700"></i>
            </button>
            <button
              onClick={goNext}
              className="w-10 h-10 flex items-center justify-center rounded-md bg-foreground-950 hover:bg-foreground-800 transition-colors cursor-pointer"
              aria-label={t('home.testimonials.next')}
            >
              <i className="ri-arrow-right-line text-background-50"></i>
            </button>

            <div className="flex gap-1.5 ml-3">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => goTo(index)}
                  className={`w-2 h-2 rounded-full transition-all cursor-pointer ${
                    index === currentIndex ? 'bg-foreground-950 w-5' : 'bg-foreground-300'
                  }`}
                  aria-label={`${t('home.testimonials.testimonial')} ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}