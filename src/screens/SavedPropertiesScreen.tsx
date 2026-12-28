import { useState } from 'react';
import {
  ArrowLeft,
  BedDouble,
  Heart,
  HeartOff,
  MapPin,
  Maximize2,
  Phone,
  Star,
} from 'lucide-react';
import { SafeImage } from '../components/SafeImage';
import { useApp } from '../context/AppContext';

type SavedFilter = 'All' | 'Villas' | 'Apartments' | 'For Rent';

const FILTERS: { id: SavedFilter; label: string; hiLabel: string }[] = [
  { id: 'All', label: 'All', hiLabel: 'सभी' },
  { id: 'Villas', label: 'Villas', hiLabel: 'विला' },
  { id: 'Apartments', label: 'Apartments', hiLabel: 'अपार्टमेंट' },
  { id: 'For Rent', label: 'For Rent', hiLabel: 'किराए पर' },
];

export function SavedPropertiesScreen() {
  const {
    properties,
    savedIds,
    toggleSave,
    navigate,
    previousRoute,
    language,
  } = useApp();

  const [activeFilter, setActiveFilter] = useState<SavedFilter>('All');
  const [poppingId, setPoppingId] = useState<string | null>(null);

  const savedProperties = properties.filter((p) => savedIds.includes(p.id));

  const filtered = savedProperties.filter((p) => {
    if (activeFilter === 'All') return true;
    if (activeFilter === 'Villas') {
      return p.category.toLowerCase().includes('villa') || p.category.toLowerCase().includes('bungalow');
    }
    if (activeFilter === 'Apartments') {
      return (
        p.category.toLowerCase().includes('apartment') ||
        p.category.toLowerCase().includes('penthouse')
      );
    }
    if (activeFilter === 'For Rent') {
      return p.mode === 'rent';
    }
    return true;
  });

  const handleBack = () => {
    if (previousRoute && previousRoute !== 'saved' && previousRoute !== 'splash' && previousRoute !== 'login') {
      navigate(previousRoute);
    } else {
      navigate('home');
    }
  };

  const handleToggleHeart = (id: string) => {
    setPoppingId(id);
    window.setTimeout(() => {
      toggleSave(id);
      setPoppingId((prev) => (prev === id ? null : prev));
    }, 180);
  };

  return (
    <div className="min-h-screen bg-light-background dark:bg-dark-background pb-28 lg:pb-12">
      {/* Header */}
      <header className="sticky top-0 lg:top-[68px] z-20 bg-light-background/95 dark:bg-dark-background/95 backdrop-blur-md border-b border-light-outline-variant dark:border-dark-outline-variant">
        <div className="max-w-7xl mx-auto px-4 lg:px-8 h-16 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={handleBack}
              aria-label="Go back"
              className="w-10 h-10 rounded-full bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant flex items-center justify-center text-light-on-surface dark:text-dark-on-surface hover:bg-light-surface-container dark:hover:bg-dark-surface-container-high transition-colors shrink-0 cursor-pointer"
            >
              <ArrowLeft className="w-[18px] h-[18px]" />
            </button>
            <div className="min-w-0">
              <h1 className="font-headline text-[20px] font-bold tracking-tight text-light-on-surface dark:text-dark-on-surface truncate">
                {language === 'hi' ? 'सेव्ड होम' : 'Saved Homes'}
              </h1>
              <p className="text-[12px] text-light-on-surface-variant dark:text-dark-on-surface-variant truncate">
                {language === 'hi'
                  ? 'आपके पसंदीदा और शॉर्टलिस्ट किए गए घर'
                  : 'Your shortlisted verified properties'}
              </p>
            </div>
          </div>

          <span className="font-mono text-[12px] font-semibold px-3 py-1 rounded-full bg-light-surface-container dark:bg-dark-surface-container text-light-on-surface dark:text-dark-on-surface whitespace-nowrap shrink-0">
            {filtered.length} {language === 'hi' ? 'सेव्ड' : 'saved'}
          </span>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 lg:px-8 pt-5">
        {/* Category Filter Pills */}
        <div
          className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 mb-5"
          role="tablist"
          aria-label="Filter saved properties"
        >
          {FILTERS.map((f) => {
            const active = activeFilter === f.id;
            return (
              <button
                key={f.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveFilter(f.id)}
                className={`h-9 px-4 rounded-full text-[13px] font-semibold whitespace-nowrap shrink-0 transition-all cursor-pointer ${
                  active
                    ? 'bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary shadow-sm'
                    : 'bg-light-surface-container-lowest dark:bg-dark-surface-container text-light-on-surface-variant dark:text-dark-on-surface-variant border border-light-outline-variant dark:border-dark-outline-variant hover:text-light-on-surface dark:hover:text-dark-on-surface'
                }`}
              >
                {language === 'hi' ? f.hiLabel : f.label}
              </button>
            );
          })}
        </div>

        {/* Empty State */}
        {filtered.length === 0 ? (
          <div className="anim-up-1 mt-12 flex flex-col items-center justify-center text-center px-6 py-14 rounded-3xl bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border border-light-outline-variant dark:border-dark-outline-variant max-w-md mx-auto">
            <div className="w-16 h-16 rounded-full bg-light-surface-container dark:bg-dark-surface-container flex items-center justify-center mb-4">
              <HeartOff className="w-7 h-7 text-light-on-surface-variant dark:text-dark-on-surface-variant" />
            </div>
            <h2 className="font-headline text-[18px] font-bold text-light-on-surface dark:text-dark-on-surface">
              {language === 'hi' ? 'कोई सेव्ड घर नहीं मिला' : 'No saved homes yet'}
            </h2>
            <p className="mt-1.5 text-[14px] text-light-on-surface-variant dark:text-dark-on-surface-variant max-w-[280px]">
              {activeFilter === 'All'
                ? language === 'hi'
                  ? 'दिल आइकन पर टैप करके अपनी पसंदीदा प्रॉपर्टी यहाँ सेव करें।'
                  : 'Tap the heart icon on any home to keep it handy for tours and comparisons.'
                : language === 'hi'
                  ? 'इस फ़िल्टर में कोई सेव्ड प्रॉपर्टी नहीं है।'
                  : `No saved homes match "${activeFilter}". Try switching to All.`}
            </p>
            <button
              type="button"
              onClick={() =>
                activeFilter === 'All' ? navigate('explore') : setActiveFilter('All')
              }
              className="mt-6 h-11 px-6 rounded-full bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary text-[13px] font-semibold hover:bg-light-primary-container transition-colors cursor-pointer"
            >
              {activeFilter === 'All'
                ? language === 'hi'
                  ? 'घर खोजें'
                  : 'Explore Homes'
                : language === 'hi'
                  ? 'सभी दिखाएँ'
                  : 'Show All Saved'}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6">
            {filtered.map((prop, idx) => (
              <article
                key={prop.id}
                className={`group rounded-2xl overflow-hidden bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border border-light-outline-variant dark:border-dark-outline-variant shadow-[0_2px_12px_rgba(17,19,21,0.04)] hover:shadow-[0_12px_32px_rgba(17,19,21,0.08)] transition-all flex flex-col ${
                  idx === 0 ? 'anim-up-1' : idx === 1 ? 'anim-up-2' : 'anim-up-3'
                }`}
              >
                {/* Image container */}
                <div className="relative aspect-[16/10] overflow-hidden bg-light-surface-container dark:bg-dark-surface-container">
                  <button
                    type="button"
                    onClick={() => navigate('detail', { propertyId: prop.id })}
                    className="w-full h-full block cursor-pointer text-left"
                  >
                    <SafeImage
                      src={prop.img}
                      alt={prop.title}
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                    />
                  </button>

                  {/* Top left mode tag */}
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-light-primary/85 text-white text-[11px] font-semibold backdrop-blur-sm">
                    {prop.mode === 'rent' ? 'For Rent' : prop.mode === 'new' ? 'New Launch' : 'For Sale'}
                  </span>

                  {/* Heart removal button */}
                  <button
                    type="button"
                    onClick={() => handleToggleHeart(prop.id)}
                    aria-label={`Remove ${prop.title} from saved homes`}
                    className={`absolute top-3 right-3 w-9 h-9 rounded-full bg-white/95 dark:bg-dark-surface-container-lowest/95 shadow-sm flex items-center justify-center cursor-pointer transition-transform ${
                      poppingId === prop.id ? 'animate-heart-pop scale-110' : 'hover:scale-105'
                    }`}
                  >
                    <Heart className="w-[18px] h-[18px] text-rose-500 fill-rose-500" />
                  </button>
                </div>

                {/* Body */}
                <div className="p-4 flex flex-col flex-1">
                  <div className="flex items-start justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => navigate('detail', { propertyId: prop.id })}
                      className="text-left min-w-0 cursor-pointer"
                    >
                      <h2 className="font-title text-[16px] font-bold text-light-on-surface dark:text-dark-on-surface truncate group-hover:text-light-secondary transition-colors">
                        {prop.title}
                      </h2>
                    </button>
                    {prop.rating && (
                      <span className="flex items-center gap-1 text-[12px] font-semibold text-light-on-surface dark:text-dark-on-surface shrink-0">
                        <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                        {prop.rating.toFixed(1)}
                      </span>
                    )}
                  </div>

                  <p className="mt-1 flex items-center gap-1 text-[12px] text-light-on-surface-variant dark:text-dark-on-surface-variant truncate">
                    <MapPin className="w-3.5 h-3.5 shrink-0" />
                    <span className="truncate">{prop.loc}</span>
                  </p>

                  {/* Specs row */}
                  <div className="mt-3 flex items-center gap-4 text-[12px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    <span className="flex items-center gap-1">
                      <BedDouble className="w-3.5 h-3.5" />
                      {prop.beds}
                    </span>
                    <span className="flex items-center gap-1">
                      <Maximize2 className="w-3.5 h-3.5" />
                      {prop.sqft}
                    </span>
                    <span className="ml-auto text-[11px] font-medium text-emerald-700 dark:text-emerald-400">
                      {prop.rera ? 'RERA Verified' : prop.category}
                    </span>
                  </div>

                  <div className="mt-4 pt-3 border-t border-light-outline-variant dark:border-dark-outline-variant flex items-center justify-between gap-2">
                    <div>
                      <span className="block font-headline text-[18px] font-bold text-light-on-surface dark:text-dark-on-surface tracking-tight">
                        {prop.price}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => navigate('detail', { propertyId: prop.id })}
                        className="h-9 px-3.5 rounded-full bg-light-surface-container dark:bg-dark-surface-container text-light-on-surface dark:text-dark-on-surface text-[12px] font-semibold hover:bg-light-surface-container-high dark:hover:bg-dark-surface-container-high transition-colors cursor-pointer"
                      >
                        {language === 'hi' ? 'देखें' : 'View'}
                      </button>
                      <a
                        href="tel:+919876543210"
                        className="h-9 px-3.5 rounded-full bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary text-[12px] font-semibold flex items-center gap-1.5 hover:bg-light-primary-container transition-colors"
                      >
                        <Phone className="w-3.5 h-3.5" />
                        {language === 'hi' ? 'कॉल' : 'Call'}
                      </a>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
