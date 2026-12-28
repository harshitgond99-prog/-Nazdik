import React, { useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  Building2,
  Calendar,
  Check,
  CheckCircle2,
  Eye,
  Home,
  ImagePlus,
  MapPin,
  MessageCircle,
  Minus,
  Phone,
  Plus,
  Sparkles,
  Store,
  Trash2,
  Trees,
  Users,
  X,
} from 'lucide-react';
import { SafeImage } from '../components/SafeImage';
import { useApp } from '../context/AppContext';
import { IMAGES, SMART_LOCATIONS } from '../data/properties';
import type { Property } from '../types';

const PROPERTY_TYPES = [
  { id: 'Villa', label: 'Villa', icon: Home },
  { id: 'Farmhouse', label: 'Farmhouse', icon: Trees },
  { id: 'Apartment', label: 'Apartment', icon: Building2 },
  { id: 'House', label: 'House', icon: Home },
  { id: 'Bungalow', label: 'Bungalow', icon: Home },
  { id: 'Plot', label: 'Plot', icon: Trees },
  { id: 'Penthouse', label: 'Penthouse', icon: Building2 },
  { id: 'Duplex', label: 'Duplex', icon: Building2 },
  { id: 'Studio', label: 'Studio', icon: Building2 },
  { id: 'PG / Hostel', label: 'PG / Hostel', icon: Users },
  { id: 'Shop', label: 'Shop', icon: Store },
  { id: 'Office', label: 'Office', icon: Building2 },
];

const BHK_OPTIONS = ['1 BHK', '2 BHK', '3 BHK', '4+ BHK'];
const BACHELOR_PREFS = ['Any Bachelor', 'Working', 'Students'];

