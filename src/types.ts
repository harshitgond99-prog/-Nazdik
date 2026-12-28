export type RouteName =
  | 'splash'
  | 'login'
  | 'create-profile'
  | 'home'
  | 'explore'
  | 'detail'
  | 'saved'
  | 'agent'
  | 'profile';

export type PropertyMode = 'buy' | 'rent' | 'new' | 'commercial';

export type PropertyCategory =
  | 'Villa'
  | 'Apartment'
  | 'House'
  | 'Bungalow'
  | 'Farmhouse'
  | 'Penthouse'
  | 'Land'
  | 'Commercial';

export interface Property {
  id: string;
  title: string;
  state: string;
  city: string;
  area: string;
  loc: string;
  price: string;
  mode: PropertyMode;
  category: string;
  beds: string;
  baths?: string;
  sqft: string;
  parking?: string;
  age?: string;
  rating?: number;
  img: string;
  gallery?: string[];
  status: 'Approved' | 'Pending' | 'Draft' | 'Paused';
  rera: boolean;
  reraId?: string;
  owner: string;
  views?: number;
  desc?: string;
  badge?: string;
  distanceKm?: number;
  driveMin?: number;
  lat?: number;
  lng?: number;
  pinPos?: { top: string; left?: string; right?: string; bottom?: string };
}

export interface UserProfile {
  name: string;
  mobile: string;
  email: string;
  address: string;
  location: string;
  city: string;
  avatar: string;
  role: string;
}

export interface Lead {
  id: string;
  buyerName: string;
  budget: string;
  propertyTitle: string;
  note: string;
  phone: string;
  timeAgo: string;
}

export interface Tour {
  id: string;
  slotLabel: string;
  visitorNames: string;
  propertyTitle: string;
  date: string;
  phone: string;
  confirmed: boolean;
}

export interface MembershipPlan {
  id: string;
  name: string;
  badge: string;
  validity: string;
  price: string;
  gradient: string;
  description: string;
  features: string[];
}

export interface BannerSlide {
  id: string;
  title: string;
  subtitle: string;
  cta: string;
  img: string;
  targetRoute: RouteName;
}

export interface AppNotification {
  id: string;
  title: string;
  body: string;
  time: string;
  read: boolean;
  targetRoute: RouteName;
  propertyId?: string;
}

export type Language = 'en' | 'hi';
