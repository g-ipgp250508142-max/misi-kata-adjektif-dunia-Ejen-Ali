import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Circle,
  ExternalLink,
  Gamepad2,
  HelpCircle,
  MessageSquare,
  RotateCcw,
  ShieldCheck,
  Video,
} from 'lucide-react';
import { motion } from 'motion/react';
import { useState } from 'react';
import { MISSIONS, MissionId, ORIGINAL_RESOURCES, ORIGINAL_SITE_INFO } from '../data/siteContent';

interface MissionWorkspaceProps {
  activeMission: Exclude<MissionId, 'home'>;
  completedMissions: Record<string, boolean>;
  onNavigate: (view: MissionId) => void;
  onToggleComplete: (missionId: string) => void;
}

export function MissionWorkspace({
  activeMission,
  completedMissions,
  onNavigate,
  onToggleComplete,
}: MissionWorkspaceProps) {
  const [aktivitiTab, setAktivitiTab] = useState<'ejen-ali' | 'cabaran'>('ejen-ali');
  const [notaImgError, setNotaImgError] = useState(false);
  const [aktivitiImgError, setAktivitiImgError] = useState(false);
  const [kuizImgError, setKuizImgError] = useState(false);
  const [tamatImgError, setTamatImgError] = useState(false);

  if (activeMission === 'tamat') {
    const completedCount = MISSIONS.filter((m) => completedMissions[m.id]).length;
    return (
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="hud-frame holo-glass text-white rounded-2xl overflow-hidden"
        >
          <div className="relative h-56 sm:h-72 w-full bg-[#050B1A] overflow-hidden border-b border-cyan-400/35">
            {!tamatImgError ? (
              <img
                src={ORIGINAL_SITE_INFO.celebrationImage}
                alt="Ejen Ali meraikan kejayaan selepas selesai menjalankan misi"
                referrerPolicy="no-referrer"
                onError={() => setTamatImgError(true)}
                className="w-full h-full object-cover object-center"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-cyan-950 to-[#050B1A]">
                <ShieldCheck className="w-14 h-14 text-amber-300" />
              </div>
            )}
            <div className="holo-scanline absolute inset-0 pointer-events-none opacity-40" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#07152E] via-[#07152E]/35 to-transparent" />
          </div>

          <div className="p-6 sm:p-10 text-center space-y-6 -mt-8 relative z-10">
            <div className="space-y-2">
              <p className="text-sm font-mono-num text-amber-300 font-semibold">
                MISI SELESAI · {completedCount} / {MISSIONS.length}
              </p>
              <h1 className="font-display text-3xl sm:text-4xl font-bold text-white">
                TAMAT MISI KATA ADJEKTIF
              </h1>
              <p className="text-sky-100/90 max-w-xl mx-auto text-base leading-relaxed">
                Tahniah kerana telah mengikuti kesemua bahagian pembelajaran dari Misi 01 hingga Misi 05.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-left max-w-2xl mx-auto pt-2">
              {MISSIONS.map((m) => {
                const done = Boolean(completedMissions[m.id]);
                return (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => onNavigate(m.id)}
                    className="flex items-center justify-between gap-3 px-4 py-3 rounded-xl bg-[#050B1A]/75 hover:bg-cyan-500/15 border border-cyan-400/30 transition-colors min-h-[48px]"
                  >
                    <div className="min-w-0">
                      <div className="font-mono-num text-xs text-cyan-300">{m.code}</div>
                      <div className="text-sm font-semibold text-white truncate">{m.originalTitle}</div>
                    </div>
                    {done ? (
                      <CheckCircle2 className="w-5 h-5 text-cyan-300 shrink-0" />
                    ) : (
                      <ArrowRight className="w-4 h-4 text-cyan-300 shrink-0" />
                    )}
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
              <button
                type="button"
                onClick={() => onNavigate('home')}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-amber-400 via-yellow-300 to-orange-400 hover:from-amber-300 hover:to-yellow-200 text-slate-950 font-display font-bold text-sm shadow-[0_0_20px_rgba(250,204,21,0.35)] transition-all min-h-[48px]"
              >
                <RotateCcw className="w-4 h-4" />
                Kembali ke Halaman Pembukaan
              </button>
            </div>
          </div>
        </motion.div>
      </section>
    );
  }

  const currentIdx = MISSIONS.findIndex((m) => m.id === activeMission);
  const currentMission = MISSIONS[currentIdx];
  const prevMission = currentIdx > 0 ? MISSIONS[currentIdx - 1] : null;
  const nextMission = currentIdx < MISSIONS.length - 1 ? MISSIONS[currentIdx + 1] : null;
  const isCompleted = Boolean(completedMissions[currentMission.id]);

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6">
      {/* Top Mission HUD Bar — Dark Glassmorphism */}
      <div className="holo-glass rounded-2xl p-4 sm:p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-sky-200/80">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="inline-flex items-center gap-1.5 font-semibold text-cyan-300 hover:text-cyan-200 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              Pusat Misi
            </button>
            <span aria-hidden="true">/</span>
            <span className="font-mono-num font-semibold text-amber-300">
              {currentMission.code}
            </span>
          </div>
          <h1 className="font-display text-xl sm:text-2xl lg:text-3xl font-bold text-white tracking-wide">
            {currentMission.originalTitle}
          </h1>
        </div>

        <button
          type="button"
          onClick={() => onToggleComplete(currentMission.id)}
          className={`inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-mono-num font-semibold transition-all min-h-[44px] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
            isCompleted
              ? 'bg-cyan-500/20 text-cyan-200 border border-cyan-300 shadow-[0_0_16px_rgba(34,211,238,0.35)] hover:bg-cyan-500/30'
              : 'bg-[#050B1A]/80 text-sky-100 border border-cyan-400/40 hover:border-cyan-300 hover:bg-cyan-950/50'
          }`}
        >
          {isCompleted ? (
            <>
              <CheckCircle2 className="w-4 h-4 text-cyan-300" />
              MISI SELESAI
            </>
          ) : (
            <>
              <Circle className="w-3.5 h-3.5 text-cyan-400" />
              TANDAKAN SELESAI
            </>
          )}
        </button>
      </div>

      {/* Mission Stage */}
      <motion.div
        key={currentMission.id}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
        className="space-y-6"
      >
        {/* MISI 01: SELAMATKAN DUNIA KATA ADJEKTIF */}
        {activeMission === 'selamatkan-dunia-kata-adjektif' && (
          <div className="holo-glass rounded-2xl p-4 sm:p-6 text-white space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-cyan-500/20 border border-cyan-400/50 flex items-center justify-center text-cyan-300 shadow-[0_0_14px_rgba(34,211,238,0.25)] shrink-0">
                  <Video className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-mono-num text-cyan-300">MATA HOLOGRAPHIC BRIEFING</p>
                  <h2 className="font-display text-lg sm:text-xl font-bold text-white">
                    {ORIGINAL_RESOURCES.videoTeaser.heading}
                  </h2>
                </div>
              </div>

              <a
                href={ORIGINAL_RESOURCES.videoTeaser.directUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#050B1A]/80 hover:bg-cyan-500/20 border border-cyan-400/50 text-cyan-100 text-sm font-semibold transition-all min-h-[44px] whitespace-nowrap"
              >
                Buka Video di Tab Baharu
                <ExternalLink className="w-4 h-4 text-cyan-300" />
              </a>
            </div>

            <div className="hud-frame relative aspect-video w-full rounded-xl overflow-hidden bg-[#050B1A] border border-cyan-400/45 shadow-[0_0_24px_rgba(6,182,212,0.18)]">
              <iframe
                src={ORIGINAL_RESOURCES.videoTeaser.embedUrl}
                title={ORIGINAL_RESOURCES.videoTeaser.heading}
                allow="autoplay; fullscreen"
                allowFullScreen
                className="w-full h-full border-0"
              />
            </div>
          </div>
        )}

        {/* MISI 02: NOTA PEMBELAJARAN — Dark Blue Glass Panels */}
        {activeMission === 'nota-pembelajaran' && (
          <div className="space-y-6">
            {/* 1. JOM BELAJAR BERSAMA ALI (Terlebih Dahulu) */}
            <div className="holo-glass rounded-2xl p-6 sm:p-8 text-white">
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                <div className="md:col-span-5">
                  <div className="hud-frame relative rounded-xl overflow-hidden border border-cyan-400/55 aspect-[4/3] bg-[#050B1A] shadow-[0_0_22px_rgba(34,211,238,0.2)]">
                    {!notaImgError ? (
                      <img
                        src={ORIGINAL_SITE_INFO.notaImage}
                        alt="Ejen Ali membaca nota pembelajaran JOM BELAJAR BERSAMA ALI"
                        referrerPolicy="no-referrer"
                        onError={() => setNotaImgError(true)}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center p-6 bg-gradient-to-br from-[#07152E] via-cyan-950 to-[#050B1A] text-cyan-200 text-center">
                        <BookOpen className="w-10 h-10 mb-2" />
                        <span className="font-display font-bold text-sm">
                          {ORIGINAL_RESOURCES.notaPembelajaran.canvaLinkText}
                        </span>
                      </div>
                    )}
                    <div className="holo-scanline absolute inset-0 pointer-events-none opacity-40" />
                  </div>
                </div>
                <div className="md:col-span-7 space-y-4">
                  <p className="text-xs font-mono-num font-semibold text-cyan-300">
                    01 · PAUTAN NOTA INTERAKTIF ASAL
                  </p>
                  <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">
                    {ORIGINAL_RESOURCES.notaPembelajaran.canvaLinkText}
                  </h2>
                  <p className="text-sky-100/85 text-base leading-relaxed">
                    Bahan nota interaktif Canva dibuka dalam tetingkap khas supaya paparan slaid dan
                    animasi asal berfungsi dengan penuh dan jelas pada telefon, tablet dan komputer.
                  </p>
                  <a
                    href={ORIGINAL_RESOURCES.notaPembelajaran.canvaUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-amber-400 via-yellow-300 to-orange-400 hover:from-amber-300 hover:to-yellow-200 text-slate-950 font-display font-bold text-sm sm:text-base transition-all min-h-[48px] shadow-[0_0_20px_rgba(250,204,21,0.35)]"
                  >
                    {ORIGINAL_RESOURCES.notaPembelajaran.canvaLinkText}
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>

            {/* 2. INFOGRAFIK KATA ADJEKTIF / BUKU DIGITAL (FLIPBOOK) */}
            <div className="holo-glass rounded-2xl p-4 sm:p-6 text-white space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-cyan-500/20 border border-cyan-400/50 flex items-center justify-center text-cyan-300 shrink-0">
                    <BookOpen className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs font-mono-num text-cyan-300 font-semibold">
                      02 · BUKU DIGITAL (FLIPBOOK)
                    </p>
                    <h2 className="font-display text-lg sm:text-xl font-bold text-white">
                      NOTA PEMBELAJARAN
                    </h2>
                  </div>
                </div>

                <a
                  href={ORIGINAL_RESOURCES.notaPembelajaran.flipbookEmbedUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#050B1A]/80 hover:bg-cyan-500/20 border border-cyan-400/50 text-cyan-100 text-sm font-semibold transition-all min-h-[44px] whitespace-nowrap"
                >
                  Buka Flipbook Penuh
                  <ExternalLink className="w-4 h-4 text-cyan-300" />
                </a>
              </div>

              <div className="hud-frame w-full rounded-xl overflow-hidden border border-cyan-400/45 bg-[#050B1A]">
                <iframe
                  src={ORIGINAL_RESOURCES.notaPembelajaran.flipbookEmbedUrl}
                  title="Nota Pembelajaran Flipbook"
                  allow="autoplay; fullscreen; clipboard-write"
                  allowFullScreen
                  scrolling="no"
                  className="w-full h-[460px] sm:h-[560px] lg:h-[640px] border-0"
                />
              </div>
            </div>
          </div>
        )}

        {/* MISI 03: AKTIVITI INTERAKTIF — MATA Digital Training Simulation */}
        {activeMission === 'aktiviti-interaktif' && (
          <div className="space-y-5">
            {/* MATA Training Simulation Header + Ejen Ali Supporting Visual */}
            <div className="holo-glass rounded-2xl p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="hud-frame w-16 h-12 sm:w-20 sm:h-14 rounded-xl overflow-hidden border border-cyan-400/55 bg-[#050B1A] shrink-0">
                  {!aktivitiImgError ? (
                    <img
                      src={MISSIONS[2].image}
                      alt={MISSIONS[2].imageAlt}
                      referrerPolicy="no-referrer"
                      onError={() => setAktivitiImgError(true)}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-cyan-300">
                      <Gamepad2 className="w-5 h-5" />
                    </div>
                  )}
                </div>
                <div>
                  <p className="text-xs font-mono-num text-cyan-300 font-semibold">
                    MATA DIGITAL TRAINING SIMULATION
                  </p>
                  <p className="text-sm text-sky-100/85">
                    Pilih simulasi aktiviti interaktif di sebelah untuk bermula.
                  </p>
                </div>
              </div>

              {/* Switch between the 2 original games */}
              <div className="flex flex-wrap items-center gap-2 p-1.5 bg-[#050B1A]/85 rounded-xl border border-cyan-400/35 w-fit">
                <button
                  type="button"
                  onClick={() => setAktivitiTab('ejen-ali')}
                  className={`px-4 py-2.5 rounded-lg text-sm font-semibold transition-all min-h-[44px] whitespace-nowrap ${
                    aktivitiTab === 'ejen-ali'
                      ? 'bg-cyan-500/25 text-cyan-100 border border-cyan-400/60 shadow-[0_0_14px_rgba(34,211,238,0.28)]'
                      : 'text-sky-100/75 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {ORIGINAL_RESOURCES.aktivitiInteraktif.ejenAliGameTitle}
                </button>
                <button
                  type="button"
                  onClick={() => setAktivitiTab('cabaran')}
                  className={`px-4 py-2.5 rounded-lg text-sm font-semibold transition-all min-h-[44px] whitespace-nowrap ${
                    aktivitiTab === 'cabaran'
                      ? 'bg-cyan-500/25 text-cyan-100 border border-cyan-400/60 shadow-[0_0_14px_rgba(34,211,238,0.28)]'
                      : 'text-sky-100/75 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {ORIGINAL_RESOURCES.aktivitiInteraktif.cabaranGameTitle}
                </button>
              </div>
            </div>

            {aktivitiTab === 'ejen-ali' ? (
              <div className="holo-glass rounded-2xl p-4 sm:p-6 text-white space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-amber-400/15 border border-amber-400/50 flex items-center justify-center text-amber-300 shrink-0">
                      <Gamepad2 className="w-5 h-5" />
                    </div>
                    <h2 className="font-display text-lg sm:text-xl font-bold text-white">
                      {ORIGINAL_RESOURCES.aktivitiInteraktif.ejenAliGameTitle}
                    </h2>
                  </div>

                  <a
                    href={ORIGINAL_RESOURCES.aktivitiInteraktif.ejenAliGameUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-amber-400 to-yellow-300 hover:from-amber-300 hover:to-yellow-200 text-slate-950 text-sm font-display font-bold shadow-[0_0_16px_rgba(250,204,21,0.3)] transition-all min-h-[44px] whitespace-nowrap"
                  >
                    Buka Permainan Penuh
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>

                <div className="hud-frame w-full rounded-xl overflow-hidden border border-cyan-400/45 bg-[#050B1A]">
                  <iframe
                    src={ORIGINAL_RESOURCES.aktivitiInteraktif.ejenAliGameUrl}
                    title={ORIGINAL_RESOURCES.aktivitiInteraktif.ejenAliGameTitle}
                    allow="camera; microphone; autoplay; fullscreen"
                    allowFullScreen
                    className="w-full h-[640px] sm:h-[720px] lg:h-[780px] border-0"
                  />
                </div>
              </div>
            ) : (
              <div className="holo-glass rounded-2xl p-4 sm:p-6 text-white space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-cyan-500/20 border border-cyan-400/50 flex items-center justify-center text-cyan-300 shrink-0">
                      <Gamepad2 className="w-5 h-5" />
                    </div>
                    <h2 className="font-display text-lg sm:text-xl font-bold text-white">
                      {ORIGINAL_RESOURCES.aktivitiInteraktif.cabaranGameTitle}
                    </h2>
                  </div>

                  <a
                    href={ORIGINAL_RESOURCES.aktivitiInteraktif.cabaranGameEmbedUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#050B1A]/80 hover:bg-cyan-500/20 border border-cyan-400/50 text-cyan-100 text-sm font-semibold transition-all min-h-[44px] whitespace-nowrap"
                  >
                    Buka Permainan Penuh
                    <ExternalLink className="w-4 h-4 text-cyan-300" />
                  </a>
                </div>

                <div className="hud-frame w-full rounded-xl overflow-hidden border border-cyan-400/45 bg-[#050B1A]">
                  <iframe
                    src={ORIGINAL_RESOURCES.aktivitiInteraktif.cabaranGameEmbedUrl}
                    title={ORIGINAL_RESOURCES.aktivitiInteraktif.cabaranGameTitle}
                    allow="autoplay; fullscreen"
                    allowFullScreen
                    className="w-full h-[640px] sm:h-[720px] lg:h-[760px] border-0"
                  />
                </div>
              </div>
            )}
          </div>
        )}

        {/* MISI 04: KUIZ PENGUKUHAN — MATA QUIZ SYSTEM */}
        {activeMission === 'kuiz-pengukuhan' && (
          <div className="holo-glass rounded-2xl p-4 sm:p-6 text-white space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center gap-3.5">
                <div className="hud-frame w-16 h-12 rounded-xl overflow-hidden border border-cyan-400/55 bg-[#050B1A] shrink-0">
                  {!kuizImgError ? (
                    <img
                      src={MISSIONS[3].image}
                      alt={MISSIONS[3].imageAlt}
                      referrerPolicy="no-referrer"
                      onError={() => setKuizImgError(true)}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-cyan-300">
                      <HelpCircle className="w-5 h-5" />
                    </div>
                  )}
                </div>
                <div>
                  <p className="text-xs font-mono-num text-cyan-300 font-semibold">
                    MATA QUIZ SYSTEM
                  </p>
                  <h2 className="font-display text-base sm:text-lg font-bold text-white">
                    {ORIGINAL_RESOURCES.kuizPengukuhan.title}
                  </h2>
                </div>
              </div>

              <a
                href={ORIGINAL_RESOURCES.kuizPengukuhan.embedUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#050B1A]/80 hover:bg-cyan-500/20 border border-cyan-400/50 text-cyan-100 text-sm font-semibold transition-all min-h-[44px] whitespace-nowrap"
              >
                Buka Kuiz Penuh
                <ExternalLink className="w-4 h-4 text-cyan-300" />
              </a>
            </div>

            <div className="hud-frame w-full rounded-xl overflow-hidden border border-cyan-400/45 bg-[#050B1A]">
              <iframe
                src={ORIGINAL_RESOURCES.kuizPengukuhan.embedUrl}
                title={ORIGINAL_RESOURCES.kuizPengukuhan.title}
                allow="autoplay; fullscreen"
                allowFullScreen
                className="w-full h-[660px] sm:h-[740px] lg:h-[780px] border-0"
              />
            </div>
          </div>
        )}

        {/* MISI 05: REFLEKSI PEMBELAJARAN */}
        {activeMission === 'refleksi-pembelajaran' && (
          <div className="holo-glass rounded-2xl p-4 sm:p-6 text-white space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-cyan-500/20 border border-cyan-400/50 flex items-center justify-center text-cyan-300 shrink-0">
                  <MessageSquare className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs font-mono-num text-cyan-300 font-semibold">
                    MATA MISSION DEBRIEF
                  </p>
                  <h2 className="font-display text-lg sm:text-xl font-bold text-white">
                    {ORIGINAL_RESOURCES.refleksiPembelajaran.heading}
                  </h2>
                </div>
              </div>

              <a
                href={ORIGINAL_RESOURCES.refleksiPembelajaran.padletUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-amber-400 to-yellow-300 hover:from-amber-300 hover:to-yellow-200 text-slate-950 text-sm font-display font-bold shadow-[0_0_16px_rgba(250,204,21,0.3)] transition-all min-h-[44px] whitespace-nowrap"
              >
                Buka Padlet di Tab Baharu
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>

            <div className="hud-frame w-full rounded-xl overflow-hidden border border-cyan-400/45 bg-[#050B1A]">
              <iframe
                src={ORIGINAL_RESOURCES.refleksiPembelajaran.padletUrl}
                title={ORIGINAL_RESOURCES.refleksiPembelajaran.heading}
                allow="camera; microphone; geolocation; fullscreen"
                allowFullScreen
                className="w-full h-[600px] sm:h-[680px] border-0"
              />
            </div>
          </div>
        )}
      </motion.div>

      {/* Bottom Mission Progression Controls */}
      <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
        {prevMission ? (
          <button
            type="button"
            onClick={() => onNavigate(prevMission.id)}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#07152E]/85 hover:bg-cyan-500/20 border border-cyan-400/40 text-sky-100 text-sm font-semibold transition-all min-h-[48px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
          >
            <ArrowLeft className="w-4 h-4 text-cyan-300" />
            {prevMission.code}: {prevMission.navLabel}
          </button>
        ) : (
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#07152E]/85 hover:bg-cyan-500/20 border border-cyan-400/40 text-sky-100 text-sm font-semibold transition-all min-h-[48px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
          >
            <ArrowLeft className="w-4 h-4 text-cyan-300" />
            Home
          </button>
        )}

        {nextMission ? (
          <button
            type="button"
            onClick={() => onNavigate(nextMission.id)}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#0A1F3D] hover:bg-cyan-500/25 border border-cyan-400/60 text-white text-sm font-display font-bold tracking-wide shadow-[0_0_16px_rgba(6,182,212,0.25)] transition-all min-h-[48px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
          >
            Seterusnya: {nextMission.code}
            <ArrowRight className="w-4 h-4 text-cyan-300" />
          </button>
        ) : (
          <button
            type="button"
            onClick={() => onNavigate('tamat')}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-amber-400 via-yellow-300 to-orange-400 hover:from-amber-300 hover:to-yellow-200 text-slate-950 text-sm font-display font-bold tracking-wide shadow-[0_0_18px_rgba(250,204,21,0.35)] transition-all min-h-[48px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
          >
            Tamat Misi
            <ArrowRight className="w-4 h-4" />
          </button>
        )}
      </div>
    </section>
  );
}
