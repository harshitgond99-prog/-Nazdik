import React, { useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  BadgeCheck,
  Building2,
  Camera,
  Check,
  ChevronDown,
  ChevronRight,
  CreditCard,
  Globe,
  Heart,
  HelpCircle,
  Info,
  LogOut,
  MessageCircle,
  Moon,
  Pause,
  Pencil,
  Phone,
  Play,
  Shield,
  Sparkles,
  Sun,
  Trash2,
  X,
} from 'lucide-react';
import { SafeImage } from '../components/SafeImage';
import { useApp } from '../context/AppContext';
import { HELP_FAQS, MEMBERSHIP_PLANS } from '../data/properties';

type PaymentMethod = 'UPI' | 'Card' | 'NetBanking';

export function ProfileSettingsScreen() {
  const {
    profile,
    updateProfile,
    properties,
    myListingIds,
    updateProperty,
    deleteProperty,
    savedIds,
    darkMode,
    toggleDarkMode,
    language,
    setLanguage,
    activePlanId,
    setActivePlanId,
    navigate,
    showToast,
    resetSession,
  } = useApp();

  const fileInputRef = useRef<HTMLInputElement>(null);

  // Inline profile edit state
  const [editingProfile, setEditingProfile] = useState(false);
  const [draftName, setDraftName] = useState(profile.name);
  const [draftCity, setDraftCity] = useState(profile.city);

  // Accordions
  const [accountOpen, setAccountOpen] = useState(true);
  const [prefsOpen, setPrefsOpen] = useState(true);
  const [showListingsManager, setShowListingsManager] = useState(false);
  const [editingListingId, setEditingListingId] = useState<string | null>(null);
  const [editTitle, setEditTitle] = useState('');
  const [editPrice, setEditPrice] = useState('');

  // Drawers / Modals
  const [planModalOpen, setPlanModalOpen] = useState(false);
  const [selectedPlanTab, setSelectedPlanTab] = useState(activePlanId);
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('UPI');
  const [securityOpen, setSecurityOpen] = useState(false);
  const [helpOpen, setHelpOpen] = useState(false);
  const [aboutOpen, setAboutOpen] = useState(false);
  const [aboutTab, setAboutTab] = useState<'desc' | 'roadmap'>('desc');

  // Slide to sign out state
  const sliderTrackRef = useRef<HTMLDivElement>(null);
  const [dragProgress, setDragProgress] = useState(0); // 0..1
  const [isDragging, setIsDragging] = useState(false);
  const [signedOutDone, setSignedOutDone] = useState(false);

  const myListings = useMemo(
    () => properties.filter((p) => myListingIds.includes(p.id)),
    [properties, myListingIds]
  );

  const activePlan =
    MEMBERSHIP_PLANS.find((p) => p.id === activePlanId) || MEMBERSHIP_PLANS[0];
  const modalPlan =
    MEMBERSHIP_PLANS.find((p) => p.id === selectedPlanTab) || MEMBERSHIP_PLANS[0];

  const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        updateProfile({ avatar: reader.result });
        showToast('Profile photo updated');
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSaveProfile = () => {
    if (!draftName.trim()) {
      showToast('Name cannot be empty');
      return;
    }
    updateProfile({
      name: draftName.trim(),
      city: draftCity.trim() || profile.city,
      location: draftCity.trim() || profile.location,
    });
    setEditingProfile(false);
    showToast('Profile updated');
  };

  const triggerSignOutComplete = () => {
    setDragProgress(1);
    setSignedOutDone(true);
    setIsDragging(false);
    window.setTimeout(() => {
      resetSession();
      setSignedOutDone(false);
      setDragProgress(0);
    }, 650);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (signedOutDone) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    setIsDragging(true);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging || !sliderTrackRef.current || signedOutDone) return;
    const rect = sliderTrackRef.current.getBoundingClientRect();
    const maxTravel = Math.max(1, rect.width - 56);
    const offset = Math.max(0, Math.min(maxTravel, e.clientX - rect.left - 28));
    setDragProgress(offset / maxTravel);
  };

  const handlePointerUp = () => {
    if (!isDragging || signedOutDone) return;
    setIsDragging(false);
    if (dragProgress >= 0.78) {
      triggerSignOutComplete();
    } else {
      setDragProgress(0);
    }
  };

  const handleActivatePlan = () => {
    setActivePlanId(modalPlan.id);
    setPlanModalOpen(false);
    showToast(`${modalPlan.name} activated via ${paymentMethod}`);
  };

  return (
    <div className="min-h-screen bg-light-background dark:bg-dark-background pb-28 lg:pb-12">
      {/* Obsidian Top Header Band */}
      <div className="bg-light-primary dark:bg-dark-surface-container-low text-white pb-20 pt-5 px-4 lg:px-8">
        <div className="max-w-3xl mx-auto flex items-center justify-between">
          <button
            type="button"
            onClick={() => navigate('home')}
            aria-label="Back to home"
            className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-[18px] h-[18px]" />
          </button>
          <h1 className="font-headline text-[17px] font-bold tracking-tight">
            {language === 'hi' ? 'प्रोफ़ाइल और सेटिंग्स' : 'Profile & Settings'}
          </h1>
          <button
            type="button"
            onClick={() => {
              setDraftName(profile.name);
              setDraftCity(profile.city);
              setEditingProfile((v) => !v);
            }}
            className="h-9 px-3.5 rounded-full bg-white/10 hover:bg-white/20 text-[12px] font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <Pencil className="w-3.5 h-3.5" />
            {editingProfile
              ? language === 'hi'
                ? 'बंद'
                : 'Close'
              : language === 'hi'
                ? 'एडिट'
                : 'Edit'}
          </button>
        </div>
      </div>

      <main className="max-w-3xl mx-auto px-4 lg:px-8 -mt-14 space-y-5">
        {/* Floating Identity Card */}
        <section className="anim-up-1 rounded-3xl bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border border-light-outline-variant dark:border-dark-outline-variant shadow-[0_12px_32px_rgba(17,19,21,0.08)] p-5">
          <div className="flex items-center gap-4">
            <div className="relative shrink-0">
              <SafeImage
                src={profile.avatar}
                alt={profile.name}
                className="w-20 h-20 rounded-full object-cover ring-4 ring-light-background dark:ring-dark-surface-container"
              />
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleAvatarChange}
                className="hidden"
              />
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                aria-label="Upload profile photo"
                className="absolute bottom-0 right-0 w-7 h-7 rounded-full bg-light-primary dark:bg-dark-primary text-white dark:text-dark-on-primary border-2 border-white dark:border-dark-surface-container-lowest flex items-center justify-center cursor-pointer"
              >
                <Camera className="w-3.5 h-3.5" />
              </button>
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-1.5">
                <h2 className="font-headline text-[20px] font-bold text-light-on-surface dark:text-dark-on-surface truncate">
                  {profile.name}
                </h2>
                <BadgeCheck className="w-4 h-4 text-light-secondary shrink-0" />
              </div>
              <p className="text-[13px] font-medium text-light-secondary dark:text-dark-secondary">
                {profile.role}
              </p>
              <p className="text-[12px] text-light-on-surface-variant dark:text-dark-on-surface-variant truncate mt-0.5">
                {profile.city} · {profile.mobile}
              </p>
            </div>
          </div>

          {editingProfile && (
            <div className="mt-4 pt-4 border-t border-light-outline-variant dark:border-dark-outline-variant space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-semibold uppercase tracking-wide text-light-on-surface-variant dark:text-dark-on-surface-variant mb-1">
                    Full Name
                  </label>
                  <input
                    type="text"
                    value={draftName}
                    onChange={(e) => setDraftName(e.target.value)}
                    className="w-full h-10 px-3 rounded-xl bg-light-surface-container-low dark:bg-dark-surface-container text-[14px] text-light-on-surface dark:text-dark-on-surface outline-none focus:ring-2 focus:ring-light-secondary"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold uppercase tracking-wide text-light-on-surface-variant dark:text-dark-on-surface-variant mb-1">
                    City
                  </label>
                  <input
                    type="text"
                    value={draftCity}
                    onChange={(e) => setDraftCity(e.target.value)}
                    className="w-full h-10 px-3 rounded-xl bg-light-surface-container-low dark:bg-dark-surface-container text-[14px] text-light-on-surface dark:text-dark-on-surface outline-none focus:ring-2 focus:ring-light-secondary"
                  />
                </div>
              </div>
              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setEditingProfile(false)}
                  className="h-9 px-4 rounded-full bg-light-surface-container dark:bg-dark-surface-container text-[12px] font-semibold text-light-on-surface dark:text-dark-on-surface cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleSaveProfile}
                  className="h-9 px-4 rounded-full bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary text-[12px] font-semibold cursor-pointer"
                >
                  Save Changes
                </button>
              </div>
            </div>
          )}

          {/* 3-col Stats */}
          <div className="mt-5 pt-4 border-t border-light-outline-variant dark:border-dark-outline-variant grid grid-cols-3 text-center divide-x divide-light-outline-variant dark:divide-dark-outline-variant">
            <button
              type="button"
              onClick={() => navigate('agent', { agentTab: 'listings' })}
              className="px-2 cursor-pointer"
            >
              <span className="font-headline text-[19px] font-bold text-light-on-surface dark:text-dark-on-surface">
                {myListings.length}
              </span>
              <span className="block text-[11px] text-light-on-surface-variant dark:text-dark-on-surface-variant mt-0.5">
                {language === 'hi' ? 'मेरी लिस्टिंग' : 'My Listings'}
              </span>
            </button>
            <button
              type="button"
              onClick={() => navigate('saved')}
              className="px-2 cursor-pointer"
            >
              <span className="font-headline text-[19px] font-bold text-light-on-surface dark:text-dark-on-surface">
                {savedIds.length}
              </span>
              <span className="block text-[11px] text-light-on-surface-variant dark:text-dark-on-surface-variant mt-0.5">
                {language === 'hi' ? 'सेव्ड' : 'Saved'}
              </span>
            </button>
            <div className="px-2">
              <span className="font-headline text-[19px] font-bold text-light-on-surface dark:text-dark-on-surface">
                4.9
              </span>
              <span className="block text-[11px] text-light-on-surface-variant dark:text-dark-on-surface-variant mt-0.5">
                {language === 'hi' ? 'रेटिंग' : 'Rating'}
              </span>
            </div>
          </div>
        </section>

        {/* Membership Showcase Banner */}
        <button
          type="button"
          onClick={() => {
            setSelectedPlanTab(activePlanId);
            setPlanModalOpen(true);
          }}
          className={`anim-up-2 w-full text-left rounded-3xl p-5 text-white bg-gradient-to-br ${activePlan.gradient} shadow-lg hover:brightness-105 transition-all flex items-center justify-between gap-4 cursor-pointer`}
        >
          <div className="min-w-0">
            <div className="flex items-center gap-1.5 text-white/85 text-[11px] font-semibold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5" />
              Apna Ghar Membership
            </div>
            <h3 className="mt-1 font-headline text-[20px] font-bold truncate">
              {activePlan.name}
            </h3>
            <p className="text-[12px] text-white/80 mt-0.5">
              {activePlan.price} · {activePlan.validity} validity
            </p>
          </div>
          <span className="h-10 px-4 rounded-full bg-white text-light-primary text-[12px] font-bold flex items-center shrink-0">
            {language === 'hi' ? 'प्लान देखें' : 'Upgrade'}
          </span>
        </button>

        {/* Account & Listings Accordion */}
        <section className="anim-up-3 rounded-3xl bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border border-light-outline-variant dark:border-dark-outline-variant overflow-hidden">
          <button
            type="button"
            onClick={() => setAccountOpen((v) => !v)}
            className="w-full px-5 py-4 flex items-center justify-between text-left cursor-pointer"
          >
            <span className="font-title text-[14px] font-bold text-light-on-surface dark:text-dark-on-surface">
              {language === 'hi' ? 'खाता और लिस्टिंग' : 'Account & Listings'}
            </span>
            <ChevronDown
              className={`w-4 h-4 text-light-on-surface-variant transition-transform ${
                accountOpen ? 'rotate-180' : ''
              }`}
            />
          </button>

          {accountOpen && (
            <div className="border-t border-light-outline-variant dark:border-dark-outline-variant divide-y divide-light-outline-variant dark:divide-dark-outline-variant">
              {/* Property Listings manager */}
              <div>
                <button
                  type="button"
                  onClick={() => setShowListingsManager((v) => !v)}
                  className="w-full px-5 py-3.5 flex items-center justify-between gap-3 hover:bg-light-surface-container-low/60 dark:hover:bg-dark-surface-container/60 transition-colors cursor-pointer"
                >
                  <div className="flex items-center gap-3">
                    <Building2 className="w-[18px] h-[18px] text-light-on-surface-variant dark:text-dark-on-surface-variant" />
                    <span className="text-[14px] font-medium text-light-on-surface dark:text-dark-on-surface">
                      {language === 'hi' ? 'प्रॉपर्टी लिस्टिंग प्रबंधित करें' : 'Property Listings Manager'}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-[12px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                      {myListings.length}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-light-on-surface-variant transition-transform ${
                        showListingsManager ? 'rotate-180' : ''
                      }`}
                    />
                  </div>
                </button>

                {showListingsManager && (
                  <div className="px-5 pb-4 pt-1 space-y-2.5 bg-light-surface-container-low/40 dark:bg-dark-surface-container/40">
                    {myListings.map((item) => {
                      const isEditing = editingListingId === item.id;
                      return (
                        <div
                          key={item.id}
                          className="rounded-xl bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border border-light-outline-variant dark:border-dark-outline-variant p-3"
                        >
                          {isEditing ? (
                            <div className="space-y-2">
                              <input
                                type="text"
                                value={editTitle}
                                onChange={(e) => setEditTitle(e.target.value)}
                                className="w-full h-9 px-3 rounded-lg bg-light-surface-container-low dark:bg-dark-surface-container text-[13px] text-light-on-surface dark:text-dark-on-surface outline-none"
                              />
                              <input
                                type="text"
                                value={editPrice}
                                onChange={(e) => setEditPrice(e.target.value)}
                                className="w-full h-9 px-3 rounded-lg bg-light-surface-container-low dark:bg-dark-surface-container text-[13px] text-light-on-surface dark:text-dark-on-surface outline-none"
                              />
                              <div className="flex justify-end gap-2">
                                <button
                                  type="button"
                                  onClick={() => setEditingListingId(null)}
                                  className="h-8 px-3 rounded-full bg-light-surface-container dark:bg-dark-surface-container text-[11px] font-semibold cursor-pointer"
                                >
                                  Cancel
                                </button>
                                <button
                                  type="button"
                                  onClick={() => {
                                    updateProperty(item.id, {
                                      title: editTitle.trim() || item.title,
                                      price: editPrice.trim() || item.price,
                                    });
                                    setEditingListingId(null);
                                    showToast('Listing updated');
                                  }}
                                  className="h-8 px-3 rounded-full bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary text-[11px] font-semibold cursor-pointer"
                                >
                                  Save
                                </button>
                              </div>
                            </div>
                          ) : (
                            <div className="flex items-center gap-3">
                              <SafeImage
                                src={item.img}
                                alt={item.title}
                                className="w-12 h-12 rounded-lg object-cover shrink-0"
                              />
                              <div className="min-w-0 flex-1">
                                <p className="text-[13px] font-semibold text-light-on-surface dark:text-dark-on-surface truncate">
                                  {item.title}
                                </p>
                                <p className="text-[12px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                                  {item.price} · {item.status}
                                </p>
                              </div>
                              <div className="flex items-center gap-1 shrink-0">
                                <button
                                  type="button"
                                  aria-label="Edit listing"
                                  onClick={() => {
                                    setEditingListingId(item.id);
                                    setEditTitle(item.title);
                                    setEditPrice(item.price);
                                  }}
                                  className="w-8 h-8 rounded-lg hover:bg-light-surface-container dark:hover:bg-dark-surface-container flex items-center justify-center text-light-on-surface-variant cursor-pointer"
                                >
                                  <Pencil className="w-3.5 h-3.5" />
                                </button>
                                <button
                                  type="button"
                                  aria-label={item.status === 'Paused' ? 'Resume listing' : 'Pause listing'}
                                  onClick={() => {
                                    const nextStatus = item.status === 'Paused' ? 'Approved' : 'Paused';
                                    updateProperty(item.id, { status: nextStatus });
                                    showToast(`Listing ${nextStatus === 'Paused' ? 'paused' : 'resumed'}`);
                                  }}
                                  className="w-8 h-8 rounded-lg hover:bg-light-surface-container dark:hover:bg-dark-surface-container flex items-center justify-center text-light-on-surface-variant cursor-pointer"
                                >
                                  {item.status === 'Paused' ? (
                                    <Play className="w-3.5 h-3.5" />
                                  ) : (
                                    <Pause className="w-3.5 h-3.5" />
                                  )}
                                </button>
                                <button
                                  type="button"
                                  aria-label="Delete listing"
                                  onClick={() => {
                                    deleteProperty(item.id);
                                    showToast('Listing removed');
                                  }}
                                  className="w-8 h-8 rounded-lg hover:bg-rose-50 dark:hover:bg-rose-900/30 flex items-center justify-center text-rose-600 cursor-pointer"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>

              <button
                type="button"
                onClick={() => navigate('saved')}
                className="w-full px-5 py-3.5 flex items-center justify-between gap-3 hover:bg-light-surface-container-low/60 dark:hover:bg-dark-surface-container/60 transition-colors cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  <Heart className="w-[18px] h-[18px] text-light-on-surface-variant dark:text-dark-on-surface-variant" />
                  <span className="text-[14px] font-medium text-light-on-surface dark:text-dark-on-surface">
                    {language === 'hi' ? 'सेव्ड प्रॉपर्टीज' : 'Saved Properties'}
                  </span>
                </div>
                <ChevronRight className="w-4 h-4 text-light-on-surface-variant" />
              </button>

              <button
                type="button"
                onClick={() => {
                  setSelectedPlanTab(activePlanId);
                  setPlanModalOpen(true);
                }}
                className="w-full px-5 py-3.5 flex items-center justify-between gap-3 hover:bg-light-surface-container-low/60 dark:hover:bg-dark-surface-container/60 transition-colors cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  <CreditCard className="w-[18px] h-[18px] text-light-on-surface-variant dark:text-dark-on-surface-variant" />
                  <span className="text-[14px] font-medium text-light-on-surface dark:text-dark-on-surface">
                    {language === 'hi' ? 'पेमेंट और प्लान' : 'Payments & Plan'}
                  </span>
                </div>
                <span className="text-[12px] text-light-secondary dark:text-dark-secondary font-semibold">
                  {activePlan.name}
                </span>
              </button>
            </div>
          )}
        </section>

        {/* Preferences & Support Accordion */}
        <section className="rounded-3xl bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border border-light-outline-variant dark:border-dark-outline-variant overflow-hidden">
          <button
            type="button"
            onClick={() => setPrefsOpen((v) => !v)}
            className="w-full px-5 py-4 flex items-center justify-between text-left cursor-pointer"
          >
            <span className="font-title text-[14px] font-bold text-light-on-surface dark:text-dark-on-surface">
              {language === 'hi' ? 'पसंद और सहायता' : 'Preferences & Support'}
            </span>
            <ChevronDown
              className={`w-4 h-4 text-light-on-surface-variant transition-transform ${
                prefsOpen ? 'rotate-180' : ''
              }`}
            />
          </button>

          {prefsOpen && (
            <div className="border-t border-light-outline-variant dark:border-dark-outline-variant divide-y divide-light-outline-variant dark:divide-dark-outline-variant">
              {/* Language Switcher */}
              <div className="px-5 py-3.5 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <Globe className="w-[18px] h-[18px] text-light-on-surface-variant dark:text-dark-on-surface-variant" />
                  <span className="text-[14px] font-medium text-light-on-surface dark:text-dark-on-surface">
                    {language === 'hi' ? 'भाषा' : 'Language'}
                  </span>
                </div>
                <div className="flex items-center p-0.5 rounded-full bg-light-surface-container dark:bg-dark-surface-container">
                  <button
                    type="button"
                    onClick={() => setLanguage('en')}
                    className={`h-7 px-3 rounded-full text-[12px] font-semibold cursor-pointer transition-colors ${
                      language === 'en'
                        ? 'bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary'
                        : 'text-light-on-surface-variant dark:text-dark-on-surface-variant'
                    }`}
                  >
                    EN
                  </button>
                  <button
                    type="button"
                    onClick={() => setLanguage('hi')}
                    className={`h-7 px-3 rounded-full text-[12px] font-semibold cursor-pointer transition-colors ${
                      language === 'hi'
                        ? 'bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary'
                        : 'text-light-on-surface-variant dark:text-dark-on-surface-variant'
                    }`}
                  >
                    हिन्दी
                  </button>
                </div>
              </div>

              {/* Dark Mode Toggle */}
              <div className="px-5 py-3.5 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  {darkMode ? (
                    <Moon className="w-[18px] h-[18px] text-light-on-surface-variant dark:text-dark-on-surface-variant" />
                  ) : (
                    <Sun className="w-[18px] h-[18px] text-light-on-surface-variant dark:text-dark-on-surface-variant" />
                  )}
                  <span className="text-[14px] font-medium text-light-on-surface dark:text-dark-on-surface">
                    {language === 'hi' ? 'डार्क मोड' : 'Dark Mode'}
                  </span>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={darkMode}
                  onClick={toggleDarkMode}
                  className={`w-12 h-7 rounded-full p-1 transition-colors cursor-pointer ${
                    darkMode ? 'bg-light-secondary' : 'bg-light-surface-container-highest'
                  }`}
                >
                  <span
                    className={`block w-5 h-5 rounded-full bg-white shadow transition-transform ${
                      darkMode ? 'translate-x-5' : 'translate-x-0'
                    }`}
                  />
                </button>
              </div>

              <button
                type="button"
                onClick={() => setSecurityOpen(true)}
                className="w-full px-5 py-3.5 flex items-center justify-between gap-3 hover:bg-light-surface-container-low/60 dark:hover:bg-dark-surface-container/60 transition-colors cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  <Shield className="w-[18px] h-[18px] text-light-on-surface-variant dark:text-dark-on-surface-variant" />
                  <span className="text-[14px] font-medium text-light-on-surface dark:text-dark-on-surface">
                    {language === 'hi' ? 'सुरक्षा और गोपनीयता' : 'Security & Privacy'}
                  </span>
                </div>
                <ChevronRight className="w-4 h-4 text-light-on-surface-variant" />
              </button>

              <button
                type="button"
                onClick={() => setHelpOpen(true)}
                className="w-full px-5 py-3.5 flex items-center justify-between gap-3 hover:bg-light-surface-container-low/60 dark:hover:bg-dark-surface-container/60 transition-colors cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  <HelpCircle className="w-[18px] h-[18px] text-light-on-surface-variant dark:text-dark-on-surface-variant" />
                  <span className="text-[14px] font-medium text-light-on-surface dark:text-dark-on-surface">
                    {language === 'hi' ? 'सहायता केंद्र' : 'Help Center'}
                  </span>
                </div>
                <ChevronRight className="w-4 h-4 text-light-on-surface-variant" />
              </button>

              <button
                type="button"
                onClick={() => setAboutOpen(true)}
                className="w-full px-5 py-3.5 flex items-center justify-between gap-3 hover:bg-light-surface-container-low/60 dark:hover:bg-dark-surface-container/60 transition-colors cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  <Info className="w-[18px] h-[18px] text-light-on-surface-variant dark:text-dark-on-surface-variant" />
                  <span className="text-[14px] font-medium text-light-on-surface dark:text-dark-on-surface">
                    {language === 'hi' ? 'Apna Ghar के बारे में' : 'About Apna Ghar'}
                  </span>
                </div>
                <ChevronRight className="w-4 h-4 text-light-on-surface-variant" />
              </button>
            </div>
          )}
        </section>

        {/* Draggable Slide to Sign Out */}
        <section className="pt-1">
          <div
            ref={sliderTrackRef}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            className={`relative h-[58px] rounded-full overflow-hidden select-none touch-none border transition-colors ${
              signedOutDone
                ? 'bg-emerald-600 border-emerald-600'
                : 'bg-light-surface-container-lowest dark:bg-dark-surface-container border-light-outline-variant dark:border-dark-outline-variant'
            }`}
          >
            {/* Fill progress */}
            <div
              className={`absolute inset-y-0 left-0 transition-colors ${
                signedOutDone ? 'bg-emerald-600' : 'bg-rose-500/15'
              }`}
              style={{ width: `${Math.min(100, dragProgress * 100 + 8)}%` }}
            />

            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <span
                className={`text-[13px] font-semibold tracking-wide transition-opacity ${
                  signedOutDone
                    ? 'text-white opacity-100'
                    : 'text-rose-600 dark:text-rose-400'
                }`}
                style={{ opacity: signedOutDone ? 1 : Math.max(0.25, 1 - dragProgress) }}
              >
                {signedOutDone
                  ? 'Signed Out Successfully'
                  : language === 'hi'
                    ? 'साइन आउट करने के लिए स्लाइड करें'
                    : 'Slide to Sign Out'}
              </span>
            </div>

            <div
              role="slider"
              tabIndex={0}
              aria-label="Slide to sign out"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={Math.round(dragProgress * 100)}
              onPointerDown={handlePointerDown}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === 'ArrowRight') {
                  triggerSignOutComplete();
                }
              }}
              className={`absolute top-1 left-1 w-[48px] h-[48px] rounded-full shadow-md flex items-center justify-center cursor-grab active:cursor-grabbing ${
                signedOutDone
                  ? 'bg-white text-emerald-600 animate-signout-pop'
                  : 'bg-rose-600 text-white'
              }`}
              style={{
                transform: `translateX(${
                  sliderTrackRef.current
                    ? dragProgress * Math.max(0, sliderTrackRef.current.clientWidth - 56)
                    : 0
                }px)`,
                transition: isDragging ? 'none' : 'transform 220ms cubic-bezier(0.22, 1, 0.36, 1)',
              }}
            >
              {signedOutDone ? (
                <Check className="w-5 h-5" strokeWidth={2.5} />
              ) : (
                <LogOut className="w-[18px] h-[18px]" />
              )}
            </div>
          </div>
        </section>
      </main>

      {/* Membership Plan Modal */}
      {planModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/55 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4">
          <div className="anim-sheet w-full sm:max-w-lg rounded-t-3xl sm:rounded-3xl bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest border border-light-outline-variant dark:border-dark-outline-variant overflow-hidden max-h-[90vh] flex flex-col">
            <div className="px-5 py-4 border-b border-light-outline-variant dark:border-dark-outline-variant flex items-center justify-between">
              <h3 className="font-headline text-[17px] font-bold text-light-on-surface dark:text-dark-on-surface">
                Membership Plans
              </h3>
              <button
                type="button"
                onClick={() => setPlanModalOpen(false)}
                className="w-8 h-8 rounded-full hover:bg-light-surface-container dark:hover:bg-dark-surface-container flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-5 overflow-y-auto space-y-4">
              <div className="flex gap-2 overflow-x-auto no-scrollbar">
                {MEMBERSHIP_PLANS.map((plan) => (
                  <button
                    key={plan.id}
                    type="button"
                    onClick={() => setSelectedPlanTab(plan.id)}
                    className={`h-9 px-4 rounded-full text-[12px] font-semibold whitespace-nowrap shrink-0 cursor-pointer ${
                      selectedPlanTab === plan.id
                        ? 'bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary'
                        : 'bg-light-surface-container dark:bg-dark-surface-container text-light-on-surface-variant dark:text-dark-on-surface-variant'
                    }`}
                  >
                    {plan.name}
                  </button>
                ))}
              </div>

              <div className={`rounded-2xl p-4 text-white bg-gradient-to-br ${modalPlan.gradient}`}>
                <span className="text-[11px] font-semibold uppercase tracking-wide text-white/80">
                  {modalPlan.badge} · {modalPlan.validity}
                </span>
                <div className="mt-1 flex items-baseline justify-between gap-2">
                  <h4 className="font-headline text-[20px] font-bold">{modalPlan.name}</h4>
                  <span className="font-mono text-[16px] font-bold">{modalPlan.price}</span>
                </div>
                <p className="mt-2 text-[13px] text-white/85">{modalPlan.description}</p>
                <ul className="mt-3 space-y-1.5">
                  {modalPlan.features.map((feat) => (
                    <li key={feat} className="flex items-center gap-2 text-[12px]">
                      <Check className="w-3.5 h-3.5 shrink-0" />
                      {feat}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <p className="text-[12px] font-semibold text-light-on-surface-variant dark:text-dark-on-surface-variant mb-2">
                  Select Payment Method
                </p>
                <div className="grid grid-cols-3 gap-2">
                  {(['UPI', 'Card', 'NetBanking'] as PaymentMethod[]).map((method) => (
                    <button
                      key={method}
                      type="button"
                      onClick={() => setPaymentMethod(method)}
                      className={`h-10 rounded-xl text-[12px] font-semibold border cursor-pointer ${
                        paymentMethod === method
                          ? 'border-light-secondary bg-light-secondary-container/40 text-light-secondary dark:bg-dark-secondary-container/40 dark:text-dark-secondary'
                          : 'border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface'
                      }`}
                    >
                      {method}
                    </button>
                  ))}
                </div>
              </div>

              <button
                type="button"
                onClick={handleActivatePlan}
                className="w-full h-12 rounded-full bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary text-[14px] font-bold cursor-pointer hover:bg-light-primary-container transition-colors"
              >
                {activePlanId === modalPlan.id
                  ? `Renew ${modalPlan.name}`
                  : `Activate ${modalPlan.name} (${modalPlan.price})`}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Security Drawer */}
      {securityOpen && (
        <div className="fixed inset-0 z-50 bg-black/55 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4">
          <div className="anim-sheet w-full sm:max-w-md rounded-t-3xl sm:rounded-3xl bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest p-5 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-headline text-[17px] font-bold text-light-on-surface dark:text-dark-on-surface">
                Security & Compliance
              </h3>
              <button
                type="button"
                onClick={() => setSecurityOpen(false)}
                className="w-8 h-8 rounded-full hover:bg-light-surface-container dark:hover:bg-dark-surface-container flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="space-y-2.5 text-[13px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
              <p>
                <strong className="text-light-on-surface dark:text-dark-on-surface">DPDP Act 2023 Compliant:</strong>{' '}
                Your phone number and inquiries are shared only with verified sellers or buyers you explicitly contact.
              </p>
              <p>
                <strong className="text-light-on-surface dark:text-dark-on-surface">RERA Title Verification:</strong>{' '}
                Verified listings display state RERA registration IDs directly on property pages.
              </p>
              <p>
                <strong className="text-light-on-surface dark:text-dark-on-surface">Session Protection:</strong>{' '}
                Use the Slide to Sign Out control anytime to lock your local session.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Help Center Drawer */}
      {helpOpen && (
        <div className="fixed inset-0 z-50 bg-black/55 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4">
          <div className="anim-sheet w-full sm:max-w-md rounded-t-3xl sm:rounded-3xl bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest p-5 space-y-4 max-h-[85vh] overflow-y-auto">
            <div className="flex items-center justify-between">
              <h3 className="font-headline text-[17px] font-bold text-light-on-surface dark:text-dark-on-surface">
                Help Center
              </h3>
              <button
                type="button"
                onClick={() => setHelpOpen(false)}
                className="w-8 h-8 rounded-full hover:bg-light-surface-container dark:hover:bg-dark-surface-container flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <a
                href="tel:+919876543210"
                className="h-11 rounded-full bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary text-[13px] font-semibold flex items-center justify-center gap-1.5"
              >
                <Phone className="w-4 h-4" />
                Call Support
              </a>
              <a
                href="https://wa.me/919876543210"
                target="_blank"
                rel="noreferrer"
                className="h-11 rounded-full bg-emerald-600 text-white text-[13px] font-semibold flex items-center justify-center gap-1.5"
              >
                <MessageCircle className="w-4 h-4" />
                WhatsApp
              </a>
            </div>

            <div className="space-y-2.5">
              {HELP_FAQS.map((faq) => (
                <div
                  key={faq.q}
                  className="rounded-xl bg-light-surface-container-low dark:bg-dark-surface-container p-3.5"
                >
                  <p className="text-[13px] font-bold text-light-on-surface dark:text-dark-on-surface">
                    {faq.q}
                  </p>
                  <p className="mt-1 text-[12px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    {faq.a}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* About Apna Ghar Drawer */}
      {aboutOpen && (
        <div className="fixed inset-0 z-50 bg-black/55 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4">
          <div className="anim-sheet w-full sm:max-w-md rounded-t-3xl sm:rounded-3xl bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest p-5 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-headline text-[17px] font-bold text-light-on-surface dark:text-dark-on-surface">
                About Apna Ghar
              </h3>
              <button
                type="button"
                onClick={() => setAboutOpen(false)}
                className="w-8 h-8 rounded-full hover:bg-light-surface-container dark:hover:bg-dark-surface-container flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex gap-2 p-1 rounded-full bg-light-surface-container dark:bg-dark-surface-container">
              <button
                type="button"
                onClick={() => setAboutTab('desc')}
                className={`flex-1 h-9 rounded-full text-[12px] font-semibold cursor-pointer ${
                  aboutTab === 'desc'
                    ? 'bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary'
                    : 'text-light-on-surface-variant dark:text-dark-on-surface-variant'
                }`}
              >
                Description
              </button>
              <button
                type="button"
                onClick={() => setAboutTab('roadmap')}
                className={`flex-1 h-9 rounded-full text-[12px] font-semibold cursor-pointer ${
                  aboutTab === 'roadmap'
                    ? 'bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary'
                    : 'text-light-on-surface-variant dark:text-dark-on-surface-variant'
                }`}
              >
                Future Roadmap
              </button>
            </div>

            {aboutTab === 'desc' ? (
              <p className="text-[13px] leading-relaxed text-light-on-surface-variant dark:text-dark-on-surface-variant">
                Apna Ghar connects homebuyers, tenants, and verified RERA sellers across 15 Indian states with transparent pricing, direct WhatsApp scheduling, and zero-brokerage listings.
              </p>
            ) : (
              <ul className="space-y-2 text-[13px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                <li>• 3D Virtual Walkthroughs & Floor Plans</li>
                <li>• Instant Home Loan Pre-Approval Calculator</li>
                <li>• Automated Digital Rent Agreement E-Signing</li>
                <li>• Society & Neighborhood Commute Scores</li>
              </ul>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
