import { FormEvent, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Home,
  LocateFixed,
  Mail,
  MapPin,
  Phone,
  User,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { IMAGES } from '../data/properties';
import { BrandMark } from '../components/BrandMark';
import { SafeImage } from '../components/SafeImage';

export function CreateProfileScreen() {
  const { profile, updateProfile, setCurrentLocation, navigate, showToast } = useApp();
  const [name, setName] = useState(profile.name);
  const [mobile, setMobile] = useState(profile.mobile.replace(/^\+91\s*/, ''));
  const [email, setEmail] = useState(profile.email);
  const [location, setLocation] = useState('Bandra West, Mumbai · 400050');
  const [address, setAddress] = useState(profile.address);
  const [detecting, setDetecting] = useState(false);
  const [detected, setDetected] = useState(true);
  const [error, setError] = useState('');

  const handleDetectLocation = () => {
    setDetecting(true);
    if ('geolocation' in navigator) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          setLocation(
            `Current GPS (${pos.coords.latitude.toFixed(4)}, ${pos.coords.longitude.toFixed(4)})`
          );
          setDetecting(false);
          setDetected(true);
        },
        () => {
          setLocation('Bandra West, Mumbai · 400050');
          setDetecting(false);
          setDetected(true);
        },
        { timeout: 3000 }
      );
    } else {
      setLocation('Bandra West, Mumbai · 400050');
      setDetecting(false);
      setDetected(true);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !mobile.trim() || !email.trim() || !location.trim() || !address.trim()) {
      setError('Please fill in all profile fields to continue.');
      return;
    }
    setError('');
    updateProfile({
      name: name.trim(),
      mobile: `+91 ${mobile.trim()}`,
      email: email.trim(),
      location: location.trim(),
      city: location.split('·')[0].trim(),
      address: address.trim(),
    });
    setCurrentLocation(location.split('·')[0].trim());
    showToast('Profile saved');
    navigate('home');
  };

  return (
    <div className="min-h-screen w-full bg-light-surface dark:bg-dark-background flex items-stretch justify-center lg:py-10 lg:px-6">
      <div className="w-full max-w-[440px] lg:max-w-[960px] lg:grid lg:grid-cols-12 lg:rounded-[28px] lg:overflow-hidden lg:border lg:border-light-outline-variant lg:dark:border-dark-outline-variant lg:shadow-xl bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest flex flex-col">
        {/* Hero Header */}
        <header className="relative w-full h-44 lg:h-auto lg:col-span-5 overflow-hidden shrink-0 bg-light-primary">
          <SafeImage
            src={IMAGES.terracottaVilla}
            alt="Apna Ghar Courtyard Residence"
            className="w-full h-full object-cover object-center"
          />
          <div
            className="absolute inset-0 bg-gradient-to-b from-black/45 via-black/25 to-black/80"
            aria-hidden="true"
          />

          <div className="absolute top-5 inset-x-5 flex items-center justify-between gap-2">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white shadow-sm">
              <BrandMark className="w-5 h-5" inverted={false} />
              <span className="font-label text-[12px] font-semibold text-light-primary">
                Apna Ghar
              </span>
            </div>
          </div>

          <div className="absolute bottom-9 lg:bottom-10 inset-x-5 lg:inset-x-7 flex flex-col gap-1">
            <h1 className="font-headline text-[24px] lg:text-[30px] font-bold text-white text-balance leading-tight">
              Create Your Profile
            </h1>
            <p className="font-body text-[12px] lg:text-[14px] text-white/90">
              Add your contact details, address &amp; current location
            </p>
          </div>
        </header>

        {/* Form Sheet */}
        <main className="relative -mt-6 lg:mt-0 lg:col-span-7 flex-1 bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest rounded-t-[28px] lg:rounded-none px-5 lg:px-9 pt-6 lg:pt-8 pb-8 flex flex-col justify-between shadow-xl lg:shadow-none">
          <form onSubmit={handleSubmit} className="flex flex-col gap-4" noValidate>
            {/* Full Name */}
            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="full-name"
                className="font-label text-[12px] font-semibold text-light-on-surface dark:text-dark-on-surface"
              >
                Full Name
              </label>
              <div className="relative flex items-center">
                <User className="w-4 h-4 text-light-primary dark:text-dark-primary absolute left-3.5 pointer-events-none" />
                <input
                  id="full-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your full name"
                  className="w-full pl-10 pr-4 py-3 rounded-[20px] bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant font-body text-[14px] focus:bg-light-surface-container-lowest dark:focus:bg-dark-surface-container-low focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none"
                />
              </div>
            </div>

            {/* Mobile Number */}
            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="mobile-number"
                className="font-label text-[12px] font-semibold text-light-on-surface dark:text-dark-on-surface"
              >
                Mobile Number
              </label>
              <div className="flex items-center gap-2">
                <span className="px-3.5 py-3 rounded-[20px] bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant font-mono text-[14px] font-semibold tabular-nums shrink-0">
                  +91
                </span>
                <div className="relative flex-1 flex items-center">
                  <input
                    id="mobile-number"
                    type="tel"
                    inputMode="numeric"
                    maxLength={11}
                    required
                    value={mobile}
                    onChange={(e) => setMobile(e.target.value)}
                    placeholder="10-digit mobile number"
                    className="w-full pl-4 pr-10 py-3 rounded-[20px] bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant font-mono text-[14px] font-semibold tabular-nums focus:bg-light-surface-container-lowest dark:focus:bg-dark-surface-container-low focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none"
                  />
                  <Phone className="w-4 h-4 text-light-primary dark:text-dark-primary absolute right-3.5 pointer-events-none" />
                </div>
              </div>
            </div>

            {/* Email */}
            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="email-id"
                className="font-label text-[12px] font-semibold text-light-on-surface dark:text-dark-on-surface"
              >
                Email ID
              </label>
              <div className="relative flex items-center">
                <Mail className="w-4 h-4 text-light-primary dark:text-dark-primary absolute left-3.5 pointer-events-none" />
                <input
                  id="email-id"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full pl-10 pr-4 py-3 rounded-[20px] bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant font-body text-[14px] focus:bg-light-surface-container-lowest dark:focus:bg-dark-surface-container-low focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none"
                />
              </div>
            </div>

            {/* Address & Location Card */}
            <section className="rounded-[20px] bg-light-surface-container-low/80 dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant p-3.5 flex flex-col gap-3">
              <div className="flex flex-col gap-2">
                <div className="flex items-center justify-between gap-2">
                  <label
                    htmlFor="user-location"
                    className="font-label text-[12px] font-semibold text-light-on-surface dark:text-dark-on-surface"
                  >
                    Current Location
                  </label>
                  <button
                    type="button"
                    onClick={handleDetectLocation}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-[12px] font-medium cursor-pointer"
                  >
                    {detecting ? (
                      <LocateFixed className="w-3.5 h-3.5 animate-spin" />
                    ) : (
                      <CheckCircle2 className="w-3.5 h-3.5" />
                    )}
                    <span>
                      {detecting
                        ? 'Detecting...'
                        : detected
                        ? 'Location Detected'
                        : 'Detect Location'}
                    </span>
                  </button>
                </div>
                <div className="relative flex items-center">
                  <MapPin className="w-4 h-4 text-light-primary dark:text-dark-primary absolute left-3.5 pointer-events-none" />
                  <input
                    id="user-location"
                    type="text"
                    required
                    value={location}
                    onChange={(e) => {
                      setLocation(e.target.value);
                      setDetected(false);
                    }}
                    placeholder="City, Locality or PIN code"
                    className="w-full pl-10 pr-4 py-2.5 rounded-[16px] bg-white dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant font-body text-[14px] focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none"
                  />
                </div>
              </div>

              <div className="border-t border-light-outline-variant dark:border-dark-outline-variant" />

              <div className="flex flex-col gap-1.5">
                <div className="flex items-center justify-between gap-2">
                  <label
                    htmlFor="street-address"
                    className="font-label text-[12px] font-semibold text-light-on-surface dark:text-dark-on-surface"
                  >
                    Full Address
                  </label>
                  <span className="font-label text-[11px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                    Manual Entry
                  </span>
                </div>
                <div className="relative flex items-start">
                  <Home className="w-4 h-4 text-light-primary dark:text-dark-primary absolute left-3.5 top-3 pointer-events-none" />
                  <textarea
                    id="street-address"
                    rows={2}
                    required
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="House / Flat No., Building, Street, Landmark"
                    className="w-full pl-10 pr-4 py-2.5 rounded-[16px] bg-white dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant font-body text-[14px] focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none resize-none"
                  />
                </div>
              </div>
            </section>

            {error && (
              <p className="font-body text-[12px] text-light-error px-1" role="alert">
                {error}
              </p>
            )}

            <button
              type="submit"
              className="w-full py-3.5 px-6 rounded-full bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary hover:bg-light-primary-container dark:hover:bg-white/90 font-label text-[14px] font-semibold flex items-center justify-center gap-2 shadow-md mt-1 transition-colors cursor-pointer"
            >
              <span>Save Profile &amp; Explore</span>
              <ArrowRight className="w-[18px] h-[18px]" />
            </button>
          </form>
        </main>
      </div>
    </div>
  );
}