export function AgentDashboardScreen() {
  const {
    profile,
    properties,
    myListingIds,
    addProperty,
    updateProperty,
    leads,
    tours,
    confirmTour,
    agentTab,
    setAgentTab,
    navigate,
    showToast,
    language,
  } = useApp();

  // Post New form state
  const [listingMode, setListingMode] = useState<'buy' | 'rent'>('buy');
  const [selectedType, setSelectedType] = useState<string>('Villa');
  const [selectedBhk, setSelectedBhk] = useState<string>('3 BHK');
  const [bachelorsAllowed, setBachelorsAllowed] = useState<boolean>(false);
  const [minPeople, setMinPeople] = useState<number>(2);
  const [bachelorPref, setBachelorPref] = useState<string>('Any Bachelor');
  const [photos, setPhotos] = useState<{ url: string; file?: File }[]>([]);
  const [mobile, setMobile] = useState<string>(profile.mobile || '+91 98765 43210');
  const [title, setTitle] = useState<string>('');
  const [locQuery, setLocQuery] = useState<string>('');
  const [selectedLoc, setSelectedLoc] = useState<{ area: string; city: string; state: string } | null>(null);
  const [showLocSuggestions, setShowLocSuggestions] = useState<boolean>(false);
  const [price, setPrice] = useState<string>('');
  const [areaSqft, setAreaSqft] = useState<string>('');
  const [description, setDescription] = useState<string>('');
  const [isFlipped, setIsFlipped] = useState<boolean>(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const myListings = useMemo(
    () => properties.filter((p) => myListingIds.includes(p.id)),
    [properties, myListingIds]
  );

  const activeCount = myListings.filter((p) => p.status === 'Approved').length;

  const locSuggestions = useMemo(() => {
    const q = locQuery.trim().toLowerCase();
    if (!q) return SMART_LOCATIONS.slice(0, 6);
    return SMART_LOCATIONS.filter(
      (item) =>
        item.area.toLowerCase().includes(q) ||
        item.city.toLowerCase().includes(q) ||
        item.state.toLowerCase().includes(q)
    ).slice(0, 7);
  }, [locQuery]);

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (!files.length) return;
    const remaining = 8 - photos.length;
    if (remaining <= 0) {
      showToast('Maximum 8 photos allowed');
      return;
    }
    const next = files.slice(0, remaining).map((file) => ({
      url: URL.createObjectURL(file),
      file,
    }));
    setPhotos((prev) => [...prev, ...next]);
    e.target.value = '';
  };

  const removePhoto = (index: number) => {
    setPhotos((prev) => prev.filter((_, idx) => idx !== index));
  };

  const handlePublish = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      showToast('Please enter a property title');
      return;
    }
    if (!price.trim()) {
      showToast('Please enter an expected price');
      return;
    }

    const area = selectedLoc?.area || locQuery.split(',')[0]?.trim() || 'Sector 42';
    const city = selectedLoc?.city || locQuery.split(',')[1]?.trim() || 'Gurugram';
    const state = selectedLoc?.state || locQuery.split(',')[2]?.trim() || 'Haryana';

    const formattedPrice = price.trim().startsWith('₹')
      ? price.trim()
      : listingMode === 'rent'
        ? `₹${price.trim()}${price.includes('/mo') ? '' : '/mo'}`
        : `₹${price.trim()}`;

    const coverImg = photos[0]?.url || (selectedType === 'Apartment' || selectedType === 'Penthouse' ? IMAGES.modernLiving : IMAGES.villaHero);
    const galleryImgs = photos.length > 0 ? photos.map((p) => p.url) : [coverImg, IMAGES.modernLiving, IMAGES.terracottaVilla];

    const newProp: Property = {
      id: `user-${Date.now()}`,
      title: title.trim(),
      state,
      city,
      area,
      loc: `${area}, ${city}`,
      price: formattedPrice,
      mode: listingMode,
      category: selectedType,
      beds: selectedBhk.replace('BHK', 'Bed'),
      baths: selectedBhk === '1 BHK' ? '1 Bath' : '3 Baths',
      sqft: areaSqft.trim() ? `${areaSqft.trim()} sq.ft` : '1,850 sq.ft',
      parking: '2 Covered',
      age: 'New Launch',
      rating: 4.9,
      badge: listingMode === 'rent' ? 'Prime Rent' : 'New Listing',
      img: coverImg,
      gallery: galleryImgs,
      status: 'Approved',
      rera: true,
      reraId: `RERA${state.slice(0, 2).toUpperCase()}2026L${Math.floor(100 + Math.random() * 900)}`,
      owner: profile.name,
      views: 1,
      distanceKm: 3.1,
      driveMin: 10,
      desc:
        description.trim() ||
        `${title.trim()} in ${area}, ${city} — ${selectedBhk} ${selectedType.toLowerCase()} listed directly by ${profile.name}.${
          bachelorsAllowed ? ` Bachelors allowed (${bachelorPref}, min ${minPeople} people).` : ''
        }`,
    };

    setIsFlipped(true);
    addProperty(newProp);
    showToast('Listing published live!', 'View Home', 'home');

    window.setTimeout(() => {
      setIsFlipped(false);
      setTitle('');
      setPrice('');
      setAreaSqft('');
      setLocQuery('');
      setSelectedLoc(null);
      setDescription('');
      setPhotos([]);
      setAgentTab('listings');
    }, 1150);
  };

  const tabs: { id: 'listings' | 'leads' | 'tours' | 'post'; label: string; hiLabel: string; count?: number }[] = [
    { id: 'listings', label: 'Listings', hiLabel: 'लिस्टिंग्स', count: myListings.length },
    { id: 'leads', label: 'Leads', hiLabel: 'लीड्स', count: leads.length },
    { id: 'tours', label: 'Tours', hiLabel: 'टूर', count: tours.length },
    { id: 'post', label: 'Post New', hiLabel: 'नई पोस्ट' },
  ];

  return (
    <div className="min-h-screen bg-light-background dark:bg-dark-background pb-28 lg:pb-12">
      {/* Studio Header */}
      <header className="sticky top-0 lg:top-[68px] z-20 bg-light-background/95 dark:bg-dark-background/95 backdrop-blur-md border-b border-light-outline-variant dark:border-dark-outline-variant">
        <div className="max-w-5xl mx-auto px-4 lg:px-8 h-16 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => navigate('home')}
              aria-label="Back to home"
              className="lg:hidden w-10 h-10 rounded-full bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant flex items-center justify-center text-light-on-surface dark:text-dark-on-surface shrink-0 cursor-pointer"
            >
              <ArrowLeft className="w-[18px] h-[18px]" />
            </button>
            <SafeImage
              src={profile.avatar}
              alt={profile.name}
              className="w-10 h-10 rounded-full object-cover ring-2 ring-light-outline-variant dark:ring-dark-outline-variant shrink-0"
            />
            <div className="min-w-0">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-light-secondary dark:text-dark-secondary">
                {language === 'hi' ? 'एजेंट स्टूडियो' : 'Agent Studio'}
              </p>
              <h1 className="font-headline text-[17px] font-bold text-light-on-surface dark:text-dark-on-surface truncate leading-tight">
                {profile.name}
              </h1>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setAgentTab('post')}
            className="h-9 px-3.5 rounded-full bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary text-[12px] font-semibold flex items-center gap-1.5 hover:bg-light-primary-container transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            {language === 'hi' ? 'पोस्ट करें' : 'Post'}
          </button>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 lg:px-8 pt-5 space-y-5">
        {/* Portfolio Overview KPI Strip */}
        <section className="anim-up-1">
          <p className="text-[12px] font-semibold text-light-on-surface-variant dark:text-dark-on-surface-variant mb-2.5">
            {language === 'hi' ? 'पोर्टफोलियो अवलोकन' : 'Portfolio Overview'}
          </p>
          <div className="grid grid-cols-3 gap-3">
            <div className="rounded-2xl bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border border-light-outline-variant dark:border-dark-outline-variant p-4 text-center">
              <span className="font-headline text-[24px] font-bold text-light-on-surface dark:text-dark-on-surface">
                {activeCount}
              </span>
              <span className="block text-[12px] text-light-on-surface-variant dark:text-dark-on-surface-variant mt-0.5">
                {language === 'hi' ? 'सक्रिय' : 'Active'}
              </span>
            </div>
            <div className="rounded-2xl bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border border-light-outline-variant dark:border-dark-outline-variant p-4 text-center">
              <span className="font-headline text-[24px] font-bold text-light-on-surface dark:text-dark-on-surface">
                {leads.length}
              </span>
              <span className="block text-[12px] text-light-on-surface-variant dark:text-dark-on-surface-variant mt-0.5">
                {language === 'hi' ? 'लीड्स' : 'Leads'}
              </span>
            </div>
            <div className="rounded-2xl bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border border-light-outline-variant dark:border-dark-outline-variant p-4 text-center">
              <span className="font-headline text-[24px] font-bold text-light-on-surface dark:text-dark-on-surface">
                {tours.length}
              </span>
              <span className="block text-[12px] text-light-on-surface-variant dark:text-dark-on-surface-variant mt-0.5">
                {language === 'hi' ? 'टूर' : 'Tours'}
              </span>
            </div>
          </div>
        </section>

        {/* Pill Tablist */}
        <div
          className="anim-up-2 flex items-center gap-1.5 p-1.5 rounded-full bg-light-surface-container dark:bg-dark-surface-container overflow-x-auto no-scrollbar"
          role="tablist"
          aria-label="Agent Studio tabs"
        >
          {tabs.map((tab) => {
            const active = agentTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setAgentTab(tab.id)}
                className={`flex-1 min-w-[82px] h-10 px-3 rounded-full text-[13px] font-semibold whitespace-nowrap flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                  active
                    ? 'bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary shadow-sm'
                    : 'text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface'
                }`}
              >
                <span>{language === 'hi' ? tab.hiLabel : tab.label}</span>
                {typeof tab.count === 'number' && (
                  <span
                    className={`font-mono text-[11px] ${
                      active ? 'text-white/80 dark:text-black/70' : 'text-light-on-surface-variant/70 dark:text-dark-on-surface-variant/70'
                    }`}
                  >
                    {tab.count}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* LISTINGS TAB */}
        {agentTab === 'listings' && (
          <section className="anim-up-3 space-y-3">
            {myListings.length === 0 ? (
              <div className="rounded-2xl bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border border-light-outline-variant dark:border-dark-outline-variant p-10 text-center">
                <p className="font-title text-[16px] font-bold text-light-on-surface dark:text-dark-on-surface">
                  No listings published yet
                </p>
                <button
                  type="button"
                  onClick={() => setAgentTab('post')}
                  className="mt-4 h-10 px-5 rounded-full bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary text-[13px] font-semibold cursor-pointer"
                >
                  Post Your First Home
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {myListings.map((item) => (
                  <article
                    key={item.id}
                    className="rounded-2xl overflow-hidden bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border border-light-outline-variant dark:border-dark-outline-variant flex flex-col"
                  >
                    <div className="flex gap-3.5 p-3.5">
                      <SafeImage
                        src={item.img}
                        alt={item.title}
                        className="w-24 h-24 rounded-xl object-cover shrink-0 bg-light-surface-container dark:bg-dark-surface-container"
                      />
                      <div className="min-w-0 flex-1">
                        <div className="flex items-start justify-between gap-2">
                          <span
                            className={`text-[11px] font-semibold px-2 py-0.5 rounded-full ${
                              item.status === 'Approved'
                                ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300'
                                : item.status === 'Draft'
                                  ? 'bg-amber-50 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300'
                                  : 'bg-light-surface-container text-light-on-surface-variant dark:bg-dark-surface-container dark:text-dark-on-surface-variant'
                            }`}
                          >
                            {item.status}
                          </span>
                          <span className="flex items-center gap-1 text-[11px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                            <Eye className="w-3.5 h-3.5" />
                            {item.views ?? 1}
                          </span>
                        </div>
                        <h3 className="mt-1.5 font-title text-[15px] font-bold text-light-on-surface dark:text-dark-on-surface truncate">
                          {item.title}
                        </h3>
                        <p className="text-[12px] text-light-on-surface-variant dark:text-dark-on-surface-variant truncate">
                          {item.loc}
                        </p>
                        <p className="mt-1.5 font-headline text-[16px] font-bold text-light-on-surface dark:text-dark-on-surface">
                          {item.price}
                        </p>
                      </div>
                    </div>

                    <div className="px-3.5 pb-3.5 pt-2.5 border-t border-light-outline-variant dark:border-dark-outline-variant flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => navigate('detail', { propertyId: item.id })}
                        className="flex-1 h-9 rounded-full bg-light-surface-container dark:bg-dark-surface-container text-light-on-surface dark:text-dark-on-surface text-[12px] font-semibold hover:bg-light-surface-container-high transition-colors cursor-pointer"
                      >
                        Preview
                      </button>
                      {item.status !== 'Approved' ? (
                        <button
                          type="button"
                          onClick={() => {
                            updateProperty(item.id, { status: 'Approved' });
                            showToast(`${item.title} published live!`);
                          }}
                          className="flex-1 h-9 rounded-full bg-emerald-600 text-white text-[12px] font-semibold hover:bg-emerald-700 transition-colors cursor-pointer"
                        >
                          {item.status === 'Draft' ? 'Publish Draft' : 'Resume Listing'}
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() => showToast(`Boost activated for ${item.title}`)}
                          className="flex-1 h-9 rounded-full bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary text-[12px] font-semibold flex items-center justify-center gap-1 hover:bg-light-primary-container transition-colors cursor-pointer"
                        >
                          <Sparkles className="w-3.5 h-3.5" />
                          Boost
                        </button>
                      )}
                    </div>
                  </article>
                ))}
              </div>
            )}
          </section>
        )}

        {/* LEADS TAB */}
        {agentTab === 'leads' && (
          <section className="anim-up-3 grid grid-cols-1 md:grid-cols-2 gap-4">
            {leads.map((lead) => {
              const cleanPhone = lead.phone.replace(/[^\d+]/g, '');
              return (
                <article
                  key={lead.id}
                  className="rounded-2xl bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border border-light-outline-variant dark:border-dark-outline-variant p-4 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h3 className="font-title text-[16px] font-bold text-light-on-surface dark:text-dark-on-surface">
                          {lead.buyerName}
                        </h3>
                        <p className="text-[12px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                          {lead.propertyTitle}
                        </p>
                      </div>
                      <span className="font-mono text-[12px] font-bold px-2.5 py-1 rounded-full bg-light-secondary-container text-light-secondary dark:bg-dark-secondary-container dark:text-dark-secondary whitespace-nowrap shrink-0">
                        {lead.budget}
                      </span>
                    </div>
                    <p className="mt-3 text-[13px] text-light-on-surface dark:text-dark-on-surface bg-light-surface-container-low dark:bg-dark-surface-container rounded-xl px-3 py-2">
                      {lead.note}
                    </p>
                    <p className="mt-2 text-[11px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                      {lead.timeAgo} · {lead.phone}
                    </p>
                  </div>

                  <div className="mt-4 flex items-center gap-2">
                    <a
                      href={`tel:${cleanPhone}`}
                      className="flex-1 h-10 rounded-full bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary text-[12px] font-semibold flex items-center justify-center gap-1.5 hover:bg-light-primary-container transition-colors"
                    >
                      <Phone className="w-3.5 h-3.5" />
                      Call Buyer
                    </a>
                    <a
                      href={`https://wa.me/${cleanPhone.replace('+', '')}`}
                      target="_blank"
                      rel="noreferrer"
                      className="flex-1 h-10 rounded-full bg-emerald-600 text-white text-[12px] font-semibold flex items-center justify-center gap-1.5 hover:bg-emerald-700 transition-colors"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      WhatsApp
                    </a>
                  </div>
                </article>
              );
            })}
          </section>
        )}

        {/* TOURS TAB */}
        {agentTab === 'tours' && (
          <section className="anim-up-3 grid grid-cols-1 md:grid-cols-2 gap-4">
            {tours.map((tour) => (
              <article
                key={tour.id}
                className="rounded-2xl bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border border-light-outline-variant dark:border-dark-outline-variant p-4 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-mono font-bold tracking-wide text-light-secondary dark:text-dark-secondary">
                      <Calendar className="w-3.5 h-3.5" />
                      {tour.slotLabel}
                    </span>
                    {tour.confirmed ? (
                      <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700 dark:text-emerald-400">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        Confirmed
                      </span>
                    ) : (
                      <span className="text-[11px] font-semibold text-amber-600 dark:text-amber-400">
                        Pending
                      </span>
                    )}
                  </div>
                  <h3 className="mt-2 font-title text-[16px] font-bold text-light-on-surface dark:text-dark-on-surface">
                    {tour.visitorNames}
                  </h3>
                  <p className="text-[13px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    {tour.propertyTitle}
                  </p>
                  <p className="mt-1 text-[12px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    {tour.phone}
                  </p>
                </div>

                <div className="mt-4 flex items-center gap-2">
                  <a
                    href={`tel:${tour.phone.replace(/[^\d+]/g, '')}`}
                    className="h-10 px-4 rounded-full bg-light-surface-container dark:bg-dark-surface-container text-light-on-surface dark:text-dark-on-surface text-[12px] font-semibold flex items-center gap-1.5"
                  >
                    <Phone className="w-3.5 h-3.5" />
                    Call
                  </a>
                  <button
                    type="button"
                    disabled={tour.confirmed}
                    onClick={() => confirmTour(tour.id)}
                    className={`flex-1 h-10 rounded-full text-[12px] font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer disabled:cursor-default ${
                      tour.confirmed
                        ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300'
                        : 'bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary hover:bg-light-primary-container'
                    }`}
                  >
                    <Check className="w-3.5 h-3.5" />
                    {tour.confirmed ? 'Slot Confirmed' : 'Confirm Tour'}
                  </button>
                </div>
              </article>
            ))}
          </section>
        )}

        {/* POST NEW TAB */}
        {agentTab === 'post' && (
          <form onSubmit={handlePublish} className="anim-up-3 space-y-5 max-w-2xl mx-auto">
            {/* Sell / Rent Toggle */}
            <div className="rounded-2xl bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border border-light-outline-variant dark:border-dark-outline-variant p-4">
              <label className="block text-[12px] font-semibold uppercase tracking-wider text-light-on-surface-variant dark:text-dark-on-surface-variant mb-2.5">
                Listing Purpose
              </label>
              <div className="grid grid-cols-2 gap-2 p-1 rounded-full bg-light-surface-container dark:bg-dark-surface-container">
                {(['buy', 'rent'] as const).map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => setListingMode(m)}
                    className={`h-10 rounded-full text-[13px] font-semibold transition-all cursor-pointer ${
                      listingMode === m
                        ? 'bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary shadow-sm'
                        : 'text-light-on-surface-variant dark:text-dark-on-surface-variant'
                    }`}
                  >
                    {m === 'buy' ? 'Sell Property' : 'Rent / Lease'}
                  </button>
                ))}
              </div>
            </div>

            {/* 12 Property Types Grid */}
            <div className="rounded-2xl bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border border-light-outline-variant dark:border-dark-outline-variant p-4">
              <label className="block text-[12px] font-semibold uppercase tracking-wider text-light-on-surface-variant dark:text-dark-on-surface-variant mb-3">
                Property Type
              </label>
              <div className="grid grid-cols-3 gap-2.5">
                {PROPERTY_TYPES.map((type) => {
                  const Icon = type.icon;
                  const active = selectedType === type.id;
                  return (
                    <button
                      key={type.id}
                      type="button"
                      onClick={() => setSelectedType(type.id)}
                      className={`h-[74px] rounded-xl border flex flex-col items-center justify-center gap-1.5 text-[12px] font-semibold transition-all cursor-pointer ${
                        active
                          ? 'bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary border-light-primary dark:border-dark-primary shadow-sm'
                          : 'bg-light-surface-container-low dark:bg-dark-surface-container text-light-on-surface dark:text-dark-on-surface border-transparent hover:border-light-outline-variant dark:hover:border-dark-outline-variant'
                      }`}
                    >
                      <Icon className="w-[18px] h-[18px]" strokeWidth={1.9} />
                      <span className="leading-none">{type.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* BHK & Bachelors */}
            <div className="rounded-2xl bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border border-light-outline-variant dark:border-dark-outline-variant p-4 space-y-4">
              <div>
                <label className="block text-[12px] font-semibold uppercase tracking-wider text-light-on-surface-variant dark:text-dark-on-surface-variant mb-2.5">
                  Configuration (BHK)
                </label>
                <div className="flex flex-wrap gap-2">
                  {BHK_OPTIONS.map((bhk) => (
                    <button
                      key={bhk}
                      type="button"
                      onClick={() => setSelectedBhk(bhk)}
                      className={`h-9 px-4 rounded-full text-[13px] font-semibold border transition-colors cursor-pointer ${
                        selectedBhk === bhk
                          ? 'bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary border-light-primary dark:border-dark-primary'
                          : 'bg-light-surface-container-low dark:bg-dark-surface-container text-light-on-surface dark:text-dark-on-surface border-transparent'
                      }`}
                    >
                      {bhk}
                    </button>
                  ))}
                </div>
              </div>

              <div className="pt-3 border-t border-light-outline-variant dark:border-dark-outline-variant">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="text-[14px] font-semibold text-light-on-surface dark:text-dark-on-surface">
                      Bachelors Allowed
                    </p>
                    <p className="text-[12px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                      Specify occupancy & tenant preference
                    </p>
                  </div>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={bachelorsAllowed}
                    onClick={() => setBachelorsAllowed((v) => !v)}
                    className={`w-12 h-7 rounded-full p-1 transition-colors cursor-pointer shrink-0 ${
                      bachelorsAllowed ? 'bg-light-secondary' : 'bg-light-surface-container-highest dark:bg-dark-surface-container-highest'
                    }`}
                  >
                    <span
                      className={`block w-5 h-5 rounded-full bg-white shadow transition-transform ${
                        bachelorsAllowed ? 'translate-x-5' : 'translate-x-0'
                      }`}
                    />
                  </button>
                </div>

                {bachelorsAllowed && (
                  <div className="mt-4 pt-3 border-t border-light-outline-variant/60 dark:border-dark-outline-variant/60 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-[13px] font-medium text-light-on-surface dark:text-dark-on-surface">
                        Minimum People
                      </span>
                      <div className="flex items-center gap-3">
                        <button
                          type="button"
                          onClick={() => setMinPeople((n) => Math.max(1, n - 1))}
                          aria-label="Decrease minimum people"
                          className="w-8 h-8 rounded-full bg-light-surface-container dark:bg-dark-surface-container flex items-center justify-center text-light-on-surface dark:text-dark-on-surface cursor-pointer"
                        >
                          <Minus className="w-4 h-4" />
                        </button>
                        <span className="font-mono text-[14px] font-bold w-5 text-center text-light-on-surface dark:text-dark-on-surface">
                          {minPeople}
                        </span>
                        <button
                          type="button"
                          onClick={() => setMinPeople((n) => Math.min(10, n + 1))}
                          aria-label="Increase minimum people"
                          className="w-8 h-8 rounded-full bg-light-surface-container dark:bg-dark-surface-container flex items-center justify-center text-light-on-surface dark:text-dark-on-surface cursor-pointer"
                        >
                          <Plus className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {BACHELOR_PREFS.map((pref) => (
                        <button
                          key={pref}
                          type="button"
                          onClick={() => setBachelorPref(pref)}
                          className={`h-8 px-3.5 rounded-full text-[12px] font-semibold transition-colors cursor-pointer ${
                            bachelorPref === pref
                              ? 'bg-light-secondary text-white'
                              : 'bg-light-surface-container dark:bg-dark-surface-container text-light-on-surface-variant dark:text-dark-on-surface-variant'
                          }`}
                        >
                          {pref}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Photos */}
            <div className="rounded-2xl bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border border-light-outline-variant dark:border-dark-outline-variant p-4">
              <div className="flex items-center justify-between mb-3">
                <label className="text-[12px] font-semibold uppercase tracking-wider text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  Property Photos
                </label>
                <span className="font-mono text-[11px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  {photos.length}/8
                </span>
              </div>

              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                multiple
                onChange={handlePhotoUpload}
                className="hidden"
              />

              <div className="grid grid-cols-3 sm:grid-cols-4 gap-2.5">
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="aspect-square rounded-xl border-2 border-dashed border-light-outline-variant dark:border-dark-outline-variant hover:border-light-secondary flex flex-col items-center justify-center gap-1 text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-secondary transition-colors cursor-pointer"
                >
                  <ImagePlus className="w-6 h-6" />
                  <span className="text-[11px] font-semibold">Add Photos</span>
                </button>
                {photos.map((photo, idx) => (
                  <div key={photo.url} className="relative aspect-square rounded-xl overflow-hidden group">
                    <img
                      src={photo.url}
                      alt={`Upload preview ${idx + 1}`}
                      className="w-full h-full object-cover"
                    />
                    <button
                      type="button"
                      onClick={() => removePhoto(idx)}
                      aria-label={`Remove photo ${idx + 1}`}
                      className="absolute top-1.5 right-1.5 w-6 h-6 rounded-full bg-black/70 text-white flex items-center justify-center cursor-pointer"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                    {idx === 0 && (
                      <span className="absolute bottom-1.5 left-1.5 px-1.5 py-0.5 rounded bg-black/70 text-white text-[10px] font-semibold">
                        Cover
                      </span>
                    )}
                  </div>
                ))}
              </div>
              {photos.length > 0 && (
                <button
                  type="button"
                  onClick={() => setPhotos([])}
                  className="mt-2.5 inline-flex items-center gap-1 text-[12px] font-medium text-rose-600 cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  Clear all photos
                </button>
              )}
            </div>

            {/* Details & Smart Location */}
            <div className="rounded-2xl bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border border-light-outline-variant dark:border-dark-outline-variant p-4 space-y-4">
              <div>
                <label className="block text-[12px] font-semibold text-light-on-surface dark:text-dark-on-surface mb-1.5">
                  Property Title *
                </label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g., Sunlit 3BHK Courtyard Villa"
                  className="w-full h-11 px-3.5 rounded-xl bg-light-surface-container-low dark:bg-dark-surface-container border border-transparent focus:border-light-secondary outline-none text-[14px] text-light-on-surface dark:text-dark-on-surface"
                />
              </div>

              <div className="relative">
                <label className="block text-[12px] font-semibold text-light-on-surface dark:text-dark-on-surface mb-1.5">
                  Area / City / State
                </label>
                <div className="relative">
                  <MapPin className="w-4 h-4 text-light-on-surface-variant dark:text-dark-on-surface-variant absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={locQuery}
                    onFocus={() => setShowLocSuggestions(true)}
                    onBlur={() => window.setTimeout(() => setShowLocSuggestions(false), 160)}
                    onChange={(e) => {
                      setLocQuery(e.target.value);
                      setSelectedLoc(null);
                      setShowLocSuggestions(true);
                    }}
                    placeholder="Type area, city, or state..."
                    className="w-full h-11 pl-10 pr-3.5 rounded-xl bg-light-surface-container-low dark:bg-dark-surface-container border border-transparent focus:border-light-secondary outline-none text-[14px] text-light-on-surface dark:text-dark-on-surface"
                  />
                </div>
                {showLocSuggestions && locSuggestions.length > 0 && (
                  <ul className="absolute z-20 mt-1.5 w-full rounded-xl bg-light-surface-container-lowest dark:bg-dark-surface-container-high border border-light-outline-variant dark:border-dark-outline-variant shadow-lg overflow-hidden max-h-56 overflow-y-auto">
                    {locSuggestions.map((loc) => (
                      <li key={`${loc.area}-${loc.city}-${loc.state}`}>
                        <button
                          type="button"
                          onMouseDown={(e) => {
                            e.preventDefault();
                            setSelectedLoc(loc);
                            setLocQuery(`${loc.area}, ${loc.city}, ${loc.state}`);
                            setShowLocSuggestions(false);
                          }}
                          className="w-full px-3.5 py-2.5 text-left hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container flex items-center justify-between gap-2 text-[13px] cursor-pointer"
                        >
                          <span className="font-semibold text-light-on-surface dark:text-dark-on-surface">
                            {loc.area}
                          </span>
                          <span className="text-[12px] text-light-on-surface-variant dark:text-dark-on-surface-variant truncate">
                            {loc.city}, {loc.state}
                          </span>
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[12px] font-semibold text-light-on-surface dark:text-dark-on-surface mb-1.5">
                    {listingMode === 'rent' ? 'Monthly Rent *' : 'Expected Price *'}
                  </label>
                  <input
                    type="text"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    placeholder={listingMode === 'rent' ? 'e.g., 55,000/mo' : 'e.g., 2.40 Cr'}
                    className="w-full h-11 px-3.5 rounded-xl bg-light-surface-container-low dark:bg-dark-surface-container border border-transparent focus:border-light-secondary outline-none text-[14px] text-light-on-surface dark:text-dark-on-surface"
                  />
                </div>
                <div>
                  <label className="block text-[12px] font-semibold text-light-on-surface dark:text-dark-on-surface mb-1.5">
                    Built-up Area (sq.ft)
                  </label>
                  <input
                    type="text"
                    value={areaSqft}
                    onChange={(e) => setAreaSqft(e.target.value)}
                    placeholder="e.g., 2,150"
                    className="w-full h-11 px-3.5 rounded-xl bg-light-surface-container-low dark:bg-dark-surface-container border border-transparent focus:border-light-secondary outline-none text-[14px] text-light-on-surface dark:text-dark-on-surface"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[12px] font-semibold text-light-on-surface dark:text-dark-on-surface mb-1.5">
                  WhatsApp / Call Mobile
                </label>
                <input
                  type="tel"
                  value={mobile}
                  onChange={(e) => setMobile(e.target.value)}
                  placeholder="+91 98765 43210"
                  className="w-full h-11 px-3.5 rounded-xl bg-light-surface-container-low dark:bg-dark-surface-container border border-transparent focus:border-light-secondary outline-none text-[14px] text-light-on-surface dark:text-dark-on-surface"
                />
              </div>

              <div>
                <label className="block text-[12px] font-semibold text-light-on-surface dark:text-dark-on-surface mb-1.5">
                  Highlight Description
                </label>
                <textarea
                  rows={3}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Describe natural light, Vastu compliance, parking, or nearby metro..."
                  className="w-full p-3.5 rounded-xl bg-light-surface-container-low dark:bg-dark-surface-container border border-transparent focus:border-light-secondary outline-none text-[14px] text-light-on-surface dark:text-dark-on-surface resize-none"
                />
              </div>
            </div>

            {/* 3D Flip Publish Button */}
            <div className="flip-btn-wrap pt-1">
              <div className={`flip-btn-inner ${isFlipped ? 'is-flipped' : ''}`}>
                <button
                  type="submit"
                  className="flip-btn-face rounded-full bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-headline text-[15px] font-bold shadow-lg hover:bg-light-primary-container transition-colors cursor-pointer flex items-center justify-center gap-2"
                >
                  <Sparkles className="w-4 h-4" />
                  {language === 'hi' ? 'प्रॉपर्टी लाइव करें' : 'Publish Listing Now'}
                </button>
                <div className="flip-btn-face flip-btn-back rounded-full bg-emerald-600 text-white font-headline text-[15px] font-bold flex items-center justify-center gap-2 shadow-lg">
                  <CheckCircle2 className="w-5 h-5" />
                  Published to Apna Ghar!
                </div>
              </div>
            </div>
          </form>
        )}
      </main>
    </div>
  );
}
