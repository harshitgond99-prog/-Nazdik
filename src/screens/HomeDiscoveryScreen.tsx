import { useEffect, useMemo, useState } from 'react';
import {
  BedDouble,
  Bell,
  Building2,
  ChevronDown,
  ChevronRight,
  Heart,
  Home,
  Landmark,
  LayoutGrid,
  LocateFixed,
  MapPin,
  Maximize2,
  Mountain,
  Search,
  SlidersHorizontal,
  Star,
  User,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import {
  APNA_GHAR_STATES,
  DEFAULT_BANNERS,
  FEATURED_PROPERTIES,
  HOME_CATEGORIES,
} from '../data/properties';
import { SafeImage } from '../components/SafeImage';

const CATEGORY_ICONS: Record<string, typeof Home> = {
  All: LayoutGrid,
  Houses: Home,
  Apartments: Building2,
  Villas: Landmark,
  Land: Mountain,
  Commercial: Building2,
};

const MODE_OPTIONS: Array<{ id: 'buy' | 'rent' | 'commercial'; label: string }> = [
  { id: 'buy', label: 'Buy' },
  { id: 'rent', label: 'Rent' },
  { id: 'commercial', label: 'Commercial' },
];

export function HomeDiscoveryScreen() {
  const {
    properties,
    savedIds,
    toggleSave,
    navigate,
    currentLocation,
    setCurrentLocation,
    notifications,
    markAllNotificationsRead,
    searchQuery,
    setSearchQuery,
    selectedStateFilter,
    setSelectedStateFilter,
    showToast,
  } = useApp();

  const [mode, setMode] = useState<'buy' | 'rent' | 'commercial'>('buy');
  const [activeCat, setActiveCat] = useState<string>('All');
  const [bannerIndex, setBannerIndex] = useState(0);
  const [stateLimit, setStateLimit] = useState(6);
  const [detectingLoc, setDetectingLoc] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);

  const unreadCount = notifications.filter((n) => !n.read).length;

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = window.setInterval(() => {
      setBannerIndex((prev) => (prev + 1) % DEFAULT_BANNERS.length);
    }, 4800);
    return () => window.clearInterval(timer);
  }, []);

  const handleDetectLocation = () => {
    if (detectingLoc) return;
    setDetectingLoc(true);
    if ('geolocation' in navigator) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          setCurrentLocation(
            `${pos.coords.latitude.toFixed(2)}°N, ${pos.coords.longitude.toFixed(2)}°E`
          );
          setDetectingLoc(false);
          showToast('Current location updated');
        },
        () => {
          setCurrentLocation('Delhi NCR, India');
          setDetectingLoc(false);
          showToast('Location set to Delhi NCR, India');
        },
        { timeout: 4000 }
      );
    } else {
      setCurrentLocation('Delhi NCR, India');
      setDetectingLoc(false);
    }
  };

  const popularList = useMemo(() => {
    return FEATURED_PROPERTIES.slice(0, 4).filter((p) => {
      if (activeCat === 'All') return true;
      if (activeCat === 'Villas') return p.category === 'Villa';
      if (activeCat === 'Apartments') return p.category === 'Apartment' || p.category === 'Penthouse';
      if (activeCat === 'Houses') return p.category === 'House' || p.category === 'Villa';
      return true;
    });
  }, [activeCat]);

  const recommendationList = useMemo(() => {
    return [properties[1] || FEATURED_PROPERTIES[1], FEATURED_PROPERTIES[3], FEATURED_PROPERTIES[4]];
  }, [properties]);

  const filteredStateProps = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return properties.filter((p) => {
      const stateOk =
        selectedStateFilter === 'All States' || p.state === selectedStateFilter;
      const modeOk =
        mode === 'buy'
          ? p.mode === 'buy' || p.mode === 'new'
          : mode === 'rent'
          ? p.mode === 'rent'
          : p.category === 'Commercial' || p.mode === 'new' || p.mode === 'buy';
      const catOk =
        activeCat === 'All' ||
        (activeCat === 'Houses' && (p.category === 'House' || p.category === 'Bungalow')) ||
        (activeCat === 'Apartments' && (p.category === 'Apartment' || p.category === 'Penthouse')) ||
        (activeCat === 'Villas' && (p.category === 'Villa' || p.category === 'Farmhouse')) ||
        (activeCat === 'Land' && p.category === 'Land') ||
        (activeCat === 'Commercial' && p.category === 'Commercial');
      const queryOk =
        !q ||
        `${p.title} ${p.loc} ${p.city} ${p.state} ${p.id} ${p.category}`
          .toLowerCase()
          .includes(q);
      return stateOk && modeOk && (catOk || activeCat === 'Land' || activeCat === 'Commercial') && queryOk;
    });
  }, [properties, selectedStateFilter, mode, activeCat, searchQuery]);

  const visibleStateProps = filteredStateProps.slice(0, stateLimit);
  const remainingCount = Math.max(0, filteredStateProps.length - stateLimit);

  return (
    <div className="min-h-screen w-full bg-light-surface dark:bg-dark-background flex flex-col">
      {/* Top Atmospheric Header & Search Bar */}
      <header className="anim-header bg-gradient-to-b from-light-secondary-container/65 via-light-surface to-light-surface dark:from-dark-secondary-container/30 dark:via-dark-background dark:to-dark-background text-light-on-surface dark:text-dark-on-surface">
        <div className="max-w-[1280px] mx-auto px-4 lg:px-8 pt-4 lg:pt-7 pb-3 lg:pb-5 flex flex-col gap-3.5 lg:gap-4">
          <div className="flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={handleDetectLocation}
              aria-label="Detect current location"
              className="flex-1 min-w-0 flex flex-col items-start text-left active:opacity-80 transition-opacity cursor-pointer"
            >
              <span className="inline-flex items-center gap-1.5">
                {detectingLoc ? (
                  <LocateFixed className="w-4 h-4 text-light-secondary dark:text-dark-secondary animate-spin shrink-0" />
                ) : (
                  <MapPin className="w-4 h-4 text-light-secondary dark:text-dark-secondary shrink-0" />
                )}
                <span className="font-label text-[11px] font-semibold tracking-wider text-light-on-surface-variant dark:text-dark-on-surface-variant leading-none">
                  {detectingLoc ? 'Detecting location' : 'Current location'}
                </span>
              </span>
              <span className="inline-flex items-center gap-1 max-w-full mt-1">
                <span className="font-title text-[16px] lg:text-[20px] font-bold truncate leading-tight">
                  {currentLocation}
                </span>
                <ChevronDown className="w-[18px] h-[18px] text-light-on-surface-variant dark:text-dark-on-surface-variant shrink-0" />
              </span>
            </button>

            <div className="flex items-center gap-2.5 shrink-0 relative">
              <button
                type="button"
                aria-label="Notifications"
                onClick={() => {
                  setNotifOpen((prev) => !prev);
                  if (!notifOpen && unreadCount > 0) {
                    markAllNotificationsRead();
                  }
                }}
                className="relative w-11 h-11 rounded-full bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container-high flex items-center justify-center transition-colors cursor-pointer"
              >
                <Bell className="w-[19px] h-[19px] anim-bell" />
                {unreadCount > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] px-1 rounded-full bg-light-error text-white font-mono text-[10px] font-bold flex items-center justify-center ring-2 ring-light-surface dark:ring-dark-background tabular-nums">
                    {unreadCount}
                  </span>
                )}
              </button>

              <button
                type="button"
                aria-label="Profile"
                onClick={() => navigate('profile')}
                className="lg:hidden w-11 h-11 rounded-full bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant hover:bg-light-surface-container-low flex items-center justify-center transition-colors cursor-pointer"
              >
                <User className="w-[19px] h-[19px]" />
              </button>

              {notifOpen && (
                <div className="absolute right-0 top-13 w-[300px] sm:w-[330px] rounded-2xl bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border border-light-outline-variant dark:border-dark-outline-variant shadow-xl p-3 z-50 flex flex-col gap-2">
                  <div className="flex items-center justify-between px-1 pb-1 border-b border-light-outline-variant/60 dark:border-dark-outline-variant">
                    <span className="font-title text-[14px] font-bold">Notifications</span>
                    <button
                      type="button"
                      onClick={() => setNotifOpen(false)}
                      className="font-label text-[12px] text-light-secondary hover:underline cursor-pointer"
                    >
                      Close
                    </button>
                  </div>
                  {notifications.map((n) => (
                    <button
                      key={n.id}
                      type="button"
                      onClick={() => {
                        setNotifOpen(false);
                        navigate(n.targetRoute, {
                          propertyId: n.propertyId,
                          agentTab: n.targetRoute === 'agent' ? 'tours' : undefined,
                        });
                      }}
                      className="text-left p-2.5 rounded-xl hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container transition-colors cursor-pointer"
                    >
                      <p className="font-label text-[13px] font-semibold leading-snug">
                        {n.title}
                      </p>
                      <p className="font-body text-[12px] text-light-on-surface-variant dark:text-dark-on-surface-variant mt-0.5 leading-snug">
                        {n.body}
                      </p>
                      <p className="font-mono text-[11px] text-light-on-surface-variant dark:text-dark-on-surface-variant mt-1">
                        {n.time}
                      </p>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Search Bar + Filter Button + Mode Switcher */}
          <div className="flex flex-col lg:flex-row lg:items-center gap-3">
            <div className="anim-up-1 flex items-center gap-2.5 flex-1 max-w-2xl">
              <div className="flex-1 min-w-0 bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant rounded-xl pl-3.5 pr-3 py-2.5 flex items-center gap-2.5 shadow-xs focus-within:ring-2 focus-within:ring-light-primary/20 dark:focus-within:ring-white/20">
                <Search className="w-[18px] h-[18px] text-light-on-surface dark:text-dark-on-surface shrink-0" />
                <label htmlFor="home-search" className="sr-only">
                  Search properties
                </label>
                <input
                  type="search"
                  id="home-search"
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setStateLimit(6);
                  }}
                  placeholder="Search by city, locality, or listing ID..."
                  className="flex-1 min-w-0 py-0 px-0 bg-transparent text-light-on-surface dark:text-dark-on-surface placeholder:text-light-on-surface-variant/75 dark:placeholder:text-dark-on-surface-variant border-0 text-[13px] lg:text-[14px] focus:outline-none focus:ring-0"
                />
              </div>
              <button
                type="button"
                aria-label="Open map and filters"
                onClick={() => navigate('explore')}
                className="w-11 h-11 rounded-xl bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary hover:bg-light-primary-container dark:hover:bg-white/90 active:scale-95 flex items-center justify-center shrink-0 transition-all cursor-pointer"
              >
                <SlidersHorizontal className="w-[18px] h-[18px]" />
              </button>
            </div>

            {/* Buy / Rent / Commercial Mode Switcher */}
            <div className="flex items-center gap-2" role="group" aria-label="Property mode">
              {MODE_OPTIONS.map((opt) => {
                const active = mode === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => {
                      setMode(opt.id);
                      setStateLimit(6);
                    }}
                    className={`px-4 py-2 rounded-full font-label text-[12px] lg:text-[13px] whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                      active
                        ? 'bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-semibold shadow-sm'
                        : 'bg-light-surface-container-low dark:bg-dark-surface-container text-light-on-surface-variant dark:text-dark-on-surface-variant font-medium hover:text-light-on-surface dark:hover:text-dark-on-surface'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </header>

      {/* Main Scrollable Content */}
      <main className="flex-1 w-full max-w-[1280px] mx-auto px-4 lg:px-8 pt-4 pb-28 lg:pb-14 flex flex-col gap-6 lg:gap-8">
        {/* Circular Property Categories Quick-Select Row */}
        <section className="anim-up-1" aria-label="Property Categories">
          <div className="flex items-start gap-3.5 lg:gap-5 overflow-x-auto no-scrollbar pb-1 -mx-1 px-1">
            {HOME_CATEGORIES.map((cat) => {
              const Icon = CATEGORY_ICONS[cat.id] || Home;
              const active = activeCat === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => {
                    setActiveCat(cat.id);
                    setStateLimit(6);
                  }}
                  className="shrink-0 flex flex-col items-center gap-1.5 group cursor-pointer active:scale-95 transition-transform"
                >
                  <span
                    className={`w-14 h-14 rounded-full border flex items-center justify-center transition-all ${
                      active
                        ? 'bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary border-light-primary dark:border-dark-primary shadow-md'
                        : 'bg-light-surface-container-lowest dark:bg-dark-surface-container text-light-on-surface dark:text-dark-on-surface border-light-outline-variant/80 dark:border-dark-outline-variant shadow-xs group-hover:bg-light-surface-container-low dark:group-hover:bg-dark-surface-container-high'
                    }`}
                  >
                    <Icon className="w-[21px] h-[21px]" strokeWidth={1.9} />
                  </span>
                  <span
                    className={`font-label text-[12px] whitespace-nowrap ${
                      active
                        ? 'text-light-on-surface dark:text-dark-on-surface font-semibold'
                        : 'text-light-on-surface-variant dark:text-dark-on-surface-variant font-medium'
                    }`}
                  >
                    {cat.name}
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        {/* Auto-Sliding Split-Card Promotional Banner */}
        <section aria-label="Featured offers" className="anim-up-2 flex flex-col gap-3">
          <div className="relative rounded-2xl lg:rounded-3xl overflow-hidden border border-light-outline-variant/80 dark:border-dark-outline-variant bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest shadow-xs">
            <div
              className="flex transition-transform duration-500 ease-out"
              style={{ transform: `translateX(-${bannerIndex * 100}%)` }}
            >
              {DEFAULT_BANNERS.map((slide) => (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() =>
                    navigate(slide.targetRoute, {
                      propertyId: slide.targetRoute === 'detail' ? 'p1' : undefined,
                      agentTab: slide.targetRoute === 'agent' ? 'post' : undefined,
                    })
                  }
                  className="w-full shrink-0 flex items-stretch text-left bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest group overflow-hidden min-h-[164px] lg:min-h-[248px] cursor-pointer"
                >
                  <div className="w-[56%] lg:w-[48%] p-4 sm:p-6 lg:p-10 flex flex-col justify-between gap-3">
                    <div className="flex flex-col gap-1.5 lg:gap-2.5">
                      <h2 className="font-headline text-[16px] sm:text-[20px] lg:text-[28px] font-bold text-light-on-surface dark:text-dark-on-surface leading-snug tracking-tight text-balance">
                        {slide.title}
                      </h2>
                      <p className="font-body text-[12px] sm:text-[13px] lg:text-[15px] text-light-on-surface-variant dark:text-dark-on-surface-variant leading-relaxed line-clamp-2 max-w-md">
                        {slide.subtitle}
                      </p>
                    </div>
                    <span className="self-start inline-flex items-center justify-center px-4 lg:px-6 py-2 lg:py-2.5 rounded-full bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-[12px] lg:text-[13px] font-semibold shadow-sm group-hover:opacity-90 transition-opacity whitespace-nowrap">
                      {slide.cta}
                    </span>
                  </div>
                  <div className="w-[44%] lg:w-[52%] relative overflow-hidden bg-light-surface-container-low dark:bg-dark-surface-container">
                    <SafeImage
                      src={slide.img}
                      alt={slide.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div
                      className="absolute inset-y-0 left-0 w-10 lg:w-20 bg-gradient-to-r from-light-surface-container-lowest dark:from-dark-surface-container-lowest to-transparent pointer-events-none"
                      aria-hidden="true"
                    />
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Slide Indicator Dots */}
          <div className="flex items-center justify-center gap-1.5" role="tablist" aria-label="Banner slides">
            {DEFAULT_BANNERS.map((slide, idx) => {
              const active = idx === bannerIndex;
              return (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-label={`Slide ${idx + 1}`}
                  aria-selected={active}
                  onClick={() => setBannerIndex(idx)}
                  className={`h-1.5 rounded-full transition-all duration-200 cursor-pointer ${
                    active
                      ? 'w-6 bg-light-primary dark:bg-dark-primary'
                      : 'w-1.5 bg-light-outline-variant dark:bg-dark-outline-variant'
                  }`}
                />
              );
            })}
          </div>
        </section>

        {/* Popular Properties */}
        <section className="anim-up-3 flex flex-col gap-3.5" aria-label="Popular Properties">
          <div className="flex items-center justify-between">
            <h2 className="font-headline text-[18px] lg:text-[22px] font-bold tracking-tight">
              Popular Properties
            </h2>
            <button
              type="button"
              onClick={() => navigate('explore')}
              className="inline-flex items-center gap-0.5 font-label text-[13px] font-semibold text-light-secondary dark:text-dark-secondary hover:opacity-80 transition-opacity cursor-pointer whitespace-nowrap"
            >
              <span>View all</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <div className="flex items-stretch gap-3.5 overflow-x-auto no-scrollbar snap-x snap-mandatory pb-1 -mx-1 px-1 lg:mx-0 lg:px-0 lg:grid lg:grid-cols-4 lg:gap-5">
            {popularList.map((prop) => {
              const isSaved = savedIds.includes(prop.id);
              return (
                <article
                  key={prop.id}
                  onClick={() => navigate('detail', { propertyId: prop.id })}
                  className="snap-start shrink-0 w-[256px] lg:w-auto rounded-3xl bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border border-light-outline-variant/80 dark:border-dark-outline-variant shadow-xs p-2 group hover:shadow-md transition-all flex flex-col cursor-pointer"
                >
                  <div className="relative h-[158px] lg:h-[178px] w-full rounded-2xl overflow-hidden bg-light-surface-container dark:bg-dark-surface-container">
                    <SafeImage
                      src={prop.img}
                      alt={prop.title}
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                    />
                    <div
                      className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-black/15 pointer-events-none"
                      aria-hidden="true"
                    />
                    <span className="absolute top-2.5 left-2.5 px-2.5 py-1 rounded-full bg-white/95 text-light-primary font-label text-[10px] font-semibold shadow-sm">
                      {prop.age || 'Ready'}
                    </span>
                    <button
                      type="button"
                      aria-label={isSaved ? `Remove ${prop.title} from saved` : `Save ${prop.title}`}
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleSave(prop.id);
                      }}
                      className={`absolute top-2.5 right-2.5 w-9 h-9 rounded-full backdrop-blur-sm border border-white/40 flex items-center justify-center hover:scale-105 active:scale-95 transition-all cursor-pointer ${
                        isSaved
                          ? 'bg-white text-light-error'
                          : 'bg-black/40 text-white'
                      }`}
                    >
                      <Heart
                        className="w-[17px] h-[17px]"
                        fill={isSaved ? 'currentColor' : 'none'}
                      />
                    </button>
                    <span className="absolute bottom-2.5 left-2.5 inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-black/60 backdrop-blur-sm font-mono text-[10px] font-semibold text-white tabular-nums">
                      <Star className="w-3 h-3 text-accent fill-accent" />
                      <span>{prop.rating || 4.8}</span>
                    </span>
                    <span className="absolute bottom-2.5 right-2.5 px-2.5 py-0.5 rounded-full bg-light-primary/90 text-white font-label text-[10px] font-semibold">
                      {prop.category}
                    </span>
                  </div>

                  <div className="px-2 pt-3 pb-1.5 flex flex-col gap-2 flex-1 justify-between">
                    <div>
                      <h3 className="font-title text-[15px] font-bold truncate">
                        {prop.title}
                      </h3>
                      <p className="font-body text-[12px] text-light-on-surface-variant dark:text-dark-on-surface-variant truncate flex items-center gap-1 mt-0.5">
                        <MapPin className="w-3.5 h-3.5 shrink-0" />
                        <span className="truncate">{prop.loc}</span>
                      </p>
                    </div>
                    <div className="pt-2 border-t border-light-outline-variant/60 dark:border-dark-outline-variant flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2.5 font-label text-[11px] text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
                        <span className="inline-flex items-center gap-1">
                          <BedDouble className="w-3.5 h-3.5" />
                          {prop.beds}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <Maximize2 className="w-3 h-3" />
                          {prop.sqft.replace(' sq.ft', ' ft²')}
                        </span>
                      </div>
                      <span className="font-mono text-[13px] font-bold text-light-primary dark:text-dark-primary tabular-nums shrink-0">
                        {prop.price}
                      </span>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* Recommendation */}
        <section className="flex flex-col gap-3.5" aria-label="Recommendation">
          <div className="flex items-center justify-between">
            <h2 className="font-headline text-[18px] lg:text-[22px] font-bold tracking-tight">
              Recommendation
            </h2>
            <button
              type="button"
              onClick={() => navigate('explore')}
              className="font-label text-[13px] font-semibold text-light-on-surface dark:text-dark-on-surface hover:underline cursor-pointer whitespace-nowrap"
            >
              See All
            </button>
          </div>

          <div className="flex items-stretch gap-3 overflow-x-auto no-scrollbar pb-1 lg:grid lg:grid-cols-3 lg:gap-4">
            {recommendationList.map((prop) => (
              <button
                key={`rec-${prop.id}`}
                type="button"
                onClick={() => navigate('detail', { propertyId: prop.id })}
                className="shrink-0 w-[268px] lg:w-auto p-3 rounded-2xl bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border border-light-outline-variant/80 dark:border-dark-outline-variant shadow-xs flex items-center gap-3.5 text-left hover:shadow-md transition-all cursor-pointer"
              >
                <SafeImage
                  src={prop.img}
                  alt={prop.title}
                  className="w-[78px] h-[78px] rounded-xl object-cover shrink-0"
                />
                <div className="flex-1 min-w-0 flex flex-col gap-1">
                  <h3 className="font-title text-[14px] font-bold truncate">
                    {prop.title}
                  </h3>
                  <span className="font-mono text-[15px] font-bold text-light-primary dark:text-dark-primary tabular-nums">
                    {prop.price}
                  </span>
                  <p className="inline-flex items-center gap-1 font-body text-[12px] text-light-on-surface-variant dark:text-dark-on-surface-variant truncate">
                    <MapPin className="w-3.5 h-3.5 shrink-0" />
                    <span className="truncate">{prop.loc}</span>
                  </p>
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* Explore by State */}
        <section className="flex flex-col gap-3.5" aria-label="Properties by state">
          <div className="flex items-baseline justify-between gap-2">
            <div>
              <h2 className="font-headline text-[18px] lg:text-[22px] font-bold tracking-tight">
                Explore by State
              </h2>
              <p className="font-body text-[12px] lg:text-[13px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Verified homes across 15 Indian states
              </p>
            </div>
            <span className="font-mono text-[12px] font-semibold text-light-secondary dark:text-dark-secondary tabular-nums whitespace-nowrap">
              {filteredStateProps.length} Homes
            </span>
          </div>

          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
            {['All States', ...APNA_GHAR_STATES].map((st) => {
              const active = selectedStateFilter === st;
              return (
                <button
                  key={st}
                  type="button"
                  onClick={() => {
                    setSelectedStateFilter(st);
                    setStateLimit(6);
                  }}
                  className={`shrink-0 px-3.5 py-2 rounded-full font-label text-[12px] font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                    active
                      ? 'bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary shadow-sm'
                      : 'bg-light-surface-container-lowest dark:bg-dark-surface-container text-light-on-surface dark:text-dark-on-surface border border-light-outline-variant dark:border-dark-outline-variant hover:bg-light-surface-container-low'
                  }`}
                >
                  {st}
                </button>
              );
            })}
          </div>

          {visibleStateProps.length === 0 ? (
            <div className="p-8 rounded-2xl bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border border-light-outline-variant dark:border-dark-outline-variant text-center flex flex-col items-center gap-3">
              <p className="font-title text-[15px] font-semibold">No matching properties</p>
              <p className="font-body text-[13px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Try clearing your search or selecting another state or category.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setSelectedStateFilter('All States');
                  setActiveCat('All');
                  setMode('buy');
                }}
                className="px-4 py-2 rounded-full bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-[12px] font-semibold cursor-pointer"
              >
                Reset filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
              {visibleStateProps.map((prop) => (
                <button
                  key={prop.id}
                  type="button"
                  onClick={() => navigate('detail', { propertyId: prop.id })}
                  className="p-2.5 rounded-2xl bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border border-light-outline-variant/80 dark:border-dark-outline-variant shadow-xs flex items-center gap-3 text-left hover:bg-light-surface-container-low/60 dark:hover:bg-dark-surface-container transition-colors cursor-pointer"
                >
                  <SafeImage
                    src={prop.img}
                    alt={prop.title}
                    loading="lazy"
                    className="w-20 h-20 rounded-xl object-cover shrink-0"
                  />
                  <div className="flex-1 min-w-0 flex flex-col gap-1">
                    <div className="flex items-center justify-between gap-2 text-[11px]">
                      <span className="font-label font-semibold text-light-secondary dark:text-dark-secondary truncate">
                        {prop.state}
                      </span>
                      <span className="font-mono text-light-on-surface-variant dark:text-dark-on-surface-variant shrink-0">
                        {prop.category}
                      </span>
                    </div>
                    <h3 className="font-title text-[14px] font-bold truncate">
                      {prop.title}
                    </h3>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[14px] font-bold text-light-primary dark:text-dark-primary tabular-nums">
                        {prop.price}
                      </span>
                      <span className="font-body text-[12px] text-light-on-surface-variant dark:text-dark-on-surface-variant truncate">
                        {prop.area}
                      </span>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          )}

          {remainingCount > 0 && (
            <button
              type="button"
              onClick={() => setStateLimit((prev) => prev + 9)}
              className="w-full lg:w-auto lg:self-center lg:px-8 py-3 rounded-full bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant font-label text-[13px] font-semibold shadow-xs hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container-high transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <span>Show More ({remainingCount} more)</span>
              <ChevronDown className="w-4 h-4" />
            </button>
          )}
        </section>
      </main>
    </div>
  );
}
