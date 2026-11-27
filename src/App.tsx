/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { MissionWorkspace } from './components/MissionWorkspace';
import { OpeningView } from './components/OpeningView';
import { TopBar } from './components/TopBar';
import { MissionId } from './data/siteContent';
import { playClickTone, playUnlockTone } from './utils/soundFx';

const STORAGE_KEY = 'misi_kata_adjektif_progress_v1';

export default function App() {
  const [activeView, setActiveView] = useState<MissionId>('home');
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [completedMissions, setCompletedMissions] = useState<Record<string, boolean>>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(completedMissions));
    } catch {
      // Ignore storage quota errors
    }
  }, [completedMissions]);

  const handleNavigate = (view: MissionId) => {
    playClickTone(soundEnabled);
    setActiveView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleStartMission = () => {
    playUnlockTone(soundEnabled);
    if (activeView === 'home') {
      const hub = document.getElementById('pusat-misi');
      if (hub) {
        hub.scrollIntoView({ behavior: 'smooth', block: 'start' });
        return;
      }
    }
    setActiveView('home');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleToggleComplete = (missionId: string) => {
    setCompletedMissions((prev) => {
      const nextValue = !prev[missionId];
      if (nextValue) {
        playUnlockTone(soundEnabled);
      } else {
        playClickTone(soundEnabled);
      }
      return { ...prev, [missionId]: nextValue };
    });
  };

  return (
    <div className="min-h-screen flex flex-col mata-command-canvas text-white">
      <TopBar
        activeView={activeView}
        onNavigate={handleNavigate}
        onStartMission={handleStartMission}
      />

      <main className="flex-1">
        {activeView === 'home' ? (
          <OpeningView
            completedMissions={completedMissions}
            soundEnabled={soundEnabled}
            onToggleSound={() => setSoundEnabled((prev) => !prev)}
            onSelectMission={handleNavigate}
            onStartMissionFlow={handleStartMission}
          />
        ) : (
          <MissionWorkspace
            activeMission={activeView}
            completedMissions={completedMissions}
            onNavigate={handleNavigate}
            onToggleComplete={handleToggleComplete}
          />
        )}
      </main>

      <Footer onNavigate={handleNavigate} />
    </div>
  );
}
