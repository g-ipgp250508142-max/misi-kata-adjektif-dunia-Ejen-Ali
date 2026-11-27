import { ExternalLink } from 'lucide-react';
import { MISSIONS, MissionId, ORIGINAL_SITE_INFO } from '../data/siteContent';

interface FooterProps {
  onNavigate: (view: MissionId) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="bg-[#050B1A]/90 backdrop-blur-md text-sky-100 border-t border-cyan-400/30 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <p className="font-display text-base font-bold text-white">
              {ORIGINAL_SITE_INFO.siteName}
            </p>
            <p className="text-xs text-cyan-300/80">
              {ORIGINAL_SITE_INFO.platformTitle}
            </p>
          </div>

          <a
            href={ORIGINAL_SITE_INFO.originalUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-xs sm:text-sm text-cyan-300 hover:text-cyan-200 transition-colors w-fit"
          >
            Sumber Asal: Google Sites
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>

        <div className="pt-4 border-t border-cyan-500/20 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-sky-200/75">
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="hover:text-cyan-300 transition-colors"
          >
            Home
          </button>
          {MISSIONS.map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => onNavigate(m.id)}
              className="hover:text-cyan-300 transition-colors"
            >
              {m.originalTitle}
            </button>
          ))}
        </div>
      </div>
    </footer>
  );
}
