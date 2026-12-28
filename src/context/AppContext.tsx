import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import {
  DEFAULT_LEADS,
  DEFAULT_NOTIFICATIONS,
  DEFAULT_PROFILE,
  DEFAULT_TOURS,
  INITIAL_PROPERTIES,
} from '../data/properties';
import type {
  AppNotification,
  Language,
  Lead,
  Property,
  RouteName,
  Tour,
  UserProfile,
} from '../types';

const STORAGE_KEYS = {
  properties: 'apna_ghar_properties_v2',
  saved: 'apna_ghar_saved_ids_v2',
  profile: 'apna_ghar_profile_v2',
  dark: 'apna_ghar_dark_mode',
  lang: 'apna_ghar_lang',
  plan: 'apna_ghar_active_plan',
  location: 'apna_ghar_current_location',
  leads: 'apna_ghar_leads_v2',
  tours: 'apna_ghar_tours_v2',
  myListingIds: 'apna_ghar_my_listing_ids_v2',
};

interface ToastState {
  message: string;
  actionLabel?: string;
  actionRoute?: RouteName;
}

interface AppContextValue {
  route: RouteName;
  previousRoute: RouteName;
  navigate: (next: RouteName, options?: { propertyId?: string; agentTab?: 'listings' | 'leads' | 'tours' | 'post' }) => void;
  selectedPropertyId: string;
  selectedProperty: Property;
  agentTab: 'listings' | 'leads' | 'tours' | 'post';
  setAgentTab: (tab: 'listings' | 'leads' | 'tours' | 'post') => void;
  properties: Property[];
  addProperty: (prop: Property) => void;
  updateProperty: (id: string, updates: Partial<Property>) => void;
  deleteProperty: (id: string) => void;
  myListingIds: string[];
  savedIds: string[];
  toggleSave: (id: string) => void;
  profile: UserProfile;
  updateProfile: (updates: Partial<UserProfile>) => void;
  currentLocation: string;
  setCurrentLocation: (loc: string) => void;
  darkMode: boolean;
  toggleDarkMode: () => void;
  language: Language;
  setLanguage: (lang: Language) => void;
  activePlanId: string;
  setActivePlanId: (planId: string) => void;
  leads: Lead[];
  tours: Tour[];
  confirmTour: (tourId: string) => void;
  addTour: (tour: Omit<Tour, 'id' | 'confirmed'>) => void;
  notifications: AppNotification[];
  markAllNotificationsRead: () => void;
  toast: ToastState | null;
  showToast: (message: string, actionLabel?: string, actionRoute?: RouteName) => void;
  dismissToast: () => void;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  selectedStateFilter: string;
  setSelectedStateFilter: (s: string) => void;
  resetSession: () => void;
}

