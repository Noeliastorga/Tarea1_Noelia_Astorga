import { useParams, Link } from 'react-router-dom';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { getDestinationById } from '@/mocks/destinations';
import { useAuth } from '@/contexts/AuthContext';
import Navbar from '@/components/feature/Navbar';
import Footer from '@/pages/home/components/Footer';
import AddToTripModal, { type ItemToAdd } from '@/components/feature/AddToTripModal';
import CreateTripWithItemsModal from '@/components/feature/CreateTripWithItemsModal';

export default function DestinoDetail() {
  const { t } = useTranslation();
  const { id } = useParams<{ id: string }>();
  const { user } = useAuth();
  const dest = id ? getDestinationById(id) : undefined;
  const [modalOpen, setModalOpen] = useState(false);
  const [modalItem, setModalItem] = useState<ItemToAdd | null>(null);
  const [itemsModalOpen, setItemsModalOpen] = useState(false);

  const openModal = (item: ItemToAdd) => {
    setModalItem(item);
    setModalOpen(true);
  };

  if (!dest) {
    return (
      <>
        <Navbar />
        <div className="min-h-screen flex flex-col items-center justify-center bg-background-50 px-4 text-center pt-20">
          <div className="w-16 h-16 flex items-center justify-center mx-auto mb-4 text-foreground-300">
            <i className="ri-error-warning-line text-4xl"></i>
          </div>
          <h1 className="font-heading text-2xl font-bold text-foreground-950 mb-2">{t('destino.notFound')}</h1>
          <p className="text-foreground-600 mb-6">{t('destino.notFoundDesc')}</p>
          <Link to="/destinos" className="text-primary-500 hover:text-primary-600 font-medium">{t('destino.backToDestinations')}</Link>
        </div>
      </>
    );
  }

  return (
    <>
      <header>
        <Navbar />
      </header>
      <main className="bg-background-50">
        {/* Hero */}
        <section className="relative w-full h-[420px] md:h-[560px] overflow-hidden">
          <img
            src={dest.heroImage}
            alt={dest.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/15 to-black/20"></div>
          <div className="absolute bottom-0 left-0 right-0 p-6 md:p-10 max-w-7xl mx-auto">
            <Link
              to="/destinos"
              className="inline-flex items-center gap-1.5 text-sm text-background-50/80 hover:text-background-50 mb-4 transition-colors cursor-pointer"
            >
              <i className="ri-arrow-left-line"></i> {t('destino.backToDestinations')}
            </Link>
            <div className="flex items-center gap-3 mb-2">
              <span className="text-sm text-background-50/80">{dest.country}</span>
              <span className="flex items-center gap-1 text-sm text-amber-400">
                <i className="ri-star-fill text-xs"></i> {dest.rating}
                <span className="text-background-50/60 ml-1">({t('destino.reviews', { count: dest.reviewCount })})</span>
              </span>
            </div>
            <h1 className="font-heading text-3xl md:text-5xl font-bold text-background-50">
              {dest.name}
            </h1>
          </div>
        </section>

        {/* Quick Info Bar */}
        <section className="bg-background-50 border-b border-background-200/70 sticky top-16 z-30">
          <div className="max-w-7xl mx-auto px-4 md:px-6">
            <div className="flex items-center gap-6 md:gap-10 py-4 overflow-x-auto whitespace-nowrap">
              <div className="flex items-center gap-2 flex-shrink-0">
                <div className="w-8 h-8 flex items-center justify-center">
                  <i className="ri-calendar-line text-primary-500 text-lg"></i>
                </div>
                <div>
                  <p className="text-[10px] text-foreground-500 uppercase">{t('destino.duration')}</p>
                  <p className="text-sm font-medium text-foreground-950">{dest.duration}</p>
                </div>
              </div>
              <div className="flex items-center gap-2 flex-shrink-0">
                <div className="w-8 h-8 flex items-center justify-center">
                  <i className="ri-money-dollar-circle-line text-primary-500 text-lg"></i>
                </div>
                <div>
                  <p className="text-[10px] text-foreground-500 uppercase">{t('destino.price')}</p>
                  <p className="text-sm font-medium text-foreground-950">{dest.price}</p>
                </div>
              </div>
              <div className="flex items-center gap-2 flex-shrink-0">
                <div className="w-8 h-8 flex items-center justify-center">
                  <i className="ri-sun-line text-primary-500 text-lg"></i>
                </div>
                <div>
                  <p className="text-[10px] text-foreground-500 uppercase">{t('destino.climate')}</p>
                  <p className="text-sm font-medium text-foreground-950">{dest.climate.split('.')[0]}</p>
                </div>
              </div>
              <div className="flex items-center gap-2 flex-shrink-0">
                <div className="w-8 h-8 flex items-center justify-center">
                  <i className="ri-global-line text-primary-500 text-lg"></i>
                </div>
                <div>
                  <p className="text-[10px] text-foreground-500 uppercase">{t('destino.language')}</p>
                  <p className="text-sm font-medium text-foreground-950">{dest.language}</p>
                </div>
              </div>
              <div className="flex items-center gap-2 flex-shrink-0">
                <div className="w-8 h-8 flex items-center justify-center">
                  <i className="ri-bank-line text-primary-500 text-lg"></i>
                </div>
                <div>
                  <p className="text-[10px] text-foreground-500 uppercase">{t('destino.currency')}</p>
                  <p className="text-sm font-medium text-foreground-950">{dest.currency}</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <div className="max-w-7xl mx-auto px-4 md:px-6 py-10 md:py-14">
          <div className="flex flex-col lg:flex-row gap-10 lg:gap-16">
            {/* Main Content */}
            <div className="w-full lg:w-2/3">
              {/* Overview */}
              <section className="mb-12 md:mb-16">
                <h2 className="font-heading text-2xl md:text-3xl font-bold text-foreground-950 mb-4">
                  {t('destino.about', { name: dest.name })}
                </h2>
                <p className="text-foreground-700 leading-relaxed text-sm md:text-base mb-6">
                  {dest.longDescription}
                </p>
                <div className="flex flex-wrap gap-2 mb-6">
                  {dest.tags.map((tag) => (
                    <span key={tag} className="px-3 py-1 rounded-full text-xs font-medium bg-accent-100 text-accent-700">
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="p-5 rounded-xl bg-accent-50 border border-accent-200/50">
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <i className="ri-calendar-check-line text-accent-600 text-xl"></i>
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-foreground-950 mb-1">{t('destino.bestTime')}</h4>
                      <p className="text-sm text-foreground-600">{dest.bestTime}</p>
                    </div>
                  </div>
                </div>
              </section>

              {/* Gallery */}
              <section className="mb-12 md:mb-16">
                <h2 className="font-heading text-2xl md:text-3xl font-bold text-foreground-950 mb-6">
                  {t('destino.gallery')}
                </h2>
                <div className="grid grid-cols-2 gap-3 md:gap-4">
                  {dest.gallery.map((img, idx) => (
                    <div
                      key={idx}
                      className={`relative rounded-xl overflow-hidden ${
                        idx === 0 ? 'col-span-2 h-56 md:h-72' : 'h-40 md:h-56'
                      }`}
                    >
                      <img
                        src={img}
                        alt={`${dest.name} - ${idx + 1}`}
                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                  ))}
                </div>
              </section>

              {/* Transport */}
              <section className="mb-12 md:mb-16">
                <h2 className="font-heading text-2xl md:text-3xl font-bold text-foreground-950 mb-6">
                  {t('destino.transport')}
                </h2>
                <div className="space-y-4">
                  {dest.transport.map((tr, idx) => (
                    <div
                      key={idx}
                      className="relative flex gap-4 p-4 md:p-5 rounded-xl bg-background-50 border border-background-200/70 hover:border-background-300/60 transition-colors group"
                    >
                      <div className="w-10 h-10 flex items-center justify-center rounded-lg bg-primary-100 flex-shrink-0">
                        <i className={`${tr.icon} text-primary-600 text-lg`}></i>
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 mb-1.5">
                          <div className="flex items-center gap-2">
                            <h4 className="text-sm font-semibold text-foreground-950">{tr.type}</h4>
                            {tr.link && (
                              <a
                                href={tr.link}
                                target="_blank"
                                rel="nofollow noopener noreferrer"
                                className="inline-flex items-center gap-1 text-[11px] font-medium text-primary-500 hover:text-primary-600 transition-colors cursor-pointer whitespace-nowrap"
                              >
                                <i className="ri-external-link-line text-xs"></i> {t('destino.book')}
                              </a>
                            )}
                          </div>
                          <span className="text-xs font-medium text-primary-600 whitespace-nowrap">{tr.priceRange}</span>
                        </div>
                        <p className="text-xs text-foreground-600 leading-relaxed">{tr.description}</p>
                      </div>
                      <button
                        onClick={() => openModal({ type: 'transport', title: tr.type, description: tr.description, priceRange: tr.priceRange })}
                        className="absolute top-3 right-3 w-7 h-7 flex items-center justify-center rounded-full bg-primary-500 text-background-50 opacity-0 group-hover:opacity-100 hover:bg-primary-600 transition-all cursor-pointer whitespace-nowrap"
                        title={t('destino.addToTrip')}
                      >
                        <i className="ri-add-line text-sm"></i>
                      </button>
                    </div>
                  ))}
                </div>
              </section>

              {/* Accommodation */}
              <section className="mb-12 md:mb-16">
                <h2 className="font-heading text-2xl md:text-3xl font-bold text-foreground-950 mb-6">
                  {t('destino.accommodation')}
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {dest.accommodation.map((acc, idx) => (
                    <div
                      key={idx}
                      className="relative p-5 rounded-xl bg-background-50 border border-background-200/70 hover:border-background-300/60 transition-colors group"
                    >
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-[10px] font-medium px-2 py-0.5 rounded-full bg-secondary-100 text-secondary-700">
                          {acc.type}
                        </span>
                        <span className="flex items-center gap-0.5 text-xs text-amber-400">
                          <i className="ri-star-fill text-[10px]"></i> {acc.rating}
                        </span>
                      </div>
                      <div className="flex items-center gap-2 mb-1.5 pr-8">
                        <h4 className="text-sm font-semibold text-foreground-950">{acc.name}</h4>
                        {acc.link && (
                          <a
                            href={acc.link}
                            target="_blank"
                            rel="nofollow noopener noreferrer"
                            className="inline-flex items-center gap-1 text-[11px] font-medium text-primary-500 hover:text-primary-600 transition-colors cursor-pointer whitespace-nowrap"
                          >
                            <i className="ri-external-link-line text-xs"></i> {t('destino.book')}
                          </a>
                        )}
                      </div>
                      <p className="text-xs text-foreground-600 leading-relaxed mb-3">{acc.description}</p>
                      <span className="text-xs font-semibold text-primary-600">{acc.priceRange}</span>
                      <button
                        onClick={() => openModal({ type: 'accommodation', title: acc.name, description: acc.description, priceRange: acc.priceRange })}
                        className="absolute top-3 right-3 w-7 h-7 flex items-center justify-center rounded-full bg-primary-500 text-background-50 opacity-0 group-hover:opacity-100 hover:bg-primary-600 transition-all cursor-pointer whitespace-nowrap"
                        title={t('destino.addToTrip')}
                      >
                        <i className="ri-add-line text-sm"></i>
                      </button>
                    </div>
                  ))}
                </div>
              </section>

              {/* Food */}
              <section className="mb-12 md:mb-16">
                <h2 className="font-heading text-2xl md:text-3xl font-bold text-foreground-950 mb-6">
                  {t('destino.food')}
                </h2>
                <div className="space-y-4">
                  {dest.food.map((f, idx) => (
                    <div
                      key={idx}
                      className="relative flex gap-4 p-4 md:p-5 rounded-xl bg-background-50 border border-background-200/70 hover:border-background-300/60 transition-colors group"
                    >
                      <div className="w-10 h-10 flex items-center justify-center rounded-lg bg-accent-100 flex-shrink-0">
                        <i className="ri-restaurant-line text-accent-600 text-lg"></i>
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 mb-1.5">
                          <div className="flex items-center gap-2">
                            <h4 className="text-sm font-semibold text-foreground-950">{f.name}</h4>
                            {f.link && (
                              <a
                                href={f.link}
                                target="_blank"
                                rel="nofollow noopener noreferrer"
                                className="inline-flex items-center gap-1 text-[11px] font-medium text-primary-500 hover:text-primary-600 transition-colors cursor-pointer whitespace-nowrap"
                              >
                                <i className="ri-external-link-line text-xs"></i> {t('destino.book')}
                              </a>
                            )}
                          </div>
                          <span className="text-xs font-medium text-accent-600 whitespace-nowrap">{f.priceRange}</span>
                        </div>
                        <p className="text-xs text-foreground-600 leading-relaxed mb-1.5">{f.description}</p>
                        <div className="flex items-center gap-1.5">
                          <i className="ri-star-fill text-amber-400 text-[10px]"></i>
                          <span className="text-[11px] text-foreground-500 font-medium">{t('destino.mustTry')}:</span>
                          <span className="text-[11px] text-foreground-600">{f.mustTry}</span>
                        </div>
                      </div>
                      <button
                        onClick={() => openModal({ type: 'food', title: f.name, description: f.description, priceRange: f.priceRange })}
                        className="absolute top-3 right-3 w-7 h-7 flex items-center justify-center rounded-full bg-primary-500 text-background-50 opacity-0 group-hover:opacity-100 hover:bg-primary-600 transition-all cursor-pointer whitespace-nowrap"
                        title={t('destino.addToTrip')}
                      >
                        <i className="ri-add-line text-sm"></i>
                      </button>
                    </div>
                  ))}
                </div>
              </section>

              {/* Activities */}
              <section className="mb-12 md:mb-16">
                <h2 className="font-heading text-2xl md:text-3xl font-bold text-foreground-950 mb-6">
                  {t('destino.activities')}
                </h2>
                <div className="space-y-4">
                  {dest.activities.map((act, idx) => (
                    <div
                      key={idx}
                      className="relative flex gap-4 p-4 md:p-5 rounded-xl bg-background-50 border border-background-200/70 hover:border-background-300/60 transition-colors group"
                    >
                      <div className="w-1.5 rounded-full bg-primary-400 flex-shrink-0 self-stretch"></div>
                      <div className="flex-1 min-w-0">
                        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 mb-1.5">
                          <div className="flex items-center gap-2">
                            <h4 className="text-sm font-semibold text-foreground-950">{act.name}</h4>
                            {act.link && (
                              <a
                                href={act.link}
                                target="_blank"
                                rel="nofollow noopener noreferrer"
                                className="inline-flex items-center gap-1 text-[11px] font-medium text-primary-500 hover:text-primary-600 transition-colors cursor-pointer whitespace-nowrap"
                              >
                                <i className="ri-external-link-line text-xs"></i> {t('destino.book')}
                              </a>
                            )}
                          </div>
                          <div className="flex items-center gap-3">
                            <span className="text-[11px] text-foreground-500">{act.duration}</span>
                            <span
                              className={`text-[10px] px-2 py-0.5 rounded-full font-medium ${
                                act.difficulty === 'Fácil'
                                  ? 'bg-green-100 text-green-700'
                                  : act.difficulty === 'Moderada'
                                  ? 'bg-amber-100 text-amber-700'
                                  : 'bg-red-100 text-red-700'
                              }`}
                            >
                              {act.difficulty}
                            </span>
                          </div>
                        </div>
                        <p className="text-xs text-foreground-600 leading-relaxed">{act.description}</p>
                      </div>
                      <button
                        onClick={() => openModal({ type: 'activity', title: act.name, description: act.description, priceRange: undefined })}
                        className="absolute top-3 right-3 w-7 h-7 flex items-center justify-center rounded-full bg-primary-500 text-background-50 opacity-0 group-hover:opacity-100 hover:bg-primary-600 transition-all cursor-pointer whitespace-nowrap"
                        title={t('destino.addToTrip')}
                      >
                        <i className="ri-add-line text-sm"></i>
                      </button>
                    </div>
                  ))}
                </div>
              </section>

              {/* Map */}
              <section className="mb-12 md:mb-16">
                <h2 className="font-heading text-2xl md:text-3xl font-bold text-foreground-950 mb-6">
                  {t('destino.location')}
                </h2>
                <div className="rounded-xl overflow-hidden border border-background-200/70 h-64 md:h-80">
                  <iframe
                    src={dest.mapEmbed}
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title={`Mapa de ${dest.name}`}
                  ></iframe>
                </div>
              </section>
            </div>

            {/* Sidebar */}
            <aside className="w-full lg:w-1/3">
              <div className="lg:sticky lg:top-28 space-y-6">
                {/* Budget Card */}
                <div className="p-5 md:p-6 rounded-xl bg-foreground-950 text-background-50">
                  <h3 className="font-heading text-lg font-semibold mb-4">{t('destino.budgetTitle')}</h3>
                  <div className="space-y-3">
                    {dest.budget.map((b, idx) => (
                      <div key={idx} className={`${b.category === 'Total diario' ? 'pt-3 border-t border-background-50/15' : ''}`}>
                        <div className={`flex justify-between items-center ${b.category === 'Total diario' ? 'font-semibold' : ''}`}>
                          <div className="flex items-center gap-2">
                            <div className="w-6 h-6 flex items-center justify-center">
                              <i className={`${b.icon} ${b.category === 'Total diario' ? 'text-accent-400' : 'text-background-50/60'} text-sm`}></i>
                            </div>
                            <span className={`text-sm ${b.category === 'Total diario' ? 'text-background-50' : 'text-background-50/70'}`}>
                              {b.category}
                            </span>
                          </div>
                        </div>
                        <div className="grid grid-cols-3 gap-1 ml-8 mt-1.5">
                          <div className="text-center">
                            <span className="text-[10px] text-background-50/40">{t('destino.economy')}</span>
                            <p className="text-xs text-background-50/80">{b.low}</p>
                          </div>
                          <div className="text-center">
                            <span className="text-[10px] text-background-50/40">{t('destino.mid')}</span>
                            <p className="text-xs text-background-50/80">{b.mid}</p>
                          </div>
                          <div className="text-center">
                            <span className="text-[10px] text-background-50/40">{t('destino.premium')}</span>
                            <p className="text-xs text-background-50/80">{b.high}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Quick Facts */}
                <div className="p-5 md:p-6 rounded-xl bg-background-50 border border-background-200/70">
                  <h3 className="font-heading text-lg font-semibold text-foreground-950 mb-4">{t('destino.quickFacts')}</h3>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center py-2 border-b border-background-200/50">
                      <span className="text-xs text-foreground-500">{t('destino.continent')}</span>
                      <span className="text-xs font-medium text-foreground-950">{dest.continent}</span>
                    </div>
                    <div className="flex justify-between items-center py-2 border-b border-background-200/50">
                      <span className="text-xs text-foreground-500">{t('destino.country')}</span>
                      <span className="text-xs font-medium text-foreground-950">{dest.country}</span>
                    </div>
                    <div className="flex justify-between items-center py-2 border-b border-background-200/50">
                      <span className="text-xs text-foreground-500">{t('destino.language')}</span>
                      <span className="text-xs font-medium text-foreground-950">{dest.language}</span>
                    </div>
                    <div className="flex justify-between items-center py-2 border-b border-background-200/50">
                      <span className="text-xs text-foreground-500">{t('destino.currency')}</span>
                      <span className="text-xs font-medium text-foreground-950">{dest.currency}</span>
                    </div>
                    <div className="flex justify-between items-center py-2 border-b border-background-200/50">
                      <span className="text-xs text-foreground-500">{t('destino.timezone')}</span>
                      <span className="text-xs font-medium text-foreground-950">{dest.timezone}</span>
                    </div>
                    <div className="flex justify-between items-center py-2">
                      <span className="text-xs text-foreground-500">{t('destino.climate')}</span>
                      <span className="text-xs font-medium text-foreground-950">{dest.climate.split('.')[0]}</span>
                    </div>
                  </div>
                </div>

                {/* CTA */}
                {user ? (
                  <div>
                    <button
                      onClick={() => setItemsModalOpen(true)}
                      className="flex items-center justify-center gap-2 w-full bg-primary-500 text-background-50 py-3.5 rounded-xl text-sm font-semibold hover:bg-primary-600 transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <i className="ri-add-line"></i>
                      {t('destino.addTrip', { name: dest.name })}
                    </button>
                  </div>
                ) : (
                  <Link
                    to="/login"
                    className="flex items-center justify-center gap-2 w-full bg-primary-500 text-background-50 py-3.5 rounded-xl text-sm font-semibold hover:bg-primary-600 transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <i className="ri-user-line"></i>
                    {t('destino.loginToCreate')}
                  </Link>
                )}
              </div>
            </aside>
          </div>
        </div>
      </main>
      <Footer />
      <AddToTripModal
        open={modalOpen}
        onClose={() => { setModalOpen(false); setModalItem(null); }}
        item={modalItem}
      />
      {dest && (
        <CreateTripWithItemsModal
          open={itemsModalOpen}
          onClose={() => setItemsModalOpen(false)}
          destination={dest}
        />
      )}
    </>
  );
}