import React, { useState } from 'react';
import {
  Compass,
  Users,
  Sparkles,
  MapPin,
  ShieldCheck,
  ArrowRight,
  ShieldAlert,
  Star,
  CheckCircle2,
  X
} from 'lucide-react';
import { CaptchaWidget } from '../components/CaptchaWidget';
import { UserRole } from '../types';

interface LandingPageProps {
  onEnterApp: () => void;
  onSignUpAs: (role: UserRole, email: string) => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ onEnterApp, onSignUpAs }) => {
  const [showAuthModal, setShowAuthModal] = useState<'login' | 'signup' | null>(null);
  const [role, setRole] = useState<UserRole>('tourist');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isCaptchaVerified, setIsCaptchaVerified] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleAuthSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !password.trim()) {
      setErrorMsg('Please fill in both email and password.');
      return;
    }
    if (showAuthModal === 'signup' && !isCaptchaVerified) {
      setErrorMsg('Please complete the security captcha.');
      return;
    }

    if (showAuthModal === 'signup') {
      onSignUpAs(role, email);
    } else {
      onEnterApp();
    }
    setShowAuthModal(null);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col selection:bg-primary-500 selection:text-white">
      {/* Top Bar with Wandertales Logo (Wireframe Navbar: top bar with logo) */}
      <header className="w-full bg-white/90 backdrop-blur-md border-b border-slate-200 sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-primary-600 to-adventure-500 flex items-center justify-center text-white shadow-md shadow-primary-500/20">
              <Compass className="w-6 h-6" />
            </div>
            <div>
              <span className="text-xl font-black bg-gradient-to-r from-primary-700 to-adventure-600 bg-clip-text text-transparent tracking-tight">
                Wandertales
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                setShowAuthModal('login');
                setErrorMsg('');
              }}
              className="px-4 py-2 text-xs sm:text-sm font-bold text-slate-700 hover:text-primary-600 hover:bg-slate-100 rounded-xl transition-colors"
            >
              Log In
            </button>
            <button
              onClick={() => {
                setShowAuthModal('signup');
                setErrorMsg('');
              }}
              className="px-4 py-2 text-xs sm:text-sm font-bold bg-primary-600 hover:bg-primary-700 text-white rounded-xl shadow-md shadow-primary-500/20 transition-all"
            >
              Sign Up
            </button>
          </div>
        </div>
      </header>

      {/* Main Hero (Matching exact wireframe spec) */}
      <main className="flex-1 flex flex-col justify-center items-center px-4 sm:px-6 py-12 lg:py-20 max-w-5xl mx-auto text-center aurora-bg w-full">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sky-100/90 text-primary-800 text-xs font-bold mb-6 border border-sky-200 shadow-xs">
          <Sparkles className="w-4 h-4 text-primary-600" />
          <span>Next-Generation Social Travel Platform</span>
        </div>

        {/* Centered Welcome Text (Exact Wireframe Quote) */}
        <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-slate-900 tracking-tight leading-tight max-w-4xl">
          Welcome to <span className="bg-gradient-to-r from-primary-600 to-adventure-500 bg-clip-text text-transparent">Wandertales</span>
        </h1>

        <p className="text-lg sm:text-2xl text-slate-600 mt-5 max-w-3xl font-medium leading-relaxed">
          Make travel buddy, share experience, customize your plan with chatbot assistant.
        </p>

        {/* Wireframe Centered CTA: [Log In] or [Sign Up] (Both lead to Home Page) */}
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 w-full max-w-md mx-auto">
          <button
            onClick={() => {
              setShowAuthModal('login');
              setErrorMsg('');
            }}
            className="w-full sm:w-auto flex-1 px-8 py-4 bg-primary-600 hover:bg-primary-700 text-white text-base font-bold rounded-2xl shadow-lg shadow-primary-600/30 hover:scale-102 transition-all flex items-center justify-center gap-2"
          >
            <span>Log In</span>
            <ArrowRight className="w-5 h-5" />
          </button>

          <span className="text-slate-400 font-bold uppercase tracking-widest text-xs px-2">
            or
          </span>

          <button
            onClick={() => {
              setShowAuthModal('signup');
              setErrorMsg('');
            }}
            className="w-full sm:w-auto flex-1 px-8 py-4 bg-white hover:bg-slate-50 text-slate-800 text-base font-bold rounded-2xl border-2 border-slate-200 shadow-sm hover:border-primary-400 hover:scale-102 transition-all"
          >
            Sign Up
          </button>
        </div>

        {/* Quick direct preview shortcut */}
        <p className="mt-4 text-xs text-slate-400">
          Want to explore first?{' '}
          <button
            onClick={onEnterApp}
            className="text-primary-600 hover:text-primary-700 font-bold underline"
          >
            Enter prototype directly as guest
          </button>
        </p>

        {/* Feature Highlights Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-16 text-left w-full">
          <div className="p-5 rounded-2xl bg-white border border-slate-200/80 shadow-card hover:shadow-soft transition-all">
            <div className="w-10 h-10 rounded-xl bg-sky-100 text-primary-600 flex items-center justify-center mb-3">
              <Sparkles className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-slate-900 text-base">AI Tour Planner</h3>
            <p className="text-xs text-slate-500 mt-1 leading-relaxed">
              Ask WanderBot to customize day-by-day itineraries, budget estimates, and packing guides.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-white border border-slate-200/80 shadow-card hover:shadow-soft transition-all">
            <div className="w-10 h-10 rounded-xl bg-orange-100 text-adventure-600 flex items-center justify-center mb-3">
              <Users className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-slate-900 text-base">Travel Buddies</h3>
            <p className="text-xs text-slate-500 mt-1 leading-relaxed">
              Find fellow tourists visiting Sylhet, Cox's Bazar, or Sajek around the same dates.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-white border border-slate-200/80 shadow-card hover:shadow-soft transition-all">
            <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center mb-3">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-slate-900 text-base">Local vs Tourist Profiles</h3>
            <p className="text-xs text-slate-500 mt-1 leading-relaxed">
              Clear distinction between certified native guides and leisure tourists for authentic advice.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-white border border-slate-200/80 shadow-card hover:shadow-soft transition-all">
            <div className="w-10 h-10 rounded-xl bg-rose-100 text-rose-600 flex items-center justify-center mb-3">
              <ShieldAlert className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-slate-900 text-base">Safety &amp; Emergency</h3>
            <p className="text-xs text-slate-500 mt-1 leading-relaxed">
              Precaution advisories, rip-current warnings, and 24/7 Tourist Police numbers at your fingertips.
            </p>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="w-full bg-white border-t border-slate-200 py-6 text-center text-xs text-slate-400">
        <p>© 2026 Wandertales • Built with React, Tailwind CSS, &amp; Copilot SDK</p>
      </footer>

      {/* Auth Modal (Log In / Sign Up) */}
      {showAuthModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fade-in">
          <div className="bg-white rounded-3xl max-w-md w-full shadow-2xl overflow-hidden border border-slate-100">
            <div className="bg-gradient-to-r from-primary-600 to-adventure-500 p-6 text-white relative">
              <button
                onClick={() => setShowAuthModal(null)}
                className="absolute top-4 right-4 text-white/80 hover:text-white bg-white/10 hover:bg-white/20 p-1.5 rounded-full transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
              <h3 className="text-xl font-bold">
                {showAuthModal === 'signup' ? 'Create Wandertales Account' : 'Welcome Back'}
              </h3>
              <p className="text-sky-100 text-xs mt-1">
                {showAuthModal === 'signup'
                  ? 'Join travelers & local guides across Bangladesh'
                  : 'Log in to continue your travel journey'}
              </p>
            </div>

            <form onSubmit={handleAuthSubmit} className="p-6 space-y-4">
              {showAuthModal === 'signup' && (
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    Account Type (Local Guide vs Tourist):
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setRole('tourist')}
                      className={`p-3 rounded-xl border text-left transition-all ${
                        role === 'tourist'
                          ? 'border-primary-500 bg-sky-50 ring-2 ring-primary-500/20'
                          : 'border-slate-200 bg-white hover:border-slate-300'
                      }`}
                    >
                      <span className="text-xs font-bold text-primary-700 block">Tourist</span>
                      <span className="text-[10px] text-slate-500 block mt-0.5">
                        Exploring destinations &amp; sharing stories
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setRole('local')}
                      className={`p-3 rounded-xl border text-left transition-all ${
                        role === 'local'
                          ? 'border-amber-500 bg-amber-50 ring-2 ring-amber-500/20'
                          : 'border-slate-200 bg-white hover:border-slate-300'
                      }`}
                    >
                      <span className="text-xs font-bold text-amber-800 block">Local Guide</span>
                      <span className="text-[10px] text-slate-500 block mt-0.5">
                        Resident expert providing verified trails
                      </span>
                    </button>
                  </div>
                </div>
              )}

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Email Address</label>
                <input
                  type="email"
                  placeholder="traveler@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-3 py-2 border rounded-xl border-slate-300 text-sm focus:ring-2 focus:ring-primary-500 focus:outline-none"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Password</label>
                <input
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-3 py-2 border rounded-xl border-slate-300 text-sm focus:ring-2 focus:ring-primary-500 focus:outline-none"
                  required
                />
              </div>

              {/* Captcha on Signup */}
              {showAuthModal === 'signup' && (
                <div className="pt-1">
                  <CaptchaWidget isVerified={isCaptchaVerified} onVerify={setIsCaptchaVerified} />
                </div>
              )}

              {errorMsg && (
                <p className="text-xs text-red-600 bg-red-50 p-2 rounded-lg border border-red-200">
                  {errorMsg}
                </p>
              )}

              <button
                type="submit"
                className="w-full py-3 bg-primary-600 hover:bg-primary-700 text-white rounded-xl text-sm font-bold shadow-md shadow-primary-500/20 transition-all flex items-center justify-center gap-2"
              >
                <span>{showAuthModal === 'signup' ? 'Sign Up & Continue' : 'Log In'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <div className="text-center text-xs text-slate-500 pt-2">
                {showAuthModal === 'signup' ? (
                  <span>
                    Already have an account?{' '}
                    <button
                      type="button"
                      onClick={() => setShowAuthModal('login')}
                      className="text-primary-600 font-bold hover:underline"
                    >
                      Log In
                    </button>
                  </span>
                ) : (
                  <span>
                    New to Wandertales?{' '}
                    <button
                      type="button"
                      onClick={() => setShowAuthModal('signup')}
                      className="text-primary-600 font-bold hover:underline"
                    >
                      Sign Up
                    </button>
                  </span>
                )}
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
