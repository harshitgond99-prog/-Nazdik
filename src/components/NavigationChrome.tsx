import { Compass, Heart, Home, PlusCircle, User } from 'lucide-react';
import { useApp } from '../context/AppContext';
import type { RouteName } from '../types';
import { BrandMark } from './BrandMark';

interface NavItem {
  route: RouteName;
  label: string;
  hiLabel: string;
  icon: typeof Home;
}

const NAV_ITEMS: NavItem[] = [
  { route: 'home', label: 'Home', hiLabel: 'होम', icon: Home },
  { route: 'explore', label: 'Explore', hiLabel: 'खोजें', icon: Compass },
  { route: 'agent', label: 'Listing', hiLabel: 'लिस्टिंग', icon: PlusCircle },
  { route: 'saved', label: 'Saved', hiLabel: 'सेव्ड', icon: Heart },
  { route: 'profile', label: 'Profile', hiLabel: 'प्रोफ़ाइल', icon: User },
];

export function DesktopTopBar() {
  const { route, navigate, language } = useApp();

  return (
    <header className="hidden lg:flex sticky top-0 z-40 items-center justify-between gap-8 px-8 h-[68px] bg-light-surface-container-lowest/95 dark:bg-dark-surface-container-lowest/95 backdrop-blur-md border-b border-light-outline-variant dark:border-dark-outline-variant">
      {/* Zone 1: Brand wordmark */}
      <button
        type="button"
        onClick={() => navigate('home')}
        className="flex items-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary rounded-lg"
      >
        <BrandMark className="w-7 h-7" inverted={false} />
        <span className="font-headline text-[19px] font-bold tracking-tight text-light-on-surface dark:text-dark-on-surface">
          Apna Ghar
        </span>
      </button>

      {/* Zone 2: Clean single-line text nav links */}
      <nav aria-label="Primary navigation" className="flex items-center gap-7">
        {NAV_ITEMS.filter((item) => item.route !== 'agent').map((item) => {
          const active = route === item.route || (item.route === 'home' && route === 'detail');
          return (
            <button
              key={item.route}
              type="button"
              onClick={() => navigate(item.route)}
              className={`relative py-2 text-[14px] whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary rounded ${
                active
                  ? 'font-semibold text-light-on-surface dark:text-dark-on-surface'
                  : 'font-medium text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface'
              }`}
            >
              {language === 'hi' ? item.hiLabel : item.label}
              {active && (
                <span className="absolute inset-x-0 -bottom-[2px] h-[2px] bg-light-primary dark:bg-dark-primary rounded-full" />
              )}
            </button>
          );
        })}
      </nav>

      {/* Zone 3: Single primary action */}
      <button
        type="button"
        onClick={() => navigate('agent', { agentTab: 'post' })}
        className="px-4 py-2.5 rounded-full bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-[13px] font-semibold hover:bg-light-primary-container dark:hover:bg-white/90 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
      >
        {language === 'hi' ? 'प्रॉपर्टी जोड़ें' : 'Post Listing'}
      </button>
    </header>
  );
}

export function BottomPillNav() {
  const { route, navigate, language } = useApp();

  return (
    <nav
      aria-label="Primary mobile navigation"
      className="lg:hidden fixed bottom-4 left-1/2 -translate-x-1/2 w-[358px] max-w-[calc(100%-32px)] h-[62px] rounded-full bg-light-primary dark:bg-dark-surface-container-high px-2 flex items-center justify-between gap-1 shadow-xl border border-white/10 z-30 select-none"
    >
      {NAV_ITEMS.map((item) => {
        const Icon = item.icon;
        const active = route === item.route;
        const label = language === 'hi' ? item.hiLabel : item.label;

        if (active) {
          return (
            <button
              key={item.route}
              type="button"
              aria-current="page"
              onClick={() =>
                navigate(item.route, item.route === 'agent' ? { agentTab: 'post' } : undefined)
              }
              className="h-11 px-3.5 rounded-full bg-white text-light-primary flex items-center justify-center gap-1.5 shadow-sm shrink-0 cursor-pointer transition-all"
            >
              <Icon className="w-[19px] h-[19px]" strokeWidth={2.3} aria-hidden="true" />
              <span className="font-label text-[12px] font-bold leading-none tracking-tight whitespace-nowrap">
                {label}
              </span>
            </button>
          );
        }

        return (
          <button
            key={item.route}
            type="button"
            onClick={() =>
              navigate(item.route, item.route === 'agent' ? { agentTab: 'post' } : undefined)
            }
            className="flex-1 h-11 min-w-[44px] rounded-full flex flex-col items-center justify-center gap-0.5 text-white/80 hover:text-white transition-colors cursor-pointer"
          >
            <Icon className="w-[19px] h-[19px]" strokeWidth={1.85} aria-hidden="true" />
            <span className="font-label text-[10px] font-medium leading-none tracking-tight whitespace-nowrap">
              {label}
            </span>
          </button>
        );
      })}
    </nav>
  );
}
