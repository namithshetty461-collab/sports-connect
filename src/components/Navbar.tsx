import React, { useState } from 'react';
import {
  Trophy,
  User,
  LogOut,
  PlusCircle,
  Menu,
  X,
  ChevronDown,
  ShieldCheck,
  Award
} from 'lucide-react';
import { AuthUser, UserRole } from '../types';

interface NavbarProps {
  currentUser: AuthUser | null;
  onOpenAuth: (role?: UserRole, mode?: 'login' | 'register') => void;
  onLogout: () => void;
  onNavigate: (view: 'home' | 'players' | 'coaches' | 'sponsors' | 'leagues' | 'about' | 'contact' | 'dashboard' | 'talent' | 'video') => void;
  currentView: string;
  onOpenAddLeague: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentUser,
  onOpenAuth,
  onLogout,
  onNavigate,
  currentView,
  onOpenAddLeague
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [authDropdownOpen, setAuthDropdownOpen] = useState(false);

  const getRoleBadge = (role: UserRole) => {
    switch (role) {
      case 'player':
        return 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30';
      case 'coach':
        return 'bg-blue-500/20 text-blue-400 border-blue-500/30';
      case 'sponsor':
        return 'bg-amber-500/20 text-amber-400 border-amber-500/30';
      case 'admin':
        return 'bg-rose-500/20 text-rose-400 border-rose-500/30';
    }
  };

  const navLinks = [
    { id: 'home', label: 'Home' },
    { id: 'players', label: 'Discover Players' },
    { id: 'talent', label: 'AI Talent Lab' },
    { id: 'video', label: 'Video Analysis' },
    { id: 'coaches', label: 'Coaches' },
    { id: 'sponsors', label: 'Sponsors' },
    { id: 'leagues', label: 'Leagues & Tournaments' },
    { id: 'about', label: 'About Us' },
    { id: 'contact', label: 'Contact Us' }
  ];