const AppContext = createContext<AppContextValue | null>(null);

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [route, setRoute] = useState<RouteName>('splash');
  const [previousRoute, setPreviousRoute] = useState<RouteName>('home');
  const [selectedPropertyId, setSelectedPropertyId] = useState<string>('p1');
  const [agentTab, setAgentTab] = useState<'listings' | 'leads' | 'tours' | 'post'>('post');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedStateFilter, setSelectedStateFilter] = useState<string>('All States');

  const [properties, setProperties] = useState<Property[]>(() => {
    const stored = readStorage<Property[]>(STORAGE_KEYS.properties, []);
    return stored.length >= 20 ? stored : INITIAL_PROPERTIES;
  });

  const [myListingIds, setMyListingIds] = useState<string[]>(() =>
    readStorage<string[]>(STORAGE_KEYS.myListingIds, ['p1', 'veranda-loft'])
  );

  const [savedIds, setSavedIds] = useState<string[]>(() =>
    readStorage<string[]>(STORAGE_KEYS.saved, ['p1', 'p2', 'veranda-loft'])
  );

  const [profile, setProfile] = useState<UserProfile>(() =>
    readStorage<UserProfile>(STORAGE_KEYS.profile, DEFAULT_PROFILE)
  );

  const [currentLocation, setCurrentLocationState] = useState<string>(() => {
    try {
      return localStorage.getItem(STORAGE_KEYS.location) || 'All Cities, India';
    } catch {
      return 'All Cities, India';
    }
  });

  const [darkMode, setDarkMode] = useState<boolean>(() =>
    readStorage<boolean>(STORAGE_KEYS.dark, false)
  );

  const [language, setLanguageState] = useState<Language>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.lang);
      return saved === 'hi' ? 'hi' : 'en';
    } catch {
      return 'en';
    }
  });

  const [activePlanId, setActivePlanIdState] = useState<string>(() => {
    try {
      return localStorage.getItem(STORAGE_KEYS.plan) || 'pro';
    } catch {
      return 'pro';
    }
  });

  const [leads] = useState<Lead[]>(() =>
    readStorage<Lead[]>(STORAGE_KEYS.leads, DEFAULT_LEADS)
  );

  const [tours, setTours] = useState<Tour[]>(() =>
    readStorage<Tour[]>(STORAGE_KEYS.tours, DEFAULT_TOURS)
  );

  const [notifications, setNotifications] = useState<AppNotification[]>(DEFAULT_NOTIFICATIONS);
  const [toast, setToast] = useState<ToastState | null>(null);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
    try {
      localStorage.setItem(STORAGE_KEYS.dark, JSON.stringify(darkMode));
    } catch {
      // ignore storage errors
    }
  }, [darkMode]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.properties, JSON.stringify(properties));
    } catch {
      // ignore storage errors
    }
  }, [properties]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.myListingIds, JSON.stringify(myListingIds));
    } catch {
      // ignore storage errors
    }
  }, [myListingIds]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.saved, JSON.stringify(savedIds));
    } catch {
      // ignore storage errors
    }
  }, [savedIds]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.profile, JSON.stringify(profile));
    } catch {
      // ignore storage errors
    }
  }, [profile]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.tours, JSON.stringify(tours));
    } catch {
      // ignore storage errors
    }
  }, [tours]);

  const showToast = useCallback(
    (message: string, actionLabel?: string, actionRoute?: RouteName) => {
      setToast({ message, actionLabel, actionRoute });
    },
    []
  );

  const dismissToast = useCallback(() => setToast(null), []);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 2800);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const navigate = useCallback(
    (
      next: RouteName,
      options?: { propertyId?: string; agentTab?: 'listings' | 'leads' | 'tours' | 'post' }
    ) => {
      setPreviousRoute(route);
      if (options?.propertyId) {
        setSelectedPropertyId(options.propertyId);
      }
      if (options?.agentTab) {
        setAgentTab(options.agentTab);
      }
      setRoute(next);
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    },
    [route]
  );

  const toggleSave = useCallback(
    (id: string) => {
      setSavedIds((prev) => {
        const exists = prev.includes(id);
        const next = exists ? prev.filter((item) => item !== id) : [id, ...prev];
        showToast(
          exists ? 'Removed from Saved' : 'Saved to Favorites',
          exists ? undefined : 'View Saved',
          exists ? undefined : 'saved'
        );
        return next;
      });
    },
    [showToast]
  );

  const addProperty = useCallback((prop: Property) => {
    setProperties((prev) => [prop, ...prev]);
    setMyListingIds((prev) => [prop.id, ...prev]);
  }, []);

  const updateProperty = useCallback((id: string, updates: Partial<Property>) => {
    setProperties((prev) =>
      prev.map((item) => (item.id === id ? { ...item, ...updates } : item))
    );
  }, []);

  const deleteProperty = useCallback((id: string) => {
    setProperties((prev) => prev.filter((item) => item.id !== id));
    setMyListingIds((prev) => prev.filter((item) => item !== id));
    setSavedIds((prev) => prev.filter((item) => item !== id));
  }, []);

  const updateProfile = useCallback((updates: Partial<UserProfile>) => {
    setProfile((prev) => ({ ...prev, ...updates }));
  }, []);

  const setCurrentLocation = useCallback((loc: string) => {
    setCurrentLocationState(loc);
    try {
      localStorage.setItem(STORAGE_KEYS.location, loc);
    } catch {
      // ignore
    }
  }, []);

  const toggleDarkMode = useCallback(() => setDarkMode((prev) => !prev), []);

  const setLanguage = useCallback((lang: Language) => {
    setLanguageState(lang);
    try {
      localStorage.setItem(STORAGE_KEYS.lang, lang);
    } catch {
      // ignore
    }
  }, []);

  const setActivePlanId = useCallback((planId: string) => {
    setActivePlanIdState(planId);
    try {
      localStorage.setItem(STORAGE_KEYS.plan, planId);
    } catch {
      // ignore
    }
  }, []);

  const confirmTour = useCallback(
    (tourId: string) => {
      setTours((prev) =>
        prev.map((tour) => (tour.id === tourId ? { ...tour, confirmed: true } : tour))
      );
      showToast('Tour confirmed');
    },
    [showToast]
  );

  const addTour = useCallback((tour: Omit<Tour, 'id' | 'confirmed'>) => {
    setTours((prev) => [
      { ...tour, id: `tour-${Date.now()}`, confirmed: false },
      ...prev,
    ]);
  }, []);

  const markAllNotificationsRead = useCallback(() => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  }, []);

  const resetSession = useCallback(() => {
    setRoute('login');
    showToast('Signed out of Apna Ghar');
  }, [showToast]);

  const selectedProperty =
    properties.find((p) => p.id === selectedPropertyId) || properties[0] || INITIAL_PROPERTIES[0];

  return (
    <AppContext.Provider
      value={{
        route,
        previousRoute,
        navigate,
        selectedPropertyId,
        selectedProperty,
        agentTab,
        setAgentTab,
        properties,
        addProperty,
        updateProperty,
        deleteProperty,
        myListingIds,
        savedIds,
        toggleSave,
        profile,
        updateProfile,
        currentLocation,
        setCurrentLocation,
        darkMode,
        toggleDarkMode,
        language,
        setLanguage,
        activePlanId,
        setActivePlanId,
        leads,
        tours,
        confirmTour,
        addTour,
        notifications,
        markAllNotificationsRead,
        toast,
        showToast,
        dismissToast,
        searchQuery,
        setSearchQuery,
        selectedStateFilter,
        setSelectedStateFilter,
        resetSession,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
