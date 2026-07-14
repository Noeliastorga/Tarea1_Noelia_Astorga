import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { allDestinations, continentLabels, tagLabels, durationOptions, budgetOptions, filterDestinations } from '@/mocks/destinations';
import Navbar from '@/components/feature/Navbar';
import Footer from '@/pages/home/components/Footer';

export default function Destinos() {
  const { t } = useTranslation();
  const [search, setSearch] = useState('');
  const [selectedContinent, setSelectedContinent] = useState('');
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [selectedDuration, setSelectedDuration] = useState('');
  const [selectedBudget, setSelectedBudget] = useState('');
  const [showFilters, setShowFilters] = useState(false);

  const filtered = useMemo(
    () => filterDestinations(search, selectedContinent, selectedTags, selectedDuration, selectedBudget),
    [search, selectedContinent, selectedTags, selectedDuration, selectedBudget]
  );

  const toggleTag = (tag: string) => {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
  };

  const clearFilters = () => {
    setSearch('');
    setSelectedContinent('');
    setSelectedTags([]);
    setSelectedDuration('');
    setSelectedBudget('');
  };

  const hasActiveFilters = selectedContinent || selectedTags.length > 0 || selectedDuration || selectedBudget;

  return (
    <>
      <header>
        <Navbar />
      </header>
      <main className="bg-background-50 min-h-screen">
        <section className="pt-24 pb-8 md:pt-32 md:pb-12 px-4 md:px-6">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-8 md:mb-10">
              <p className="text-sm font-medium tracking-widest uppercase text-primary-500 mb-3">
                {t('destinos.tagline')}
              </p>
              <h1 className="font-heading text-3xl md:text-5xl font-bold text-foreground-950 mb-4">
                {t('destinos.title')}
              </h1>
              <p className="text-foreground-600 text-base max-w-xl mx-auto">
                {t('destinos.subtitle')}
              </p>
            </div>

            <div className="max-w-2xl mx-auto mb-8">
              <div className="relative">
                <i className="ri-search-line absolute left-4 top-1/2 -translate-y-1/2 text-foreground-400 text-lg"></i>
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder={t('destinos.searchPlaceholder')}
                  className="w-full pl-11 pr-4 py-3.5 rounded-xl border border-background-200 bg-background-50 text-sm text-foreground-950 placeholder:text-foreground-400 outline-none focus:border-primary-300 transition-colors"
                />
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-2 mb-6">
              <button
                onClick={() => setShowFilters(!showFilters)}
                className="flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium border border-background-300 text-foreground-600 hover:bg-background-100 transition-colors cursor-pointer whitespace-nowrap"
              >
                <i className="ri-equalizer-line"></i>
                {t('destinos.filters')}
                {hasActiveFilters && (
                  <span className="w-2 h-2 rounded-full bg-primary-500 ml-1"></span>
                )}
              </button>

              {Object.entries(continentLabels).map(([key, label]) => (
                <button
                  key={key}
                  onClick={() => setSelectedContinent(selectedContinent === key ? '' : key)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-colors cursor-pointer whitespace-nowrap ${
                    selectedContinent === key
                      ? 'bg-primary-500 text-background-50'
                      : 'border border-background-300 text-foreground-600 hover:bg-background-100'
                  }`}
                >
                  {label}
                </button>
              ))}

              {hasActiveFilters && (
                <button
                  onClick={clearFilters}
                  className="px-4 py-2 rounded-full text-sm font-medium text-primary-600 hover:text-primary-700 transition-colors cursor-pointer whitespace-nowrap"
                >
                  {t('destinos.clearFilters')}
                </button>
              )}
            </div>

            {showFilters && (
              <div className="max-w-2xl mx-auto mb-8 p-5 rounded-xl bg-background-100 border border-background-200/70">
                <div className="mb-4">
                  <p className="text-xs font-semibold text-foreground-500 uppercase tracking-wider mb-2.5">{t('destinos.tripType')}</p>
                  <div className="flex flex-wrap gap-2">
                    {tagLabels.map((tag) => (
                      <button
                        key={tag}
                        onClick={() => toggleTag(tag)}
                        className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                          selectedTags.includes(tag)
                            ? 'bg-secondary-500 text-background-50'
                            : 'bg-background-50 text-foreground-600 border border-background-200 hover:bg-background-200'
                        }`}
                      >
                        {tag}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <p className="text-xs font-semibold text-foreground-500 uppercase tracking-wider mb-2.5">{t('destinos.duration')}</p>
                    <div className="flex flex-wrap gap-2">
                      {durationOptions.filter(o => o.value).map((opt) => (
                        <button
                          key={opt.value}
                          onClick={() => setSelectedDuration(selectedDuration === opt.value ? '' : opt.value)}
                          className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                            selectedDuration === opt.value
                              ? 'bg-secondary-500 text-background-50'
                              : 'bg-background-50 text-foreground-600 border border-background-200 hover:bg-background-200'
                          }`}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-foreground-500 uppercase tracking-wider mb-2.5">{t('destinos.budget')}</p>
                    <div className="flex flex-wrap gap-2">
                      {budgetOptions.filter(o => o.value).map((opt) => (
                        <button
                          key={opt.value}
                          onClick={() => setSelectedBudget(selectedBudget === opt.value ? '' : opt.value)}
                          className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                            selectedBudget === opt.value
                              ? 'bg-secondary-500 text-background-50'
                              : 'bg-background-50 text-foreground-600 border border-background-200 hover:bg-background-200'
                          }`}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            <p className="text-sm text-foreground-500 mb-6 text-center">
              {filtered.length === 1 ? t('destinos.results', { count: filtered.length }) : t('destinos.results_plural', { count: filtered.length })}
            </p>
          </div>
        </section>

        <section className="pb-16 md:pb-24 px-4 md:px-6">
          <div className="max-w-7xl mx-auto">
            {filtered.length === 0 ? (
              <div className="text-center py-20">
                <div className="w-16 h-16 flex items-center justify-center mx-auto mb-4 text-foreground-300">
                  <i className="ri-map-pin-line text-4xl"></i>
                </div>
                <h3 className="font-heading text-xl font-semibold text-foreground-700 mb-2">
                  {t('destinos.noResults')}
                </h3>
                <p className="text-foreground-500 text-sm mb-4">
                  {t('destinos.noResultsHint')}
                </p>
                <button
                  onClick={clearFilters}
                  className="text-primary-500 hover:text-primary-600 text-sm font-medium cursor-pointer"
                >
                  {t('destinos.clearAllFilters')}
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 md:gap-6">
                {filtered.map((dest) => (
                  <Link
                    key={dest.id}
                    to={`/destino/${dest.id}`}
                    className="group block rounded-xl overflow-hidden bg-background-50 border border-background-200/70 hover:-translate-y-1 transition-all duration-300 cursor-pointer"
                  >
                    <div className="relative h-48 overflow-hidden">
                      <img
                        src={dest.heroImage}
                        alt={dest.name}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                      <div className="absolute top-3 left-3">
                        <span className="px-2.5 py-1 rounded-full text-[10px] font-medium bg-background-50/90 text-foreground-700 backdrop-blur-sm">
                          {dest.continent}
                        </span>
                      </div>
                      <div className="absolute top-3 right-3">
                        <span className="flex items-center gap-1 px-2 py-1 rounded-full text-[10px] font-medium bg-background-50/90 text-foreground-700 backdrop-blur-sm">
                          <i className="ri-star-fill text-amber-400 text-[10px]"></i> {dest.rating}
                        </span>
                      </div>
                    </div>
                    <div className="p-4">
                      <div className="flex items-center gap-2 mb-1.5">
                        <span className="text-xs text-foreground-500">{dest.country}</span>
                      </div>
                      <h3 className="font-heading text-lg font-semibold text-foreground-950 mb-2 group-hover:text-primary-500 transition-colors">
                        {dest.name}
                      </h3>
                      <p className="text-xs text-foreground-600 leading-relaxed mb-3 line-clamp-2">
                        {dest.description}
                      </p>
                      <div className="flex flex-wrap gap-1.5 mb-3">
                        {dest.tags.slice(0, 3).map((tag) => (
                          <span key={tag} className="text-[10px] px-2 py-0.5 rounded-full bg-secondary-100 text-secondary-700">
                            {tag}
                          </span>
                        ))}
                      </div>
                      <div className="flex items-center justify-between pt-3 border-t border-background-200/70">
                        <span className="text-sm font-semibold text-primary-600">{dest.price}</span>
                        <span className="text-xs text-foreground-500">{dest.duration}</span>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}