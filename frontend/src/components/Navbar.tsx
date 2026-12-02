import React from 'react';
import {
  Compass,
  Search,
  PlusSquare,
  User as UserIcon,
  ShieldAlert,
  Sparkles
} from 'lucide-react';
import { User } from '../types';

interface NavbarProps {
  currentTab: string;
  onNavigate: (tab: string) => void;
  currentUser: User;
  onOpenEmergency: () => void;
  onOpenFeaturePreview: (tab: 'accommodation' | 'food') => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentTab,
  onNavigate,
  currentUser,
  onOpenEmergency,
  onOpenFeaturePreview
}) => {
  const navItems = [
    { id: 'home', label: 'Home', icon: Compass },
    { id: 'travel-guide', label: 'Travel Guide', icon: Sparkles },
    { id: 'search-people', label: 'Search People', icon: Search },
    { id: 'post', label: 'Post', icon: PlusSquare },
    { id: 'profile', label: 'Profile', icon: UserIcon }
  ];

  return (
    <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-slate-200/80 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Left: Logo */}
        <button
          onClick={() => onNavigate('home')}
          className="flex items-center gap-2.5 group cursor-pointer text-left"
        >
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-primary-600 via-sky-500 to-adventure-500 flex items-center justify-center text-white shadow-md shadow-primary-500/20 group-hover:scale-105 transition-transform">
            <Compass className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-lg font-extrabold bg-gradient-to-r from-primary-700 to-adventure-600 bg-clip-text text-transparent tracking-tight">
              Wandertales
            </h1>
            <p className="text-[10px] text-slate-400 font-medium tracking-wider uppercase">
              Social Travel &amp; AI Guide
            </p>
          </div>
        </button>

        {/* Center Links (Wireframe Navbar standard) */}
        <nav className="hidden md:flex items-center gap-1.5 bg-slate-100/80 p-1.5 rounded-2xl border border-slate-200/60">
          {navItems.map((item) => {
            // On Post Page, wireframe specifies Post link is replaced by Home
            let displayItem = item;
            if (currentTab === 'post' && item.id === 'post') {
              displayItem = { id: 'home', label: 'Home', icon: Compass };
            } else if (currentTab === 'post' && item.id === 'home') {
              return null; // Don't show duplicate home
            }

            const isCurrent = currentTab === displayItem.id;
            const Icon = displayItem.icon;

            return (
              <button
                key={displayItem.id}
                onClick={() => onNavigate(displayItem.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-all ${
                  isCurrent
                    ? 'bg-white text-primary-700 shadow-sm border border-slate-200/60 font-bold ring-2 ring-primary-500/20'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-white/50'
                }`}
              >
                <Icon className={`w-4 h-4 ${isCurrent ? 'text-primary-600' : 'text-slate-400'}`} />
                <span>{displayItem.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-2.5">
          <button
            onClick={onOpenEmergency}
            className="flex items-center gap-1.5 px-3 py-2 bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 rounded-xl text-xs font-bold transition-all"
            title="Emergency Numbers & Precautions"
          >
            <ShieldAlert className="w-4 h-4 text-rose-600" />
            <span className="hidden lg:inline">Emergency Help</span>
          </button>

          <button
            onClick={() => onOpenFeaturePreview('accommodation')}
            className="hidden xl:flex items-center gap-1.5 px-3 py-2 bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border border-emerald-200 rounded-xl text-xs font-bold transition-all"
            title="Accommodation costing & food recommendations"
          >
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span>Cost &amp; Food Guide</span>
          </button>

          <button
            onClick={() => onNavigate('profile')}
            className="flex items-center gap-2 pl-2 pr-3 py-1.5 bg-slate-100 hover:bg-slate-200/70 rounded-full transition-colors border border-slate-200"
          >
            <img
              src={currentUser.avatar}
              alt={currentUser.name}
              className="w-7 h-7 rounded-full object-cover border border-white shadow-xs"
            />
            <span className="text-xs font-bold text-slate-800 hidden sm:inline">
              {currentUser.name.split(' ')[0]}
            </span>
            <span className={`text-[9px] px-1.5 py-0.5 rounded uppercase font-extrabold ${
              currentUser.role === 'local' ? 'bg-amber-100 text-amber-800' : 'bg-sky-100 text-sky-800'
            }`}>
              {currentUser.role}
            </span>
          </button>
        </div>
      </div>
    </header>
  );
};
