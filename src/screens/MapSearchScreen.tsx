import { useMemo, useState } from 'react';
import {
  ArrowRight,
  Calendar,
  ChevronDown,
  LocateFixed,
  MapPin,
  Minus,
  Plus,
  Search,
  SlidersHorizontal,
  Star,
  X,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { APNA_GHAR_STATES, MAP_PIN_ITEMS } from '../data/properties';
import { SafeImage } from '../components/SafeImage';

const INITIAL_CHIPS = [
  { id: 'bhk', label: '3 BHK+' },
  { id: 'budget', label: '₹1.5–3.5 Cr' },
  { id: 'metro', label: 'Metro <1 km' },
];

export function MapSearchScreen() {
  const { properties, navigate, showToast } = useApp();
  const [mapQuery, setMapQuery] = useState('DLF Phase 4 & Vasant Vihar');
  const [activePinIndex, setActivePinIndex] = useState(0);
  const [chips, setChips] = useState(INITIAL_CHIPS);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [typeFilter, setTypeFilter] = useState<'all' | 'Apartment' | 'Villa'>('all');
  const [activeState, setActiveState] = useState('All States');
  const [limit, setLimit] = useState(6);
  const [zoom, setZoom] = useState(1);

  const spotlight = MAP_PIN_ITEMS[activePinIndex] || MAP_PIN_ITEMS[0];

  const filteredList = useMemo(() => {
    const raw = mapQuery.trim().toLowerCase();
    const q = raw === 'dlf phase 4 & vasant vihar' ? '' : raw;
    return properties.filter((p) => {
      const stateOk = activeState === 'All States' || p.state === activeState;
      const typeOk =
        typeFilter === 'all' ||
        (typeFilter === 'Apartment' && (p.category === 'Apartment' || p.category === 'Penthouse')) ||
        (typeFilter === 'Villa' && (p.category === 'Villa' || p.category === 'Bungalow' || p.category === 'Farmhouse'));
      const qOk =
        !q || `${p.title} ${p.loc} ${p.state} ${p.city} ${p.area}`.toLowerCase().includes(q);
      return stateOk && typeOk && qOk;
    });
  }, [properties, mapQuery, activeState, typeFilter]);

  const visibleList = filteredList.slice(0, limit);
  const remaining = Math.max(0, filteredList.length - limit);

  return (
    <div className="min-h-screen w-full bg-light-surface dark:bg-dark-background lg:grid lg:grid-cols-12">
      {/* Dark Obsidian Interactive Map Hero (Left Sticky Column on Desktop) */}
      <section
        className="relative w-full h-[400px] lg:h-[calc(100vh-68px)] lg:sticky lg:top-[68px] lg:col-span-6 xl:col-span-7 overflow-hidden bg-light-primary shrink-0"
        aria-label="Interactive property map"
      >
        <div
          className="w-full h-full transition-transform duration-300 ease-out"
          style={{ transform: `scale(${zoom})` }}
        >
          <svg viewBox="0 0 420 420" preserveAspectRatio="xMidYMid slice" className="w-full h-full" aria-hidden="true">
            <defs>
              <pattern id="map-grid-dark" width="24" height="24" patternUnits="userSpaceOnUse">
                <path d="M 24 0 L 0 0 0 24" fill="none" stroke="#FFFFFF" strokeWidth="0.4" opacity="0.06" />
              </pattern>
            </defs>
            <rect width="420" height="420" fill="#111315" />
            <rect width="420" height="420" fill="url(#map-grid-dark)" />

            {/* City Blocks & Parks */}
            <rect x="18" y="96" width="102" height="72" rx="12" fill="#1A1D22" />
            <rect x="138" y="100" width="118" height="66" rx="12" fill="#1A1D22" />
            <rect x="274" y="92" width="124" height="76" rx="12" fill="#162235" />
            <rect x="22" y="188" width="94" height="94" rx="12" fill="#132A1C" />
            <rect x="132" y="190" width="124" height="88" rx="12" fill="#1A1D22" />
            <rect x="276" y="186" width="120" height="96" rx="12" fill="#1A1D22" />
            <rect x="18" y="302" width="130" height="84" rx="12" fill="#1A1D22" />
            <rect x="166" y="300" width="102" height="86" rx="12" fill="#162235" />
            <rect x="286" y="302" width="112" height="84" rx="12" fill="#132A1C" />

            {/* Arterial Roads */}
            <path d="M -10 176 Q 190 166 430 178" stroke="#262B33" strokeWidth="12" fill="none" />
            <path d="M -10 292 Q 200 298 430 284" stroke="#262B33" strokeWidth="10" fill="none" />
            <path d="M 122 -10 Q 130 200 150 430" stroke="#262B33" strokeWidth="12" fill="none" />
            <path d="M 266 -10 Q 260 205 280 430" stroke="#262B33" strokeWidth="10" fill="none" />

            {/* Radar Ring */}
            <circle cx="162" cy="196" r="96" fill="#166534" fillOpacity="0.14" stroke="#22C55E" strokeWidth="1" strokeDasharray="4 4" opacity="0.5" />

            {/* Emerald Metro Line */}
            <path d="M -10 236 C 120 232, 240 214, 430 208" stroke="#22C55E" strokeWidth="2.5" strokeDasharray="5 4" fill="none" opacity="0.8" />
            <circle cx="132" cy="226" r="5" fill="#111315" stroke="#22C55E" strokeWidth="2.5" />
            <circle cx="268" cy="214" r="5" fill="#111315" stroke="#22C55E" strokeWidth="2.5" />

            {/* Locality Labels */}
            <text x="69" y="242" textAnchor="middle" fill="#86EFAC" fontSize="9.5" fontWeight="600" fontFamily="DM Sans, sans-serif" opacity="0.9">
              Central Park
            </text>
            <text x="336" y="132" textAnchor="middle" fill="#93C5FD" fontSize="9.5" fontWeight="600" fontFamily="DM Sans, sans-serif" opacity="0.9">
              Vasant Vihar
            </text>
            <text x="196" y="169" textAnchor="middle" fill="#94A3B8" fontSize="8.5" fontWeight="500" fontFamily="DM Sans, sans-serif">
              Outer Ring Rd
            </text>
          </svg>
        </div>

        {/* Floating Top Dark Glass Search & Filter Bar */}
        <header className="anim-header absolute top-3.5 inset-x-3.5 lg:top-5 lg:inset-x-5 z-20 flex flex-col gap-2.5">
          <div className="flex items-center gap-2 max-w-xl">
            <div className="flex-1 bg-white/10 backdrop-blur-md rounded-2xl border border-white/15 shadow-lg pl-3.5 pr-2 py-2.5 flex items-center gap-2 focus-within:ring-2 focus-within:ring-emerald-500">
              <Search className="w-[18px] h-[18px] text-emerald-400 shrink-0" />
              <label htmlFor="map-search-input" className="sr-only">
                Search area
              </label>
              <input
                id="map-search-input"
                type="search"
                value={mapQuery}
                onChange={(e) => {
                  setMapQuery(e.target.value);
                  setLimit(6);
                }}
                placeholder="Search locality, metro..."
                className="flex-1 min-w-0 py-0 px-0 bg-transparent text-white placeholder:text-white/60 border-0 text-[14px] focus:outline-none focus:ring-0"
              />
            </div>
            <button
              type="button"
              aria-label="Open smart filters"
              onClick={() => setFiltersOpen((prev) => !prev)}
              className="h-11 px-4 rounded-2xl bg-emerald-700 hover:bg-emerald-600 text-white shadow-lg border border-emerald-500/30 inline-flex items-center gap-1.5 font-label text-[13px] font-semibold active:scale-95 transition-all shrink-0 cursor-pointer"
            >
              <SlidersHorizontal className="w-4 h-4" />
              <span className="tabular-nums">{chips.length}</span>
            </button>
          </div>

          {/* Floating Dismissible Filter Chips */}
          {chips.length > 0 && (
            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
              {chips.map((chip, idx) => (
                <span
                  key={chip.id}
                  className={`shrink-0 inline-flex items-center gap-1 pl-3 pr-1.5 py-1 rounded-full font-label text-[12px] font-medium shadow-sm ${
                    idx === 0
                      ? 'bg-emerald-700 text-white'
                      : 'bg-white/12 backdrop-blur-md border border-white/15 text-white'
                  }`}
                >
                  <span>{chip.label}</span>
                  <button
                    type="button"
                    aria-label={`Remove ${chip.label}`}
                    onClick={() => setChips((prev) => prev.filter((c) => c.id !== chip.id))}
                    className="w-5 h-5 rounded-full flex items-center justify-center hover:bg-white/20 cursor-pointer"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </span>
              ))}
            </div>
          )}
        </header>

        {/* Map Zoom & Recenter Controls */}
        <div className="absolute right-3.5 bottom-11 lg:bottom-6 z-20 flex flex-col gap-2">
          <div className="bg-white/12 backdrop-blur-md rounded-2xl border border-white/15 shadow-lg flex flex-col overflow-hidden">
            <button
              type="button"
              aria-label="Zoom in"
              onClick={() => setZoom((z) => Math.min(1.5, Number((z + 0.15).toFixed(2))))}
              className="w-10 h-10 flex items-center justify-center text-white hover:bg-white/15 border-b border-white/10 cursor-pointer"
            >
              <Plus className="w-4 h-4" />
            </button>
            <button
              type="button"
              aria-label="Zoom out"
              onClick={() => setZoom((z) => Math.max(0.85, Number((z - 0.15).toFixed(2))))}
              className="w-10 h-10 flex items-center justify-center text-white hover:bg-white/15 cursor-pointer"
            >
              <Minus className="w-4 h-4" />
            </button>
          </div>
          <button
            type="button"
            aria-label="Recenter map"
            onClick={() => {
              setZoom(1);
              setActivePinIndex(0);
              showToast('Map recentered on Delhi NCR');
            }}
            className="w-10 h-10 rounded-full bg-white/12 backdrop-blur-md border border-white/15 shadow-lg flex items-center justify-center text-emerald-400 hover:bg-white/20 cursor-pointer"
          >
            <LocateFixed className="w-4 h-4" />
          </button>
        </div>

        {/* Luminous Interactive Price Pins */}
        <button
          type="button"
          onClick={() => setActivePinIndex(0)}
          className={`absolute top-[33%] left-[18%] z-10 px-3 py-1.5 rounded-full font-mono text-[12px] tabular-nums transition-all cursor-pointer ${
            activePinIndex === 0
              ? 'bg-white text-light-primary font-bold shadow-lg ring-4 ring-emerald-500/40 scale-105'
              : 'bg-light-primary-container text-white border border-white/20 shadow-md font-semibold hover:scale-105'
          }`}
        >
          ₹3.40 Cr
        </button>

        <button
          type="button"
          onClick={() => setActivePinIndex(1)}
          className={`absolute top-[48%] right-[22%] z-10 px-3 py-1.5 rounded-full font-mono text-[12px] tabular-nums transition-all cursor-pointer ${
            activePinIndex === 1
              ? 'bg-white text-light-primary font-bold shadow-lg ring-4 ring-emerald-500/40 scale-105'
              : 'bg-light-primary-container text-white border border-white/20 shadow-md font-semibold hover:scale-105'
          }`}
        >
          ₹2.15 Cr
        </button>

        <button
          type="button"
          onClick={() => setActivePinIndex(2)}
          className={`absolute bottom-[18%] left-[37%] z-10 px-3 py-1.5 rounded-full font-mono text-[12px] tabular-nums transition-all cursor-pointer ${
            activePinIndex === 2
              ? 'bg-white text-light-primary font-bold shadow-lg ring-4 ring-emerald-500/40 scale-105'
              : 'bg-light-primary-container text-white border border-white/20 shadow-md font-semibold hover:scale-105'
          }`}
        >
          ₹62k/mo
        </button>
      </section>

      {/* Overlapping Elevated Sheet / Right Directory Panel */}
      <main className="flex-1 -mt-6 lg:mt-0 lg:col-span-6 xl:col-span-5 relative z-20 rounded-t-3xl lg:rounded-none bg-light-surface dark:bg-dark-background border-t lg:border-t-0 lg:border-l border-light-outline-variant/80 dark:border-dark-outline-variant px-4 lg:px-6 pt-3 lg:pt-6 pb-28 lg:pb-12 flex flex-col gap-5">
        <div className="lg:hidden w-10 h-1 rounded-full bg-light-outline-variant dark:bg-dark-outline-variant mx-auto" />

        {/* Collapsible Smart Filters Panel */}
        {filtersOpen && (
          <section
            className="p-4 rounded-2xl bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border border-light-outline-variant dark:border-dark-outline-variant shadow-sm flex flex-col gap-3"
            aria-label="Smart filters"
          >
            <div className="flex items-center justify-between">
              <h2 className="font-title text-[16px] font-bold">Smart Filters</h2>
              <button
                type="button"
                onClick={() => setFiltersOpen(false)}
                className="px-3.5 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 font-label text-[12px] font-semibold cursor-pointer"
              >
                Done
              </button>
            </div>
            <div className="grid grid-cols-3 gap-2">
              {(['all', 'Apartment', 'Villa'] as const).map((t) => {
                const active = typeFilter === t;
                return (
                  <button
                    key={t}
                    type="button"
                    onClick={() => {
                      setTypeFilter(t);
                      setLimit(6);
                    }}
                    className={`py-2 rounded-xl font-label text-[12px] font-semibold cursor-pointer transition-colors ${
                      active
                        ? 'bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary'
                        : 'bg-light-surface-container-low dark:bg-dark-surface-container text-light-on-surface dark:text-dark-on-surface'
                    }`}
                  >
                    {t === 'all' ? 'All Types' : t === 'Villa' ? 'Villa / Plot' : t}
                  </button>
                );
              })}
            </div>
          </section>
        )}

        {/* Spotlight Property Card */}
        <article className="anim-up-1 bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest rounded-3xl border border-light-outline-variant/80 dark:border-dark-outline-variant shadow-sm overflow-hidden flex flex-col">
          <button
            type="button"
            onClick={() => navigate('detail', { propertyId: spotlight.id === 'map-pin-2' ? 'p2' : spotlight.id })}
            className="group relative block h-48 w-full text-left bg-light-surface-container-low overflow-hidden cursor-pointer"
          >
            <SafeImage
              src={spotlight.img}
              alt={spotlight.title}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div
              className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-black/10 pointer-events-none"
              aria-hidden="true"
            />
            <div className="absolute top-3 inset-x-3 flex items-center justify-between gap-2">
              <span className="px-2.5 py-1 rounded-full bg-emerald-700 text-white font-label text-[11px] font-semibold shadow-sm">
                {spotlight.badge || 'Verified'}
              </span>
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-md text-white font-mono text-[11px] font-semibold tabular-nums">
                <Star className="w-3 h-3 text-amber-400 fill-amber-400" />
                <span>{spotlight.rating || 4.9}</span>
              </span>
            </div>
            <div className="absolute bottom-3 inset-x-3.5 flex items-end justify-between gap-3">
              <div className="min-w-0">
                <h2 className="font-title text-[18px] font-bold text-white truncate">
                  {spotlight.title}
                </h2>
                <div className="flex items-center gap-1 text-white/85">
                  <MapPin className="w-3.5 h-3.5 shrink-0" />
                  <p className="font-body text-[12px] truncate">{spotlight.loc}</p>
                </div>
              </div>
              <span className="font-mono text-[15px] font-bold text-white tabular-nums shrink-0 bg-white/15 backdrop-blur-md px-2.5 py-1 rounded-xl border border-white/20">
                {spotlight.price}
              </span>
            </div>
          </button>

          <div className="p-3 grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={() => navigate('detail', { propertyId: spotlight.id === 'map-pin-2' ? 'p2' : spotlight.id })}
              className="py-2.5 rounded-full bg-light-surface-container-low dark:bg-dark-surface-container text-light-on-surface dark:text-dark-on-surface font-label text-[12px] font-semibold hover:bg-light-surface-container dark:hover:bg-dark-surface-container-high transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <Calendar className="w-4 h-4" />
              <span>Book Tour</span>
            </button>
            <button
              type="button"
              onClick={() => navigate('detail', { propertyId: spotlight.id === 'map-pin-2' ? 'p2' : spotlight.id })}
              className="py-2.5 rounded-full bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-[12px] font-semibold shadow-sm flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <span>View Details</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </article>

        {/* Browse by State Directory */}
        <section className="flex flex-col gap-3" aria-label="State-wise properties">
          <div className="flex items-end justify-between gap-2">
            <div>
              <h2 className="font-headline text-[17px] font-bold">Browse by State</h2>
              <p className="font-body text-[12px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Verified homes across India
              </p>
            </div>
            <span className="font-mono text-[12px] font-semibold text-emerald-700 dark:text-emerald-400 tabular-nums shrink-0">
              {filteredList.length} Homes
            </span>
          </div>

          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
            {['All States', ...APNA_GHAR_STATES].map((st) => {
              const active = activeState === st;
              return (
                <button
                  key={st}
                  type="button"
                  onClick={() => {
                    setActiveState(st);
                    setLimit(6);
                  }}
                  className={`shrink-0 px-3.5 py-1.5 rounded-full font-label text-[12px] font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                    active
                      ? 'bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary shadow-sm'
                      : 'bg-light-surface-container-low dark:bg-dark-surface-container text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface'
                  }`}
                >
                  {st}
                </button>
              );
            })}
          </div>

          <div className="flex flex-col gap-2.5">
            {visibleList.map((prop) => (
              <button
                key={prop.id}
                type="button"
                onClick={() => navigate('detail', { propertyId: prop.id })}
                className="group rounded-2xl bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border border-light-outline-variant/80 dark:border-dark-outline-variant shadow-xs hover:shadow-sm transition-all p-2.5 flex items-center gap-3 text-left cursor-pointer"
              >
                <div className="relative w-24 h-24 shrink-0 rounded-xl bg-light-surface-container-low overflow-hidden">
                  <SafeImage
                    src={prop.img}
                    alt={prop.title}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="flex-1 min-w-0 flex flex-col gap-1">
                  <div className="flex items-center justify-between gap-2 text-[11px]">
                    <span className="font-label font-semibold text-emerald-700 dark:text-emerald-400 truncate">
                      {prop.state}
                    </span>
                    <span className="font-mono text-[13px] font-bold text-light-primary dark:text-dark-primary tabular-nums shrink-0">
                      {prop.price}
                    </span>
                  </div>
                  <h3 className="font-title text-[14px] font-bold truncate">{prop.title}</h3>
                  <span className="inline-flex items-center gap-1 font-body text-[12px] text-light-on-surface-variant dark:text-dark-on-surface-variant truncate">
                    <MapPin className="w-3.5 h-3.5 shrink-0 text-emerald-700 dark:text-emerald-400" />
                    <span className="truncate">{prop.loc}</span>
                  </span>
                </div>
              </button>
            ))}
          </div>

          {remaining > 0 && (
            <button
              type="button"
              onClick={() => setLimit((prev) => prev + 6)}
              className="w-full py-2.5 rounded-full bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant font-label text-[13px] font-semibold shadow-xs hover:bg-light-surface-container-low transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <span>Show More ({remaining} more)</span>
              <ChevronDown className="w-4 h-4" />
            </button>
          )}
        </section>
      </main>
    </div>
  );
}
