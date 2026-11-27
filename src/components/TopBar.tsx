import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import { MISSIONS, MissionId } from '../data/siteContent';

interface TopBarProps {
  activeView: MissionId;
  onNavigate: (view: MissionId) => void;
  onStartMission: () => void;
}

export function TopBar({ activeView, onNavigate, onStartMission }: TopBarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleSelect = (view: MissionId) => {
    setMobileOpen(false);
    onNavigate(view);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#050B1A]/85 backdrop-blur-lg border-b border-cyan-400/35 shadow-[0_4px_24px_rgba(6,182,212,0.14)] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4 md:gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <button
          type="button"
          onClick={() => handleSelect('home')}
          className="font-display text-base sm:text-lg font-bold tracking-wider text-white hover:text-cyan-300 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded-md px-1 py-1"
        >
          MISI KATA ADJEKTIF
        </button>

        {/* Zone 2: 5 concise single-line navigation links */}
        <nav
          aria-label="Navigasi Utama"
          className="hidden md:flex items-center gap-6 text-sm font-medium text-sky-100"
        >
          {MISSIONS.map((mission) => {
            const isActive = activeView === mission.id;
            return (
              <button
                key={mission.id}
                type="button"
                onClick={() => handleSelect(mission.id)}
                className={`relative py-2 whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 rounded-sm ${
                  isActive
                    ? 'text-cyan-300 font-semibold drop-shadow-[0_0_10px_rgba(34,211,238,0.6)]'
                    : 'text-sky-100/80 hover:text-white'
                }`}
              >
                {mission.navLabel}
                <span
                  className={`absolute left-0 right-0 bottom-0 h-0.5 rounded-full transition-transform duration-200 ${
                    isActive
                      ? 'bg-cyan-400 scale-x-100 shadow-[0_0_8px_rgba(34,211,238,0.9)]'
                      : 'bg-cyan-400/50 scale-x-0'
                  }`}
                />
              </button>
            );
          })}
        </nav>

        {/* Zone 3: 1 Primary Action + Mobile Menu Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onStartMission();
            }}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-xs sm:text-sm font-display font-bold tracking-wide text-slate-950 bg-gradient-to-r from-amber-400 via-yellow-300 to-amber-400 hover:from-amber-300 hover:to-yellow-200 active:scale-[0.98] rounded-lg border border-yellow-200/80 shadow-[0_0_18px_rgba(250,204,21,0.35)] transition-all whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
          >
            {activeView === 'home' ? 'MULA MISI' : 'PUSAT MISI'}
          </button>

          <button
            type="button"
            aria-label={mobileOpen ? 'Tutup menu' : 'Buka menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-cyan-400/40 bg-[#0A1F3D]/80 text-cyan-200 hover:bg-cyan-950/80 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Responsive Navigation Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-cyan-400/30 bg-[#07152E]/95 backdrop-blur-xl px-4 py-3 space-y-1.5">
          <button
            type="button"
            onClick={() => handleSelect('home')}
            className={`w-full text-left px-4 py-3 rounded-lg text-sm font-semibold transition-colors min-h-[44px] ${
              activeView === 'home'
                ? 'bg-cyan-500/20 text-cyan-200 border border-cyan-400/50'
                : 'text-sky-100 hover:bg-white/5'
            }`}
          >
            Home · Pusat Misi
          </button>
          {MISSIONS.map((mission) => {
            const isActive = activeView === mission.id;
            return (
              <button
                key={mission.id}
                type="button"
                onClick={() => handleSelect(mission.id)}
                className={`w-full text-left px-4 py-3 rounded-lg text-sm font-medium transition-colors min-h-[44px] flex items-center justify-between gap-3 ${
                  isActive
                    ? 'bg-cyan-500/20 text-cyan-200 border border-cyan-400/50'
                    : 'text-sky-100 hover:bg-white/5'
                }`}
              >
                <span className="truncate">{mission.originalTitle}</span>
                <span className="font-mono-num text-xs text-cyan-300 shrink-0">{mission.code}</span>
              </button>
            );
          })}
        </div>
      )}
    </header>
  );
}
