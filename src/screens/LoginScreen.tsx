import { useRef, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  AlertCircle,
  Eye,
  EyeOff,
  Lock,
  Mail,
  Smartphone,
  X,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { IMAGES } from '../data/properties';
import { BrandMark } from '../components/BrandMark';
import { SafeImage } from '../components/SafeImage';

export function LoginScreen() {
  const { navigate, showToast } = useApp();
  const [isSignUp, setIsSignUp] = useState(true);
  const [openDrawer, setOpenDrawer] = useState<'none' | 'mobile' | 'email'>('none');
  const [phone, setPhone] = useState('98765 43210');
  const [otp, setOtp] = useState(['4', '8', '2', '9']);
  const [otpHint, setOtpHint] = useState('OTP sent to +91 98765 43210');
  const [email, setEmail] = useState('rohan.sharma@apnaghar.in');
  const [password, setPassword] = useState('••••••••••');
  const [showPw, setShowPw] = useState(false);
  const [forgotSent, setForgotSent] = useState(false);
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [termsError, setTermsError] = useState(false);
  const [termsModalOpen, setTermsModalOpen] = useState(false);

  const otpRefs = useRef<Array<HTMLInputElement | null>>([]);
  const termsRef = useRef<HTMLInputElement | null>(null);

  const proceed = () => {
    if (!termsAccepted) {
      setTermsError(true);
      termsRef.current?.focus();
      return;
    }
    setTermsError(false);
    navigate('create-profile');
  };

  const handleOtpChange = (index: number, raw: string) => {
    const digit = raw.replace(/\D/g, '').slice(0, 1);
    setOtp((prev) => {
      const next = [...prev];
      next[index] = digit;
      return next;
    });
    if (digit && index < 3) {
      otpRefs.current[index + 1]?.focus();
    }
  };

  const handleOtpKeyDown = (index: number, key: string) => {
    if (key === 'Backspace' && !otp[index] && index > 0) {
      otpRefs.current[index - 1]?.focus();
    }
  };

  return (
    <div className="min-h-screen w-full bg-light-surface dark:bg-dark-background flex items-stretch justify-center lg:py-10 lg:px-6">
      <div className="w-full max-w-[440px] lg:max-w-[980px] lg:grid lg:grid-cols-12 lg:rounded-[28px] lg:overflow-hidden lg:border lg:border-light-outline-variant lg:dark:border-dark-outline-variant lg:shadow-xl bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest flex flex-col">
        {/* Architectural Hero Header / Left Panel on Desktop */}
        <header className="relative w-full h-[264px] lg:h-auto lg:min-h-[680px] lg:col-span-6 overflow-hidden shrink-0 bg-light-primary">
          <SafeImage
            src={IMAGES.villaHero}
            alt="Apna Ghar Architectural Residence"
            className="w-full h-full object-cover object-center"
          />
          <div
            className="absolute inset-0 bg-gradient-to-b from-black/45 via-black/15 to-black/75"
            aria-hidden="true"
          />

          <div className="absolute top-0 inset-x-0 px-5 pt-5 flex items-center justify-between">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/95 backdrop-blur-sm shadow-sm">
              <BrandMark className="w-5 h-5" inverted={false} />
              <span className="font-headline text-[13px] font-bold text-light-primary tracking-tight">
                Apna Ghar
              </span>
            </div>
            <button
              type="button"
              onClick={() => navigate('home')}
              className="px-4 py-1.5 rounded-full bg-black/55 backdrop-blur-sm border border-white/25 text-white font-label text-[12px] font-semibold hover:bg-black/75 transition-colors cursor-pointer"
            >
              Skip
            </button>
          </div>

          <div className="absolute bottom-11 lg:bottom-10 inset-x-5 lg:inset-x-8 flex flex-col gap-2">
            <h2 className="font-headline text-[22px] lg:text-[32px] font-bold text-white leading-tight tracking-tight text-balance">
              Find Your Perfect Home
            </h2>
            <p className="hidden lg:block font-body text-[15px] text-white/85 max-w-sm leading-relaxed">
              Verified independent villas, sunlit apartments, and zero-brokerage rentals across 15 Indian states.
            </p>
          </div>
        </header>

        {/* Overlapping Architectural White Sheet / Right Panel */}
        <main className="anim-sheet relative -mt-7 lg:mt-0 lg:col-span-6 flex-1 bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest rounded-t-[28px] lg:rounded-none px-5 lg:px-9 pt-6 lg:pt-8 pb-7 lg:pb-8 flex flex-col justify-between shadow-xl lg:shadow-none">
          <div>
            <div className="flex flex-col gap-4 mb-5">
              <div>
                <h1 className="font-headline text-[22px] lg:text-[26px] font-bold text-light-on-surface dark:text-dark-on-surface tracking-tight leading-tight">
                  Welcome to Apna Ghar
                </h1>
                <p className="font-body text-[13px] text-light-on-surface-variant dark:text-dark-on-surface-variant mt-1">
                  Sign in or create an account to save &amp; tour homes
                </p>
              </div>

              {/* Segmented Auth Switcher */}
              <div className="grid grid-cols-2 p-1 rounded-full bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant/60 dark:border-dark-outline-variant">
                <button
                  type="button"
                  onClick={() => setIsSignUp(true)}
                  className={`py-2.5 rounded-full font-label text-[13px] font-semibold transition-all cursor-pointer ${
                    isSignUp
                      ? 'bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary shadow-sm'
                      : 'text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface'
                  }`}
                >
                  Create Account
                </button>
                <button
                  type="button"
                  onClick={() => setIsSignUp(false)}
                  className={`py-2.5 rounded-full font-label text-[13px] font-semibold transition-all cursor-pointer ${
                    !isSignUp
                      ? 'bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary shadow-sm'
                      : 'text-light-on-surface-variant dark:text-dark-on-surface-variant hover:text-light-on-surface dark:hover:text-dark-on-surface'
                  }`}
                >
                  Sign In
                </button>
              </div>
            </div>

            {/* Auth Option Stack */}
            <div className="flex flex-col gap-2.5">
              {/* 1. Continue with Google */}
              <button
                type="button"
                onClick={proceed}
                className="w-full py-3.5 px-4 rounded-2xl bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container-high text-light-on-surface dark:text-dark-on-surface font-label text-[14px] font-semibold flex items-center justify-between shadow-sm transition-colors cursor-pointer"
              >
                <span className="flex items-center gap-3">
                  <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                    <path
                      fill="#4285F4"
                      d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                    />
                    <path
                      fill="#34A853"
                      d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                    />
                    <path
                      fill="#FBBC05"
                      d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                    />
                    <path
                      fill="#EA4335"
                      d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                    />
                  </svg>
                  <span>Continue with Google</span>
                </span>
                <ChevronRight className="w-[18px] h-[18px] text-light-on-surface-variant dark:text-dark-on-surface-variant" />
              </button>

              {/* 2. Mobile Number */}
              <button
                type="button"
                aria-expanded={openDrawer === 'mobile'}
                onClick={() =>
                  setOpenDrawer((prev) => (prev === 'mobile' ? 'none' : 'mobile'))
                }
                className="w-full py-3.5 px-4 rounded-2xl bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container-high text-light-on-surface dark:text-dark-on-surface font-label text-[14px] font-semibold flex items-center justify-between shadow-sm transition-colors cursor-pointer"
              >
                <span className="flex items-center gap-3">
                  <span className="w-7 h-7 rounded-lg bg-light-surface-container-low dark:bg-dark-surface-container-high flex items-center justify-center">
                    <Smartphone className="w-4 h-4" />
                  </span>
                  <span>Continue with Mobile Number</span>
                </span>
                <ChevronDown
                  className={`w-[18px] h-[18px] text-light-on-surface-variant dark:text-dark-on-surface-variant transition-transform ${
                    openDrawer === 'mobile' ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {openDrawer === 'mobile' && (
                <div className="flex flex-col gap-3 p-4 rounded-2xl bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant">
                  <div className="flex flex-col gap-1">
                    <label
                      htmlFor="phone-input"
                      className="font-label text-[12px] font-semibold text-light-on-surface dark:text-dark-on-surface"
                    >
                      Mobile Number
                    </label>
                    <div className="flex items-center gap-2">
                      <span className="px-3.5 py-2.5 rounded-full bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant font-mono text-[14px] font-semibold tabular-nums shrink-0">
                        +91
                      </span>
                      <input
                        id="phone-input"
                        type="tel"
                        inputMode="numeric"
                        maxLength={11}
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="Enter 10-digit number"
                        className="w-full px-4 py-2.5 rounded-full bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant font-mono text-[14px] text-light-on-surface dark:text-dark-on-surface tabular-nums focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none"
                      />
                    </div>
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <div className="flex items-center justify-between">
                      <span className="font-label text-[12px] font-semibold text-light-on-surface dark:text-dark-on-surface">
                        4-Digit OTP
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          setOtpHint(`New OTP sent to +91 ${phone.trim() || '98765 43210'}`);
                          showToast('OTP sent successfully');
                        }}
                        className="font-label text-[12px] font-semibold text-light-secondary hover:underline cursor-pointer"
                      >
                        Send OTP
                      </button>
                    </div>
                    <div className="grid grid-cols-4 gap-2">
                      {otp.map((digit, idx) => (
                        <input
                          key={idx}
                          ref={(el) => {
                            otpRefs.current[idx] = el;
                          }}
                          type="text"
                          inputMode="numeric"
                          maxLength={1}
                          value={digit}
                          aria-label={`OTP digit ${idx + 1}`}
                          onChange={(e) => handleOtpChange(idx, e.target.value)}
                          onKeyDown={(e) => handleOtpKeyDown(idx, e.key)}
                          className="text-center py-2.5 rounded-xl bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant font-mono text-[16px] font-semibold tabular-nums focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none"
                        />
                      ))}
                    </div>
                    <p className="font-body text-[12px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                      {otpHint}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={proceed}
                    className="w-full py-3 px-5 rounded-full bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-[13px] font-semibold flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <span>Verify &amp; Continue</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              )}

              {/* 3. Email ID */}
              <button
                type="button"
                aria-expanded={openDrawer === 'email'}
                onClick={() =>
                  setOpenDrawer((prev) => (prev === 'email' ? 'none' : 'email'))
                }
                className="w-full py-3.5 px-4 rounded-2xl bg-light-surface-container-lowest dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant hover:bg-light-surface-container-low dark:hover:bg-dark-surface-container-high text-light-on-surface dark:text-dark-on-surface font-label text-[14px] font-semibold flex items-center justify-between shadow-sm transition-colors cursor-pointer"
              >
                <span className="flex items-center gap-3">
                  <span className="w-7 h-7 rounded-lg bg-light-surface-container-low dark:bg-dark-surface-container-high flex items-center justify-center">
                    <Mail className="w-4 h-4" />
                  </span>
                  <span>Continue with Email ID</span>
                </span>
                <ChevronDown
                  className={`w-[18px] h-[18px] text-light-on-surface-variant dark:text-dark-on-surface-variant transition-transform ${
                    openDrawer === 'email' ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {openDrawer === 'email' && (
                <div className="flex flex-col gap-3 p-4 rounded-2xl bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant">
                  <div className="flex flex-col gap-1">
                    <label
                      htmlFor="email-input"
                      className="font-label text-[12px] font-semibold text-light-on-surface dark:text-dark-on-surface"
                    >
                      Email ID
                    </label>
                    <div className="relative flex items-center">
                      <Mail className="w-4 h-4 text-light-on-surface-variant absolute left-4 pointer-events-none" />
                      <input
                        id="email-input"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="w-full pl-11 pr-4 py-2.5 rounded-full bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant text-[14px] focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none"
                      />
                    </div>
                  </div>
                  <div className="flex flex-col gap-1">
                    <div className="flex items-center justify-between">
                      <label
                        htmlFor="password-input"
                        className="font-label text-[12px] font-semibold text-light-on-surface dark:text-dark-on-surface"
                      >
                        Password
                      </label>
                      <button
                        type="button"
                        onClick={() => setForgotSent(true)}
                        className="font-label text-[12px] font-medium text-light-secondary hover:underline cursor-pointer"
                      >
                        Forgot?
                      </button>
                    </div>
                    <div className="relative flex items-center">
                      <Lock className="w-4 h-4 text-light-on-surface-variant absolute left-4 pointer-events-none" />
                      <input
                        id="password-input"
                        type={showPw ? 'text' : 'password'}
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="Enter password"
                        className="w-full pl-11 pr-11 py-2.5 rounded-full bg-light-surface-container-lowest dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant text-[14px] focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPw((prev) => !prev)}
                        aria-label="Toggle password visibility"
                        className="absolute right-4 text-light-on-surface-variant hover:text-light-on-surface cursor-pointer"
                      >
                        {showPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                    {forgotSent && (
                      <p className="font-body text-[12px] text-light-secondary px-1">
                        Password reset link sent to your email.
                      </p>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={proceed}
                    className="w-full py-3 px-5 rounded-full bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-[13px] font-semibold flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <span>Sign In with Email</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>

            {/* Divider */}
            <div className="flex items-center gap-3 my-4">
              <div className="h-px flex-1 bg-light-outline-variant dark:bg-dark-outline-variant" />
              <span className="font-label text-[11px] font-medium uppercase tracking-wider text-light-on-surface-variant dark:text-dark-on-surface-variant">
                or
              </span>
              <div className="h-px flex-1 bg-light-outline-variant dark:bg-dark-outline-variant" />
            </div>

            {/* Terms & Compliance Checkbox */}
            <div className="mb-4 flex flex-col gap-1.5">
              <label
                htmlFor="terms-checkbox"
                className="flex items-start gap-2.5 cursor-pointer select-none p-3 rounded-2xl bg-light-surface-container-low dark:bg-dark-surface-container border border-light-outline-variant/80 dark:border-dark-outline-variant"
              >
                <input
                  ref={termsRef}
                  id="terms-checkbox"
                  type="checkbox"
                  checked={termsAccepted}
                  onChange={(e) => {
                    setTermsAccepted(e.target.checked);
                    if (e.target.checked) setTermsError(false);
                  }}
                  className="mt-0.5 w-4 h-4 rounded border-light-outline text-light-primary focus:ring-light-primary shrink-0 cursor-pointer accent-[#111315]"
                />
                <span className="font-body text-[12px] leading-[17px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
                  I have read and agree to the{' '}
                  <button
                    type="button"
                    onClick={(e) => {
                      e.preventDefault();
                      setTermsModalOpen(true);
                    }}
                    className="font-label font-semibold text-light-on-surface dark:text-dark-on-surface underline hover:text-light-secondary cursor-pointer"
                  >
                    Terms &amp; Conditions
                  </button>{' '}
                  and{' '}
                  <button
                    type="button"
                    onClick={(e) => {
                      e.preventDefault();
                      setTermsModalOpen(true);
                    }}
                    className="font-label font-semibold text-light-on-surface dark:text-dark-on-surface underline hover:text-light-secondary cursor-pointer"
                  >
                    Privacy Policy
                  </button>{' '}
                  as per Govt. of India{' '}
                  <span className="font-medium text-light-on-surface dark:text-dark-on-surface">
                    DPDP Act 2023
                  </span>
                  ,{' '}
                  <span className="font-medium text-light-on-surface dark:text-dark-on-surface">
                    IT Act 2000
                  </span>{' '}
                  &amp;{' '}
                  <span className="font-medium text-light-on-surface dark:text-dark-on-surface">
                    RERA
                  </span>{' '}
                  norms.
                </span>
              </label>
              {termsError && (
                <p
                  className="font-body text-[12px] text-light-error px-1 flex items-center gap-1"
                  role="alert"
                >
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                  <span>Please read and tick the Terms &amp; Conditions box to continue.</span>
                </p>
              )}
            </div>

            {/* Primary CTA */}
            <button
              type="button"
              onClick={proceed}
              className="w-full py-3.5 px-6 rounded-full bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary hover:bg-light-primary-container dark:hover:bg-white/90 font-label text-[15px] font-semibold flex items-center justify-center gap-2 shadow-md transition-colors cursor-pointer"
            >
              <span>{isSignUp ? 'Create an account' : 'Sign In'}</span>
              <ArrowRight className="w-[18px] h-[18px]" />
            </button>
          </div>

          <footer className="flex flex-col items-center gap-2 pt-5">
            <p className="font-body text-[13px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
              {isSignUp ? 'Already have an account?' : 'New to Apna Ghar?'}{' '}
              <button
                type="button"
                onClick={() => setIsSignUp((prev) => !prev)}
                className="font-label font-bold text-light-on-surface dark:text-dark-on-surface hover:underline ml-0.5 cursor-pointer"
              >
                {isSignUp ? 'Login' : 'Create an account'}
              </button>
            </p>
          </footer>
        </main>
      </div>

      {/* Terms & Privacy Modal */}
      {termsModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="terms-modal-title"
          onClick={() => setTermsModalOpen(false)}
        >
          <div
            className="w-full max-w-[420px] bg-light-surface-container-lowest dark:bg-dark-surface-container-lowest rounded-t-[28px] sm:rounded-[28px] p-5 flex flex-col gap-3.5 shadow-2xl border border-light-outline-variant dark:border-dark-outline-variant"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-2">
              <h2
                id="terms-modal-title"
                className="font-headline text-[18px] font-bold text-light-on-surface dark:text-dark-on-surface"
              >
                Terms &amp; Privacy (India)
              </h2>
              <button
                type="button"
                onClick={() => setTermsModalOpen(false)}
                aria-label="Close terms"
                className="w-9 h-9 rounded-full bg-light-surface-container-low dark:bg-dark-surface-container flex items-center justify-center hover:bg-light-surface-container cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="flex flex-col gap-2.5 font-body text-[12px] leading-[18px] text-light-on-surface-variant dark:text-dark-on-surface-variant">
              <div className="p-3 rounded-xl bg-light-surface-container-low dark:bg-dark-surface-container">
                <p className="font-label font-semibold text-light-on-surface dark:text-dark-on-surface mb-0.5">
                  1. DPDP Act, 2023 (Data Consent)
                </p>
                <p>
                  Your mobile number, name, email, and location are processed strictly with your consent for home discovery and tour scheduling. You may withdraw consent or delete your data anytime.
                </p>
              </div>
              <div className="p-3 rounded-xl bg-light-surface-container-low dark:bg-dark-surface-container">
                <p className="font-label font-semibold text-light-on-surface dark:text-dark-on-surface mb-0.5">
                  2. RERA Act, 2016 Compliance
                </p>
                <p>
                  New residential projects display RERA registration IDs. Buyers are advised to verify original RERA documents before any financial commitment.
                </p>
              </div>
              <div className="p-3 rounded-xl bg-light-surface-container-low dark:bg-dark-surface-container">
                <p className="font-label font-semibold text-light-on-surface dark:text-dark-on-surface mb-0.5">
                  3. IT Act, 2000 &amp; TRAI DND
                </p>
                <p>
                  OTP logins and digital records comply with Indian IT security rules. Your number is never shared for unsolicited telemarketing.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => {
                setTermsAccepted(true);
                setTermsError(false);
                setTermsModalOpen(false);
              }}
              className="w-full py-3 px-5 rounded-full bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary font-label text-[14px] font-semibold flex items-center justify-center gap-2 cursor-pointer"
            >
              <CheckCircle2 className="w-[18px] h-[18px]" />
              <span>I Have Read &amp; Accept</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
