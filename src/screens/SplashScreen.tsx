import { useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { BrandMark } from '../components/BrandMark';

export function SplashScreen() {
  const { navigate } = useApp();

  useEffect(() => {
    const timer = window.setTimeout(() => {
      navigate('login');
    }, 3900);
    return () => window.clearTimeout(timer);
  }, [navigate]);

  return (
    <button
      type="button"
      onClick={() => navigate('login')}
      aria-label="Continue to Apna Ghar sign in"
      className="relative w-full min-h-screen overflow-hidden flex flex-col items-center justify-center px-6 bg-light-primary text-white cursor-pointer focus-visible:outline-none"
    >
      {/* Ambient Corner Glows */}
      <div
        className="pointer-events-none absolute -top-24 -right-20 w-80 h-80 rounded-full blur-3xl anim-aurora-a"
        style={{
          background:
            'radial-gradient(circle, rgba(59, 91, 219, 0.28) 0%, rgba(39, 42, 46, 0.14) 55%, transparent 75%)',
        }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-28 -left-24 w-96 h-96 rounded-full blur-3xl anim-aurora-b"
        style={{
          background:
            'radial-gradient(circle, rgba(59, 91, 219, 0.22) 0%, rgba(39, 42, 46, 0.12) 55%, transparent 75%)',
        }}
        aria-hidden="true"
      />

      {/* Center Kinetic Logo Stage */}
      <main className="relative z-10 w-full flex flex-col items-center justify-center text-center">
        <div className="flex items-center justify-center gap-4">
          <div className="anim-monogram shrink-0 flex items-center justify-center">
            <BrandMark className="w-16 h-16" inverted />
          </div>

          <div className="anim-brand flex flex-col items-start text-left">
            <span className="font-headline text-[34px] sm:text-[40px] font-extrabold tracking-tight text-white leading-none">
              Apna Ghar
            </span>
            <span className="font-label text-[11px] font-semibold tracking-[0.22em] text-white/80 mt-2">
              REAL ESTATE
            </span>
          </div>
        </div>
      </main>

      {/* Minimal Bottom Progress Bar */}
      <div className="absolute bottom-14 inset-x-0 flex flex-col items-center gap-3 pointer-events-none z-10">
        <div className="w-32 h-1 rounded-full bg-white/25 overflow-hidden">
          <div className="anim-progress w-full h-full rounded-full bg-white" />
        </div>
        <span className="font-label text-[12px] text-white/55">Tap anywhere to continue</span>
      </div>
    </button>
  );
}
