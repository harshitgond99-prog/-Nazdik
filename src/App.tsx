import { X } from 'lucide-react';
import { BottomPillNav, DesktopTopBar } from './components/NavigationChrome';
import { AppProvider, useApp } from './context/AppContext';
import { AgentDashboardScreen } from './screens/AgentDashboardScreen';
import { CreateProfileScreen } from './screens/CreateProfileScreen';
import { HomeDiscoveryScreen } from './screens/HomeDiscoveryScreen';
import { LoginScreen } from './screens/LoginScreen';
import { MapSearchScreen } from './screens/MapSearchScreen';
import { ProfileSettingsScreen } from './screens/ProfileSettingsScreen';
import { PropertyDetailScreen } from './screens/PropertyDetailScreen';
import { SavedPropertiesScreen } from './screens/SavedPropertiesScreen';
import { SplashScreen } from './screens/SplashScreen';

function AppShell() {
  const { route, toast, dismissToast, navigate } = useApp();

  const showDesktopBar =
    route !== 'splash' && route !== 'login' && route !== 'create-profile';
  const showBottomNav =
    route === 'home' ||
    route === 'explore' ||
    route === 'agent' ||
    route === 'saved' ||
    route === 'profile';

  const renderScreen = () => {
    switch (route) {
      case 'splash':
        return <SplashScreen />;
      case 'login':
        return <LoginScreen />;
      case 'create-profile':
        return <CreateProfileScreen />;
      case 'home':
        return <HomeDiscoveryScreen />;
      case 'explore':
        return <MapSearchScreen />;
      case 'detail':
        return <PropertyDetailScreen />;
      case 'saved':
        return <SavedPropertiesScreen />;
      case 'agent':
        return <AgentDashboardScreen />;
      case 'profile':
        return <ProfileSettingsScreen />;
      default:
        return <HomeDiscoveryScreen />;
    }
  };

  return (
    <div className="min-h-screen bg-light-background dark:bg-dark-background text-light-on-surface dark:text-dark-on-surface">
      {showDesktopBar && <DesktopTopBar />}
      {renderScreen()}
      {showBottomNav && <BottomPillNav />}

      {/* Global Toast Notification */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className={`fixed left-1/2 -translate-x-1/2 z-50 px-4 py-3 rounded-full bg-light-primary dark:bg-dark-surface-container-highest text-white shadow-xl border border-white/10 flex items-center gap-3 max-w-[calc(100%-32px)] anim-sheet ${
            showBottomNav ? 'bottom-[88px] lg:bottom-6' : 'bottom-6'
          }`}
        >
          <span className="text-[13px] font-medium whitespace-nowrap truncate">
            {toast.message}
          </span>
          {toast.actionLabel && toast.actionRoute && (
            <button
              type="button"
              onClick={() => {
                navigate(toast.actionRoute!);
                dismissToast();
              }}
              className="text-[12px] font-bold text-amber-400 hover:text-amber-300 whitespace-nowrap shrink-0 cursor-pointer"
            >
              {toast.actionLabel}
            </button>
          )}
          <button
            type="button"
            onClick={dismissToast}
            aria-label="Dismiss notification"
            className="text-white/70 hover:text-white shrink-0 cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppShell />
    </AppProvider>
  );
}
