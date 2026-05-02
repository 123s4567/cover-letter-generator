import { useState } from 'react';
import { SideNavBar } from './components/SideNavBar';
import { TopAppBar } from './components/TopAppBar';
import { SingleMode } from './components/SingleMode';
import { BatchMode } from './components/BatchMode';
import { LogHistory } from './components/LogHistory';
import { Profile } from './components/Profile';
import { Onboarding } from './components/Onboarding';
import { useDatabase } from './hooks/useDatabase';

export default function App() {
  const [activeMode, setActiveMode] = useState('BATCH');
  const db = useDatabase();

  return (
    <div className="bg-[#000] text-primary font-body-mono min-h-screen flex flex-col md:flex-row overflow-x-hidden relative">
      {/* Background Grid Pattern */}
      <div className="fixed inset-0 pointer-events-none z-0" style={{
        backgroundSize: '40px 40px',
        backgroundImage: 'linear-gradient(to right, rgba(255, 255, 255, 0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(255, 255, 255, 0.05) 1px, transparent 1px)'
      }}></div>
      
      <SideNavBar activeMode={activeMode} setMode={setActiveMode} />
      
      <div className="flex-1 flex flex-col md:ml-64 min-h-screen z-10 bg-black/80">
        <TopAppBar />
        
        <main className="flex-1 flex w-full">
          {!db.isLoaded ? null : !db.profile.isInitialized ? (
            <Onboarding initialProfile={db.profile} onSave={db.saveProfile} />
          ) : (
            <>
              {activeMode === 'SINGLE' && <SingleMode addHistory={db.addHistory} />}
              {activeMode === 'BATCH' && <BatchMode addHistory={db.addHistory} />}
              {activeMode === 'HISTORY' && <LogHistory history={db.history} clearHistory={db.clearHistory} />}
              {activeMode === 'PROFILE' && <Profile profile={db.profile} saveProfile={db.saveProfile} />}
              {activeMode !== 'SINGLE' && activeMode !== 'BATCH' && activeMode !== 'HISTORY' && activeMode !== 'PROFILE' && (
                <div className="flex items-center justify-center w-full h-full text-white pt-24">
                  <h1 className="text-2xl font-bold font-code tracking-widest text-zinc-600 animate-pulse">&gt; MODULE_NOT_LOADED</h1>
                </div>
              )}
            </>
          )}
        </main>
      </div>
    </div>
  );
}
