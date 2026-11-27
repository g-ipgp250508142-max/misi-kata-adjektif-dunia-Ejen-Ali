import { ArrowRight, CheckCircle2, Circle, Play, Shield, Volume2, VolumeX } from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';
import { MISSIONS, MissionId, ORIGINAL_SITE_INFO } from '../data/siteContent';

interface OpeningViewProps {
  completedMissions: Record<string, boolean>;
  soundEnabled: boolean;
  onToggleSound: () => void;
  onSelectMission: (missionId: MissionId) => void;
  onStartMissionFlow: () => void;
}

export function OpeningView({
  completedMissions,
  soundEnabled,
  onToggleSound,
  onSelectMission,
  onStartMissionFlow,
}: OpeningViewProps) {
  const [heroImgError, setHeroImgError] = useState(false);
  const [cardImgErrors, setCardImgErrors] = useState<Record<string, boolean>>({});

  const completedCount = MISSIONS.filter((m) => completedMissions[m.id]).length;
  const progressPercent = Math.round((completedCount / MISSIONS.length) * 100);

  return (
    <div className="space-y-12 pb-14">
      {/* 1. HALAMAN PEMBUKAAN — MATA Mission Control */}
      <section className="relative overflow-hidden mata-hero-backdrop border-b border-cyan-400/35">
        {/* Subtle ambient holographic radar circles behind content */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-28 -right-24 w-[420px] h-[420px] rounded-full border border-cyan-400/15"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-12 -right-8 w-[280px] h-[280px] rounded-full border border-cyan-300/10"
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 lg:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
            {/* Left Zone: MATA Mission Briefing */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6 flex flex-col justify-between gap-6"
            >
              <div className="space-y-4">
                <p className="text-xs sm:text-sm font-medium text-cyan-300 tracking-wide">
                  {ORIGINAL_SITE_INFO.siteName}
                </p>

                <div className="space-y-3">
                  <h1
                    className="font-display font-bold tracking-tight text-white leading-[1.06] drop-shadow-[0_0_22px_rgba(34,211,238,0.28)]"
                    style={{
                      fontSize: 'clamp(2.35rem, 4.5vw, 3.85rem)',
                      textWrap: 'balance',
                    }}
                  >
                    {ORIGINAL_SITE_INFO.heroHeadline}
                  </h1>
                  <div className="inline-block bg-gradient-to-r from-red-600 to-red-500 px-4 py-1.5 rounded-lg border border-red-400/60 shadow-[0_0_16px_rgba(239,68,68,0.35)]">
                    <span className="font-display text-sm sm:text-base font-bold tracking-wider text-white">
                      {ORIGINAL_SITE_INFO.heroSubIdentity}
                    </span>
                  </div>
                </div>

                <p className="text-base sm:text-lg text-sky-100/90 leading-relaxed max-w-xl pt-1">
                  Pusat Kawalan MATA · Pilih mana-mana modul misi di bawah untuk memulakan atau
                  menyambung pembelajaran anda.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  type="button"
                  onClick={onStartMissionFlow}
                  className="inline-flex items-center justify-center gap-3 px-8 py-4 text-base sm:text-lg font-display font-bold tracking-wide text-slate-950 bg-gradient-to-r from-amber-400 via-yellow-300 to-orange-400 hover:from-amber-300 hover:to-yellow-200 active:scale-[0.98] rounded-xl border-2 border-yellow-200 shadow-[0_0_28px_rgba(250,204,21,0.4)] transition-all min-h-[54px] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-300"
                >
                  <Play className="w-5 h-5 fill-slate-950" />
                  MULA MISI
                </button>

                <button
                  type="button"
                  onClick={() => onSelectMission('selamatkan-dunia-kata-adjektif')}
                  className="inline-flex items-center justify-center gap-2 px-5 py-4 text-sm sm:text-base font-semibold text-cyan-100 bg-[#0A1F3D]/80 hover:bg-cyan-500/20 border border-cyan-400/50 hover:border-cyan-300 shadow-[0_0_18px_rgba(6,182,212,0.2)] rounded-xl transition-all min-h-[54px] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                >
                  Misi 01: Video Teaser
                  <ArrowRight className="w-4 h-4 text-cyan-300" />
                </button>
              </div>
            </motion.div>

            {/* Right Zone: Ejen Ali inside Holographic MATA Frame */}
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6 flex"
            >
              <div className="hud-frame relative w-full rounded-2xl overflow-hidden border border-cyan-400/60 bg-[#07152E] min-h-[250px] sm:min-h-[330px] lg:min-h-full shadow-[0_0_36px_rgba(6,182,212,0.25)]">
                {!heroImgError ? (
                  <img
                    src={ORIGINAL_SITE_INFO.heroImage}
                    alt="Ejen Ali bersama Alicia dan Bakar di Pusat Kawalan MATA"
                    referrerPolicy="no-referrer"
                    onError={() => setHeroImgError(true)}
                    className="w-full h-full object-cover object-center"
                  />
                ) : (
                  <div className="w-full h-full min-h-[260px] flex flex-col items-center justify-center p-8 bg-gradient-to-br from-cyan-950 via-[#07152E] to-red-950/40 text-center">
                    <Shield className="w-14 h-14 text-cyan-300 mb-3" />
                    <p className="font-display text-xl font-bold text-white">
                      {ORIGINAL_SITE_INFO.heroHeadline}
                    </p>
                  </div>
                )}
                <div className="holo-scanline absolute inset-0 pointer-events-none opacity-45" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#050B1A]/90 via-transparent to-cyan-500/5 pointer-events-none" />
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-4 text-xs sm:text-sm text-sky-100">
                  <span className="font-semibold text-white">MATA Mission Control · Ejen Ali</span>
                  <span className="font-mono-num text-amber-300 font-semibold">
                    {completedCount} / {MISSIONS.length} Misi Selesai
                  </span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. PUSAT MISI / MENU UTAMA — Dark Holographic Mission Cards */}
      <section
        id="pusat-misi"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6"
      >
        {/* Holographic Header & Mission Progress Strip */}
        <div className="holo-glass rounded-2xl p-5 sm:p-6 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-white tracking-wide">
                Pusat Kawalan Misi Ejen Ali
              </h2>
              <p className="text-sm sm:text-base text-sky-100/80">
                Pilih kad misi di bawah untuk mengikuti keseluruhan pembelajaran mengikut susunan.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4 shrink-0">
              <div className="text-sm font-medium text-sky-100 font-mono-num">
                Kemajuan:{' '}
                <span className="font-bold text-cyan-300">
                  {completedCount}/{MISSIONS.length} ({progressPercent}%)
                </span>
              </div>
              <button
                type="button"
                onClick={onToggleSound}
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border border-cyan-400/40 bg-[#050B1A]/70 hover:bg-cyan-950/60 text-xs sm:text-sm font-medium text-sky-100 transition-colors min-h-[40px] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
              >
                {soundEnabled ? (
                  <>
                    <Volume2 className="w-4 h-4 text-cyan-300" />
                    Bunyi UI: Aktif
                  </>
                ) : (
                  <>
                    <VolumeX className="w-4 h-4 text-slate-400" />
                    Bunyi UI: Senyap
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Cyan Neon Holographic Progress Bar */}
          <div
            aria-label={`Kemajuan misi ${progressPercent} peratus`}
            className="w-full h-2.5 rounded-full bg-[#050B1A]/90 border border-cyan-500/30 overflow-hidden"
          >
            <div
              className="h-full bg-gradient-to-r from-cyan-400 via-sky-400 to-amber-300 shadow-[0_0_12px_rgba(34,211,238,0.85)] transition-all duration-300"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>

        {/* 5 Dark Holographic Mission Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {MISSIONS.map((mission, idx) => {
            const isDone = Boolean(completedMissions[mission.id]);
            const hasImgError = Boolean(cardImgErrors[mission.id]);

            return (
              <motion.article
                key={mission.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25, delay: idx * 0.04, ease: [0.16, 1, 0.3, 1] }}
                className="group holo-glass rounded-2xl transition-all flex flex-col overflow-hidden"
              >
                {/* Ejen Ali Holographic Frame Preview */}
                <div className="p-3 pb-0">
                  <div className="hud-frame relative aspect-[4/3] w-full rounded-xl bg-[#050B1A] border border-cyan-400/50 overflow-hidden shadow-[inset_0_0_18px_rgba(34,211,238,0.2)]">
                    {!hasImgError ? (
                      <img
                        src={mission.image}
                        alt={mission.imageAlt}
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setCardImgErrors((prev) => ({ ...prev, [mission.id]: true }))
                        }
                        className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-300"
                      />
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center p-6 bg-gradient-to-br from-[#07152E] via-cyan-950 to-[#050B1A] text-cyan-200">
                        <Shield className="w-10 h-10 mb-2" />
                        <span className="font-display font-bold text-sm">{mission.code}</span>
                      </div>
                    )}
                    <div className="holo-scanline absolute inset-0 pointer-events-none opacity-40" />
                    <div
                      aria-hidden="true"
                      className="holo-sweep-beam absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-transparent via-cyan-300/15 to-transparent pointer-events-none"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#050B1A]/90 via-[#050B1A]/15 to-transparent pointer-events-none" />
                    <div className="absolute bottom-2.5 left-3.5 right-3.5 flex items-center justify-between text-xs font-medium">
                      <span className="font-mono-num tracking-wider text-amber-300 font-bold drop-shadow-[0_0_8px_rgba(250,204,21,0.5)]">
                        {mission.code}
                      </span>
                      <span
                        className={`inline-flex items-center gap-1.5 font-mono-num font-semibold ${
                          isDone
                            ? 'text-cyan-300 drop-shadow-[0_0_8px_rgba(34,211,238,0.8)]'
                            : 'text-sky-100/85'
                        }`}
                      >
                        {isDone ? (
                          <>
                            <CheckCircle2 className="w-3.5 h-3.5 text-cyan-300" />
                            MISI SELESAI
                          </>
                        ) : (
                          <>
                            <Circle className="w-3 h-3 text-cyan-400" />
                            BELUM SELESAI
                          </>
                        )}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-5 flex-1 flex flex-col justify-between gap-5">
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-2 text-xs text-cyan-300/85">
                      <span>{mission.navLabel}</span>
                      <span aria-hidden="true">·</span>
                      <span>{isDone ? 'Lengkap' : 'Sedia Dijalankan'}</span>
                    </div>
                    <h3 className="font-display text-lg font-bold text-white leading-snug tracking-wide">
                      {mission.originalTitle}
                    </h3>
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectMission(mission.id)}
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#050B1A]/90 hover:bg-cyan-500/25 border border-cyan-400/50 hover:border-cyan-300 text-white hover:text-cyan-100 font-display font-bold tracking-wide text-sm shadow-[0_0_16px_rgba(6,182,212,0.18)] hover:shadow-[0_0_22px_rgba(34,211,238,0.4)] transition-all min-h-[44px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                  >
                    BUKA {mission.code}
                    <ArrowRight className="w-4 h-4 text-cyan-300" />
                  </button>
                </div>
              </motion.article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
