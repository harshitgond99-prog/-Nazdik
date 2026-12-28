import { FormEvent, useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  BadgeCheck,
  BedDouble,
  CalendarCheck,
  Car,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Heart,
  MapPin,
  Maximize2,
  MessageCircle,
  MoreVertical,
  Navigation,
  Phone,
  Send,
  Share2,
  Star,
  X,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { IMAGES } from '../data/properties';
import { SafeImage } from '../components/SafeImage';

export function PropertyDetailScreen() {
  const {
    selectedProperty: prop,
    properties,
    savedIds,
    toggleSave,
    navigate,
    previousRoute,
    addTour,
    showToast,
  } = useApp();

  const gallery = useMemo(
    () =>
      prop.gallery && prop.gallery.length > 0
        ? prop.gallery
        : [prop.img, IMAGES.modernLiving, IMAGES.penthouseTerrace, IMAGES.terracottaVilla],
    [prop]
  );

  const [slideIdx, setSlideIdx] = useState(0);
  const [moreMenuOpen, setMoreMenuOpen] = useState(false);
  const [expandedDesc, setExpandedDesc] = useState(false);
  const [advisorModalOpen, setAdvisorModalOpen] = useState(false);
  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const [bookingSubmitted, setBookingSubmitted] = useState(false);
  const [moreFilter, setMoreFilter] = useState<'all' | 'Villa' | 'Apartment' | 'House' | 'rent'>('all');

  const [bookingName, setBookingName] = useState('');
  const [bookingPhone, setBookingPhone] = useState('');
  const [bookingDate, setBookingDate] = useState(() => {
    const tomorrow = new Date(Date.now() + 86400000);
    return tomorrow.toISOString().split('T')[0];
  });
  const [bookingNote, setBookingNote] = useState('');

  useEffect(() => {
    setSlideIdx(0);
    setExpandedDesc(false);
    setMoreMenuOpen(false);
  }, [prop.id]);

  const isSaved = savedIds.includes(prop.id);

  const fullDesc =
    prop.desc ||
    `${prop.title} offers modern luxury, Vastu-compliant sunlit layouts, and refined finishes in ${prop.loc}. RERA verified title (${prop.reraId || 'RERA Verified'}).`;
  const shortDesc = fullDesc.length > 135 ? `${fullDesc.slice(0, 135)}...` : fullDesc;

  const moreProperties = useMemo(() => {
    return properties
      .filter((p) => p.id !== prop.id)
      .filter((p) => {
        if (moreFilter === 'all') return true;
        if (moreFilter === 'rent') return p.mode === 'rent';
        return p.category === moreFilter;
      })
      .slice(0, 4);
  }, [properties, prop.id, moreFilter]);

  const handleShare = async () => {
    setMoreMenuOpen(false);
    try {
      if (navigator.share) {
        await navigator.share({
          title: `${prop.title} — ${prop.price}`,
          text: `Check out ${prop.title} in ${prop.loc}`,
          url: window.location.href,
        });
      } else if (navigator.clipboard) {
        await navigator.clipboard.writeText(window.location.href);
      }
    } catch {
      // ignore cancel
    }
    showToast('Property link copied');
  };

  const handleBookSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!bookingName.trim() || !bookingPhone.trim()) return;
    addTour({
      slotLabel: `${bookingDate} · 11:00 AM`,
      visitorNames: bookingName.trim(),
      propertyTitle: prop.title,
      date: bookingDate,
      phone: `+91 ${bookingPhone.replace(/\D/g, '').slice(-10)}`,
    });
    setBookingSubmitted(true);
    showToast('Visit request sent to advisor');
  };

  const waUrl = `https://wa.me/919876543210?text=${encodeURIComponent(
    `Hi, I'm interested in ${prop.title} (${prop.price}) in ${prop.loc}`
  )}`;

  return (
    <div className="min-h-screen w-full bg-light-surface-container-lowest dark:bg-dark-background">
      <div className="w-full max-w-[1280px] mx-auto lg:grid lg:grid-cols-12 lg:gap-8 lg:px-8 lg:py-8">
        {/* Hero Gallery (Left 7 cols on Desktop) */}
        <section
          className="relative w-full lg:col-span-7 overflow-hidden lg:rounded-3xl lg:h-[540px] lg:sticky lg:top-[96px]"
          aria-label="Property hero gallery"
        >
          <div
            className="flex h-[340px] sm:h-[400px] lg:h-full transition-transform duration-500 ease-out"
            style={{ transform: `translateX(-${slideIdx * 100}%)` }}
          >
            {gallery.map((src, idx) => (
              <SafeImage
                key={`${prop.id}-${idx}`}
                src={src}
                alt={`${prop.title} view ${idx + 1}`}
                className="w-full h-full object-cover shrink-0"
              />
            ))}
          </div>

          <div
            className="absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-black/35 to-transparent pointer-events-none"
            aria-hidden="true"
          />

          {/* Gallery Nav Controls */}
          <button
            type="button"
            aria-label="Previous photo"
            onClick={() => setSlideIdx((prev) => (prev - 1 + gallery.length) % gallery.length)}
            className="hidden sm:flex absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 text-light-primary items-center justify-center shadow-md hover:bg-white cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            type="button"
            aria-label="Next photo"
            onClick={() => setSlideIdx((prev) => (prev + 1) % gallery.length)}
            className="hidden sm:flex absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 text-light-primary items-center justify-center shadow-md hover:bg-white cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" />
          </button>

          <div className="absolute bottom-9 lg:bottom-5 right-4 z-20 px-3 py-1 rounded-full bg-black/70 backdrop-blur-xs text-white font-mono text-[11px] font-semibold tabular-nums">
            {slideIdx + 1} / {gallery.length}
          </div>

          {/* Floating Back & Options Header */}
          <div className="anim-header absolute top-4 left-4 right-4 flex items-center justify-between z-20">
            <button
              type="button"
              aria-label="Go back"
              onClick={() => navigate(previousRoute === 'detail' ? 'home' : previousRoute)}
              className="w-11 h-11 rounded-full bg-white/95 shadow-sm flex items-center justify-center text-light-primary hover:bg-light-surface-container-low transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-2 relative">
              <button
                type="button"
                aria-label={isSaved ? 'Remove from saved' : 'Save property'}
                onClick={() => toggleSave(prop.id)}
                className={`w-11 h-11 rounded-full bg-white/95 shadow-sm flex items-center justify-center transition-colors cursor-pointer ${
                  isSaved ? 'text-light-error' : 'text-light-primary'
                }`}
              >
                <Heart className="w-5 h-5" fill={isSaved ? 'currentColor' : 'none'} />
              </button>

              <button
                type="button"
                aria-label="Property options"
                aria-expanded={moreMenuOpen}
                onClick={() => setMoreMenuOpen((prev) => !prev)}
                className="w-11 h-11 rounded-full bg-white/95 shadow-sm flex items-center justify-center text-light-primary hover:bg-light-surface-container-low transition-colors cursor-pointer"
              >
                <MoreVertical className="w-5 h-5" />
              </button>

              {moreMenuOpen && (
                <div className="absolute right-0 top-13 w-48 rounded-2xl bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border border-light-outline-variant dark:border-dark-outline-variant shadow-xl p-1.5 flex flex-col gap-1 z-30">
                  <button
                    type="button"
                    onClick={() => {
                      toggleSave(prop.id);
                      setMoreMenuOpen(false);
                    }}
                    className="w-full px-3 py-2.5 rounded-xl text-left font-label text-[13px] hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container flex items-center gap-2.5 cursor-pointer"
                  >
                    <Heart
                      className={`w-4 h-4 ${isSaved ? 'text-light-error' : ''}`}
                      fill={isSaved ? 'currentColor' : 'none'}
                    />
                    <span>{isSaved ? 'Saved' : 'Save Property'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleShare}
                    className="w-full px-3 py-2.5 rounded-xl text-left font-label text-[13px] hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container flex items-center gap-2.5 cursor-pointer"
                  >
                    <Share2 className="w-4 h-4" />
                    <span>Share Link</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Main Detail Body (Right 5 cols on Desktop) */}
        <main className="anim-sheet flex-1 -mt-6 lg:mt-0 lg:col-span-5 relative z-10 rounded-t-[28px] lg:rounded-none px-4 lg:px-0 pt-4 lg:pt-0 pb-28 lg:pb-12 flex flex-col gap-5 bg-light-surface-container-lowest dark:bg-dark-background shadow-[0_-8px_24px_rgba(15,23,42,0.06)] lg:shadow-none">
          <div className="lg:hidden w-10 h-1 rounded-full bg-light-outline-variant dark:bg-dark-outline-variant mx-auto -mb-1" />

          {/* Summary */}
          <section className="flex flex-col gap-1.5" aria-label="Property summary">
            <div className="flex items-baseline justify-between gap-3">
              <h1 className="font-headline text-[22px] lg:text-[26px] leading-tight font-bold text-balance">
                {prop.title}
              </h1>
              <span className="font-mono text-[20px] lg:text-[22px] leading-tight font-bold text-light-primary dark:text-dark-primary tabular-nums shrink-0">
                {prop.price}
              </span>
            </div>

            <div className="flex items-center gap-2 flex-wrap text-[13px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
              <span className="inline-flex items-center gap-1">
                <MapPin className="w-4 h-4 shrink-0" />
                <span>{prop.loc}</span>
              </span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{prop.distanceKm || 2.4} km away</span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1 font-semibold text-light-on-surface dark:text-dark-on-surface tabular-nums">
                <Star className="w-4 h-4 text-accent fill-accent" />
                <span>{prop.rating || 4.9}/5</span>
              </span>
            </div>
          </section>

          {/* 3-Column Spec Cards */}
          <section className="grid grid-cols-3 gap-2.5" aria-label="Property specifications">
            <div className="p-3 rounded-2xl bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border border-light-outline-variant dark:border-dark-outline-variant flex flex-col gap-2">
              <span className="w-8 h-8 rounded-xl bg-light-surface-container-low dark:bg-dark-surface-container flex items-center justify-center">
                <Maximize2 className="w-4 h-4" />
              </span>
              <div className="flex flex-col">
                <span className="font-body text-[11px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  Area
                </span>
                <span className="font-title text-[13px] font-bold tabular-nums">{prop.sqft}</span>
              </div>
            </div>

            <div className="p-3 rounded-2xl bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border border-light-outline-variant dark:border-dark-outline-variant flex flex-col gap-2">
              <span className="w-8 h-8 rounded-xl bg-light-surface-container-low dark:bg-dark-surface-container flex items-center justify-center">
                <BedDouble className="w-4 h-4" />
              </span>
              <div className="flex flex-col">
                <span className="font-body text-[11px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  Rooms
                </span>
                <span className="font-title text-[13px] font-bold tabular-nums">{prop.beds}</span>
              </div>
            </div>

            <div className="p-3 rounded-2xl bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border border-light-outline-variant dark:border-dark-outline-variant flex flex-col gap-2">
              <span className="w-8 h-8 rounded-xl bg-light-surface-container-low dark:bg-dark-surface-container flex items-center justify-center">
                <Car className="w-4 h-4" />
              </span>
              <div className="flex flex-col">
                <span className="font-body text-[11px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  Parking
                </span>
                <span className="font-title text-[13px] font-bold truncate">
                  {prop.parking || 'Dual Garage'}
                </span>
              </div>
            </div>
          </section>

          {/* Preview Strip */}
          <section className="flex flex-col gap-2.5" aria-label="Preview photos">
            <h2 className="font-title text-[16px] font-bold">Preview</h2>
            <div className="flex items-center gap-2.5 overflow-x-auto no-scrollbar pb-1">
              {gallery.map((src, idx) => (
                <button
                  key={`thumb-${idx}`}
                  type="button"
                  onClick={() => setSlideIdx(idx)}
                  className={`w-[92px] h-[68px] shrink-0 rounded-2xl overflow-hidden border-2 transition-all cursor-pointer ${
                    idx === slideIdx
                      ? 'border-light-primary dark:border-dark-primary'
                      : 'border-transparent opacity-80 hover:opacity-100'
                  }`}
                >
                  <SafeImage src={src} alt={`Thumbnail ${idx + 1}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </section>

          {/* Descriptions */}
          <section className="flex flex-col gap-2" aria-label="Descriptions">
            <h2 className="font-title text-[16px] font-bold">Descriptions</h2>
            <p className="font-body text-[14px] text-light-on-surface-variant dark:text-dark-on-surface-variant leading-relaxed">
              {expandedDesc ? fullDesc : shortDesc}{' '}
              {fullDesc.length > 135 && (
                <button
                  type="button"
                  onClick={() => setExpandedDesc((prev) => !prev)}
                  className="font-label text-[13px] font-semibold text-light-primary dark:text-dark-primary hover:underline ml-0.5 cursor-pointer"
                >
                  {expandedDesc ? 'Show less' : 'Read more'}
                </button>
              )}
            </p>
          </section>

          {/* Location Map Preview */}
          <section className="flex flex-col gap-2.5" aria-label="Property location">
            <div className="flex items-center justify-between">
              <h2 className="font-title text-[16px] font-bold">Location</h2>
              <span className="font-label text-[12px] font-semibold text-emerald-700 dark:text-emerald-400">
                Live route preview
              </span>
            </div>

            <div className="rounded-2xl border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container overflow-hidden">
              <div className="relative h-36 w-full overflow-hidden bg-[#EEF1F4] dark:bg-[#1B1F27]">
                <svg className="w-full h-full" viewBox="0 0 360 144" preserveAspectRatio="none" aria-hidden="true">
                  <rect x="18" y="14" width="68" height="42" rx="10" fill="#DDECE2" className="dark:opacity-25" />
                  <rect x="255" y="78" width="88" height="50" rx="12" fill="#DDECE2" className="dark:opacity-25" />
                  <rect x="115" y="18" width="90" height="36" rx="8" fill="#E4E8EE" className="dark:opacity-15" />
                  <rect x="14" y="76" width="84" height="48" rx="8" fill="#E4E8EE" className="dark:opacity-15" />
                  <path d="M0 64 H360 M0 112 H360 M102 0 V144 M236 0 V144" stroke="#FFFFFF" strokeWidth="7" fill="none" className="dark:opacity-15" />
                  <path d="M0 132 Q130 92 220 52 T360 18" stroke="#FFFFFF" strokeWidth="9" fill="none" className="dark:opacity-20" />
                  <path d="M38 112 Q102 106 135 84 T180 72" stroke="#3B5BDB" strokeWidth="2.5" strokeDasharray="5 4" strokeLinecap="round" fill="none" />
                </svg>

                <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
                  <span className="px-2.5 py-1 rounded-full bg-light-primary text-white font-label text-[11px] font-semibold shadow-md whitespace-nowrap mb-1">
                    {prop.title.split(' ').slice(0, 2).join(' ')}
                  </span>
                  <span className="w-3.5 h-3.5 rounded-full bg-light-primary border-2 border-white shadow" />
                </div>

                <div className="absolute left-6 bottom-4 flex items-center gap-1.5">
                  <span className="w-3.5 h-3.5 rounded-full bg-light-secondary border-2 border-white shadow" />
                  <span className="px-2 py-0.5 rounded-full bg-white/95 font-label text-[10px] font-semibold text-light-primary shadow-xs">
                    You
                  </span>
                </div>
              </div>

              <div className="p-3 bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="font-label text-[13px] font-semibold truncate">{prop.loc}</p>
                  <p className="font-body text-[12px] text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
                    {prop.distanceKm || 2.4} km away · {prop.driveMin || 8} min drive
                  </p>
                </div>
                <a
                  href={`https://maps.google.com/?q=${encodeURIComponent(prop.loc)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3.5 h-9 rounded-full bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-[12px] font-semibold inline-flex items-center gap-1.5 shrink-0 hover:opacity-90 transition-opacity"
                >
                  <Navigation className="w-3.5 h-3.5" />
                  <span>Directions</span>
                </a>
              </div>
            </div>
          </section>

          {/* Listed By Advisor Card + Booking CTA */}
          <section aria-label="Listed by" className="flex flex-col gap-3">
            <button
              type="button"
              onClick={() => setAdvisorModalOpen(true)}
              className="w-full p-3.5 rounded-2xl bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border border-light-outline-variant dark:border-dark-outline-variant flex items-center justify-between gap-3 hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container transition-colors text-left cursor-pointer"
            >
              <div className="flex items-center gap-3 min-w-0">
                <SafeImage
                  src={IMAGES.agentRohan}
                  alt={prop.owner || 'Rohan Malhotra'}
                  className="w-12 h-12 rounded-full object-cover border border-light-outline-variant dark:border-dark-outline-variant shrink-0"
                />
                <div className="min-w-0">
                  <div className="flex items-center gap-1">
                    <p className="font-title text-[15px] font-bold truncate">
                      {prop.owner || 'Rohan Malhotra'}
                    </p>
                    <BadgeCheck className="w-4 h-4 text-light-secondary dark:text-dark-secondary shrink-0" />
                  </div>
                  <p className="font-body text-[12px] text-light-on-surface-variant dark:text-dark-on-surface-variant truncate">
                    Verified Advisor · 12 Listings
                  </p>
                </div>
              </div>
              <span className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-light-surface-container-low dark:bg-dark-surface-container font-label text-[12px] font-semibold shrink-0">
                <span>Profile</span>
                <ChevronRight className="w-4 h-4" />
              </span>
            </button>

            <button
              type="button"
              onClick={() => {
                setBookingSubmitted(false);
                setBookingModalOpen(true);
              }}
              className="w-full h-12 px-5 rounded-2xl bg-light-primary dark:bg-dark-primary hover:bg-light-primary-container dark:hover:bg-white/90 text-light-on-primary dark:text-dark-on-primary font-label text-[15px] font-semibold flex items-center justify-center gap-2 shadow-sm transition-colors cursor-pointer"
            >
              <CalendarCheck className="w-5 h-5" />
              <span>Book Visit Now</span>
            </button>

            {/* Inline Desktop WhatsApp + Call Buttons */}
            <div className="hidden lg:grid grid-cols-2 gap-2.5">
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="h-11 px-4 rounded-full bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 text-emerald-900 dark:text-emerald-200 font-label text-[14px] font-semibold flex items-center justify-center gap-2 hover:bg-emerald-100 dark:hover:bg-emerald-900/60 transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp</span>
              </a>
              <a
                href="tel:+919876543210"
                className="h-11 px-4 rounded-full bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant font-label text-[14px] font-semibold flex items-center justify-center gap-2 hover:bg-light-surface-container transition-colors"
              >
                <Phone className="w-4 h-4" />
                <span>Call Advisor</span>
              </a>
            </div>
          </section>

          {/* More Properties */}
          <section className="flex flex-col gap-3 pt-4 border-t border-light-outline-variant dark:border-dark-outline-variant" aria-label="More properties">
            <div className="flex items-center justify-between gap-2">
              <div>
                <h2 className="font-title text-[17px] font-bold">More Properties</h2>
                <p className="font-body text-[12px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  Explore similar verified listings
                </p>
              </div>
              <button
                type="button"
                onClick={() => navigate('explore')}
                className="inline-flex items-center gap-0.5 font-label text-[12px] font-semibold text-light-secondary dark:text-dark-secondary hover:underline cursor-pointer"
              >
                <span>View All</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-0.5">
              {(
                [
                  { id: 'all', label: 'All' },
                  { id: 'Villa', label: 'Villas' },
                  { id: 'Apartment', label: 'Apartments' },
                  { id: 'House', label: 'Houses' },
                  { id: 'rent', label: 'Rentals' },
                ] as const
              ).map((chip) => {
                const active = moreFilter === chip.id;
                return (
                  <button
                    key={chip.id}
                    type="button"
                    onClick={() => setMoreFilter(chip.id)}
                    className={`px-3.5 py-1.5 rounded-full font-label text-[12px] font-semibold shrink-0 cursor-pointer transition-colors ${
                      active
                        ? 'bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary'
                        : 'bg-light-surface-container-low dark:bg-dark-surface-container text-light-on-surface-variant dark:text-dark-on-surface-variant border border-light-outline-variant dark:border-dark-outline-variant'
                    }`}
                  >
                    {chip.label}
                  </button>
                );
              })}
            </div>

            <div className="flex flex-col gap-3">
              {moreProperties.map((item) => (
                <article
                  key={item.id}
                  onClick={() => navigate('detail', { propertyId: item.id })}
                  className="rounded-2xl bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border border-light-outline-variant/80 dark:border-dark-outline-variant p-2.5 flex items-center gap-3 hover:shadow-sm transition-all cursor-pointer"
                >
                  <SafeImage
                    src={item.img}
                    alt={item.title}
                    loading="lazy"
                    className="w-24 h-24 rounded-xl object-cover shrink-0"
                  />
                  <div className="flex-1 min-w-0 flex flex-col gap-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[14px] font-bold tabular-nums">
                        {item.price}
                      </span>
                      <span className="inline-flex items-center gap-1 font-label text-[12px] font-semibold tabular-nums">
                        <Star className="w-3.5 h-3.5 text-accent fill-accent" />
                        {item.rating || 4.8}
                      </span>
                    </div>
                    <h3 className="font-title text-[14px] font-semibold truncate">
                      {item.title}
                    </h3>
                    <p className="inline-flex items-center gap-1 font-body text-[12px] text-light-on-surface-variant dark:text-dark-on-surface-variant truncate">
                      <MapPin className="w-3.5 h-3.5 shrink-0" />
                      <span className="truncate">{item.loc}</span>
                    </p>
                    <div className="flex items-center justify-between pt-0.5 text-[12px]">
                      <span className="text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
                        {item.beds} · {item.sqft}
                      </span>
                      <span className="inline-flex items-center gap-0.5 font-label font-semibold text-light-primary dark:text-dark-primary">
                        View
                        <ArrowRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>
        </main>
      </div>

      {/* Mobile Sticky Bottom Floating WhatsApp + Call Bar */}
      <div className="lg:hidden fixed bottom-4 left-1/2 -translate-x-1/2 w-[calc(100%-24px)] max-w-[380px] z-30 p-2 rounded-full bg-white/95 dark:bg-dark-surface-container-high/95 backdrop-blur-md border border-light-outline-variant dark:border-dark-outline-variant shadow-xl flex items-center gap-2.5">
        <a
          href={waUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 h-12 px-4 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-900 font-label text-[15px] font-semibold flex items-center justify-center gap-2 hover:bg-emerald-100 transition-colors"
        >
          <MessageCircle className="w-[19px] h-[19px]" />
          <span>WhatsApp</span>
        </a>
        <a
          href="tel:+919876543210"
          className="flex-1 h-12 px-4 rounded-full bg-light-primary text-white font-label text-[15px] font-semibold flex items-center justify-center gap-2 shadow-sm hover:bg-light-primary-container transition-colors"
        >
          <Phone className="w-[18px] h-[18px]" />
          <span>Call</span>
        </a>
      </div>

      {/* Advisor Profile Modal */}
      {advisorModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4"
          role="dialog"
          aria-modal="true"
          onClick={() => setAdvisorModalOpen(false)}
        >
          <div
            className="w-full max-w-[420px] bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest rounded-t-3xl sm:rounded-3xl p-5 pb-6 shadow-2xl border border-light-outline-variant dark:border-dark-outline-variant flex flex-col gap-4 max-h-[85vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <span className="font-label text-[12px] font-semibold tracking-wider text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Listed By
              </span>
              <button
                type="button"
                aria-label="Close profile"
                onClick={() => setAdvisorModalOpen(false)}
                className="w-9 h-9 rounded-full bg-light-surface-container-low dark:bg-dark-surface-container flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex items-center gap-3.5">
              <SafeImage
                src={IMAGES.agentRohan}
                alt={prop.owner || 'Rohan Malhotra'}
                className="w-16 h-16 rounded-full object-cover border border-light-outline-variant shrink-0"
              />
              <div className="min-w-0">
                <div className="flex items-center gap-1.5">
                  <h3 className="font-title text-[17px] font-bold truncate">
                    {prop.owner || 'Rohan Malhotra'}
                  </h3>
                  <BadgeCheck className="w-[18px] h-[18px] text-light-secondary shrink-0" />
                </div>
                <p className="font-body text-[12px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  Verified Advisor · South Delhi &amp; NCR
                </p>
                <p className="font-label text-[12px] text-light-on-surface-variant dark:text-dark-on-surface-variant mt-1 inline-flex items-center gap-1.5 tabular-nums">
                  <Star className="w-3.5 h-3.5 text-accent fill-accent" />
                  <strong className="text-light-on-surface dark:text-dark-on-surface">4.9</strong>
                  <span>·</span>
                  <span>12 Active Listings</span>
                </p>
              </div>
            </div>

            <p className="font-body text-[13px] text-light-on-surface-variant dark:text-dark-on-surface-variant leading-relaxed">
              RERA-registered luxury residential specialist helping families find Vastu-compliant homes and independent villas across South Delhi, Gurugram, and Mumbai.
            </p>

            <div className="flex flex-col gap-2">
              <h4 className="font-label text-[12px] font-bold">Recent Listings</h4>
              <div className="flex items-center gap-2.5 overflow-x-auto no-scrollbar pb-1">
                {properties.slice(0, 3).map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setAdvisorModalOpen(false);
                      navigate('detail', { propertyId: item.id });
                    }}
                    className="w-[136px] shrink-0 rounded-2xl overflow-hidden border border-light-outline-variant dark:border-dark-outline-variant bg-light-surface-container-low dark:bg-dark-surface-container text-left cursor-pointer"
                  >
                    <SafeImage src={item.img} alt={item.title} className="w-full h-20 object-cover" />
                    <div className="p-2">
                      <p className="font-label text-[12px] font-semibold truncate">{item.title}</p>
                      <p className="font-mono text-[11px] text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
                        {item.price}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2.5 pt-1">
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="h-11 rounded-full bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant font-label text-[13px] font-semibold flex items-center justify-center gap-2"
              >
                <MessageCircle className="w-4 h-4 text-emerald-600" />
                <span>WhatsApp</span>
              </a>
              <a
                href="tel:+919876543210"
                className="h-11 rounded-full bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-[13px] font-semibold flex items-center justify-center gap-2"
              >
                <Phone className="w-4 h-4" />
                <span>Call</span>
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Instant Book Visit Modal */}
      {bookingModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="booking-modal-title"
          onClick={() => setBookingModalOpen(false)}
        >
          <div
            className="w-full max-w-[420px] bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest rounded-t-3xl sm:rounded-3xl p-5 pb-6 shadow-2xl border border-light-outline-variant dark:border-dark-outline-variant flex flex-col gap-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="font-label text-[11px] font-semibold text-light-secondary">
                  Instant Booking
                </p>
                <h2 id="booking-modal-title" className="font-headline text-[19px] font-bold">
                  Book Property Visit
                </h2>
              </div>
              <button
                type="button"
                aria-label="Close booking"
                onClick={() => setBookingModalOpen(false)}
                className="w-9 h-9 rounded-full bg-light-surface-container-low dark:bg-dark-surface-container flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {!bookingSubmitted ? (
              <form onSubmit={handleBookSubmit} className="flex flex-col gap-3">
                <div className="flex flex-col gap-1">
                  <label htmlFor="booking-name" className="font-label text-[12px] font-semibold">
                    Your Name
                  </label>
                  <input
                    id="booking-name"
                    type="text"
                    required
                    value={bookingName}
                    onChange={(e) => setBookingName(e.target.value)}
                    placeholder="e.g. Aarav Sharma"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant text-[14px] focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none"
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <label htmlFor="booking-phone" className="font-label text-[12px] font-semibold">
                    WhatsApp Number
                  </label>
                  <div className="flex items-center gap-2">
                    <span className="px-3 py-2.5 rounded-xl bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant font-mono text-[13px] font-semibold shrink-0">
                      +91
                    </span>
                    <input
                      id="booking-phone"
                      type="tel"
                      inputMode="numeric"
                      required
                      maxLength={10}
                      value={bookingPhone}
                      onChange={(e) => setBookingPhone(e.target.value)}
                      placeholder="9876543210"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant font-mono text-[14px] focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none"
                    />
                  </div>
                </div>
                <div className="flex flex-col gap-1">
                  <label htmlFor="booking-date" className="font-label text-[12px] font-semibold">
                    Preferred Visit Date
                  </label>
                  <input
                    id="booking-date"
                    type="date"
                    required
                    value={bookingDate}
                    onChange={(e) => setBookingDate(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant text-[14px] focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none"
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <label htmlFor="booking-note" className="font-label text-[12px] font-semibold">
                    Message (Optional)
                  </label>
                  <input
                    id="booking-note"
                    type="text"
                    value={bookingNote}
                    onChange={(e) => setBookingNote(e.target.value)}
                    placeholder="Morning slot preferred..."
                    className="w-full px-3.5 py-2.5 rounded-xl bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant text-[14px] focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none"
                  />
                </div>
                <button
                  type="submit"
                  className="mt-1 w-full h-12 px-5 rounded-full bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-[15px] font-semibold flex items-center justify-center gap-2 shadow-sm cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>Send Booking</span>
                </button>
              </form>
            ) : (
              <div className="flex flex-col items-center text-center gap-3 py-2">
                <div className="w-12 h-12 rounded-full bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 flex items-center justify-center">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-title text-[17px] font-bold">Booking Sent!</h3>
                  <p className="font-body text-[13px] text-light-on-surface-variant dark:text-dark-on-surface-variant mt-1">
                    {bookingName} scheduled a tour for {prop.title} on {bookingDate}.
                  </p>
                </div>
                <div className="w-full p-3 rounded-xl bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant text-left">
                  <p className="font-label text-[11px] font-semibold text-light-secondary mb-1">
                    Tour Added to Agent Studio
                  </p>
                  <p className="font-body text-[12px] leading-relaxed">
                    Property: {prop.title} · Visitor: {bookingName} (+91 {bookingPhone})
                    {bookingNote ? ` · Note: ${bookingNote}` : ''}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setBookingModalOpen(false)}
                  className="w-full h-11 rounded-full bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-[14px] font-semibold cursor-pointer"
                >
                  Done
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