  return (
    <header className="sticky top-0 z-50 bg-neutral-950/95 backdrop-blur-md border-b border-neutral-800 text-neutral-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20 gap-8">

          {/* Zone 1: Single brand wordmark with official logo */}
          <button
            onClick={() => { onNavigate('home'); setMobileMenuOpen(false); }}
            className="flex items-center gap-3.5 text-left group shrink-0"
          >
            <img
              src="/assets/aistudio/0E04EC18-4379-4E11-AD48-05BEF90339B9_8b6a74c5.png"
              alt="LOCO SPORTS EXPO Logo"
              className="w-12 h-12 sm:w-14 sm:h-14 object-contain group-hover:scale-105 transition-transform duration-200 drop-shadow-[0_4px_12px_rgba(0,0,0,0.6)]"
            />
            <div>
              <div className="text-xl sm:text-2xl font-bold tracking-tight text-white font-display uppercase leading-none">
                LOCO SPORTS EXPO
              </div>
              <div className="text-[11px] font-medium tracking-wider text-amber-400 uppercase mt-0.5">
                Rural Talent & Sponsorship
              </div>
            </div>
          </button>

          {/* Zone 2: Navigation Links */}
          <nav className="hidden xl:flex items-center gap-6 text-sm font-medium text-neutral-300">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => onNavigate(link.id as any)}
                className={`whitespace-nowrap transition-colors py-1 ${
                  currentView === link.id
                    ? 'text-amber-400 border-b-2 border-amber-400 font-semibold'
                    : 'text-neutral-300 hover:text-white'
                }`}
              >
                {link.label}
              </button>
            ))}
          </nav>

          {/* Zone 3: Primary Action / User Profile */}
          <div className="hidden md:flex items-center gap-3 shrink-0">
            {/* Quick Add League button available for everyone */}
            <button
              onClick={onOpenAddLeague}
              className="flex items-center gap-2 px-3.5 py-2 text-xs font-semibold rounded-lg bg-neutral-800 hover:bg-neutral-700 text-amber-300 border border-neutral-700 hover:border-amber-500/40 transition-colors whitespace-nowrap"
            >
              <PlusCircle className="w-4 h-4 text-amber-400" />
              <span>Share League</span>
            </button>

            {currentUser ? (
              <div className="flex items-center gap-2.5">
                <button
                  onClick={() => onNavigate('dashboard')}
                  className={`flex items-center gap-2.5 px-3 py-1.5 rounded-lg border text-xs font-medium ${getRoleBadge(currentUser.role)} hover:brightness-110 transition`}
                >
                  <User className="w-4 h-4" />
                  <span className="font-semibold">{currentUser.role.toUpperCase()}:</span>
                  <span className="font-mono">{currentUser.id}</span>
                </button>
                <button
                  onClick={onLogout}
                  title="Logout"
                  className="p-2 text-neutral-400 hover:text-rose-400 hover:bg-neutral-900 rounded-lg transition-colors"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <div className="relative">
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => onOpenAuth('player', 'login')}
                    className="px-4 py-2 text-xs font-semibold text-neutral-200 hover:text-white bg-neutral-900 hover:bg-neutral-800 border border-neutral-700 rounded-lg transition-colors whitespace-nowrap"
                  >
                    Login
                  </button>
                  <button
                    onClick={() => onOpenAuth('player', 'register')}
                    className="px-4 py-2 text-xs font-bold text-neutral-950 bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 rounded-lg shadow-md shadow-amber-500/20 transition-all whitespace-nowrap"
                  >
                    Register
                  </button>

                  {/* Quick Portal Switcher dropdown */}
                  <div className="relative">
                    <button
                      onClick={() => setAuthDropdownOpen(!authDropdownOpen)}
                      className="p-2 text-neutral-400 hover:text-amber-400 rounded-lg border border-neutral-800 hover:border-neutral-700"
                      title="Role Portals"
                    >
                      <ChevronDown className="w-4 h-4" />
                    </button>

                    {authDropdownOpen && (
                      <div className="absolute right-0 mt-2 w-56 bg-neutral-900 border border-neutral-800 rounded-xl shadow-2xl py-2 z-50 text-xs">
                        <div className="px-3 py-1.5 text-[11px] font-semibold text-neutral-400 tracking-wider uppercase border-b border-neutral-800">
                          Direct Portal Access
                        </div>
                        <button
                          onClick={() => { onOpenAuth('player', 'login'); setAuthDropdownOpen(false); }}
                          className="w-full text-left px-3 py-2 hover:bg-neutral-800 text-neutral-200 flex items-center justify-between"
                        >
                          <span>Player Portal</span>
                          <span className="text-[10px] text-emerald-400 font-mono">PLY</span>
                        </button>
                        <button
                          onClick={() => { onOpenAuth('coach', 'login'); setAuthDropdownOpen(false); }}
                          className="w-full text-left px-3 py-2 hover:bg-neutral-800 text-neutral-200 flex items-center justify-between"
                        >
                          <span>Coach Portal</span>
                          <span className="text-[10px] text-blue-400 font-mono">CCH</span>
                        </button>
                        <button
                          onClick={() => { onOpenAuth('sponsor', 'login'); setAuthDropdownOpen(false); }}
                          className="w-full text-left px-3 py-2 hover:bg-neutral-800 text-neutral-200 flex items-center justify-between"
                        >
                          <span>Sponsor Portal</span>
                          <span className="text-[10px] text-amber-400 font-mono">SPN</span>
                        </button>
                        <div className="my-1 border-t border-neutral-800"></div>
                        <button
                          onClick={() => { onOpenAuth('admin', 'login'); setAuthDropdownOpen(false); }}
                          className="w-full text-left px-3 py-2 hover:bg-rose-950/30 text-rose-300 flex items-center justify-between font-semibold"
                        >
                          <span>Official Admin Portal</span>
                          <ShieldCheck className="w-3.5 h-3.5 text-rose-400" />
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Mobile hamburger */}
          <div className="flex xl:hidden items-center gap-2">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-neutral-300 hover:text-white rounded-lg hover:bg-neutral-800"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="xl:hidden border-t border-neutral-800 bg-neutral-950 px-4 pt-3 pb-6 space-y-3">
          <div className="grid grid-cols-2 gap-2 pb-3 border-b border-neutral-800">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => {
                  onNavigate(link.id as any);
                  setMobileMenuOpen(false);
                }}
                className={`text-left px-3 py-2 rounded-lg text-xs font-medium ${
                  currentView === link.id
                    ? 'bg-amber-500/10 text-amber-400 font-semibold'
                    : 'text-neutral-300 hover:bg-neutral-900'
                }`}
              >
                {link.label}
              </button>
            ))}
          </div>

          <div className="pt-2 flex flex-col gap-2">
            <button
              onClick={() => { onOpenAddLeague(); setMobileMenuOpen(false); }}
              className="w-full flex items-center justify-center gap-2 px-4 py-2.5 text-xs font-semibold rounded-lg bg-neutral-900 text-amber-300 border border-neutral-700"
            >
              <PlusCircle className="w-4 h-4 text-amber-400" />
              <span>Add a Community League</span>
            </button>

            {currentUser ? (
              <div className="flex items-center justify-between bg-neutral-900 p-3 rounded-lg border border-neutral-800">
                <div className="flex items-center gap-2">
                  <span className={`px-2 py-0.5 rounded text-[10px] uppercase font-bold ${getRoleBadge(currentUser.role)}`}>
                    {currentUser.role}
                  </span>
                  <span className="text-xs font-mono font-medium">{currentUser.id}</span>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => { onNavigate('dashboard'); setMobileMenuOpen(false); }}
                    className="px-3 py-1 text-xs bg-amber-500 text-neutral-950 font-bold rounded"
                  >
                    Dashboard
                  </button>
                  <button
                    onClick={() => { onLogout(); setMobileMenuOpen(false); }}
                    className="p-1.5 text-neutral-400 hover:text-rose-400"
                  >
                    <LogOut className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-2 pt-2">
                <button
                  onClick={() => { onOpenAuth('player', 'login'); setMobileMenuOpen(false); }}
                  className="w-full py-2.5 text-xs font-semibold text-center rounded-lg bg-neutral-900 border border-neutral-700 text-white"
                >
                  Portal Login
                </button>
                <button
                  onClick={() => { onOpenAuth('player', 'register'); setMobileMenuOpen(false); }}
                  className="w-full py-2.5 text-xs font-bold text-center rounded-lg bg-amber-500 text-neutral-950"
                >
                  Join Platform
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
};
