import React from 'react';

interface SideNavBarProps {
  activeMode: string;
  setMode: (mode: string) => void;
}

export const SideNavBar: React.FC<SideNavBarProps> = ({ activeMode, setMode }) => {
  const links = [
    { id: 'SINGLE', label: 'SINGLE_MODE', icon: 'description' },
    { id: 'BATCH', label: 'BATCH_MODE', icon: 'layers' },
    { id: 'HISTORY', label: 'LOG_HISTORY', icon: 'history' },
    { id: 'PROFILE', label: 'PROFILE', icon: 'terminal' },
  ];

  return (
    <nav className="bg-black text-white font-['Space_Grotesk'] tracking-tighter uppercase text-xs h-screen w-64 border-r border-white hidden md:flex flex-col flex-shrink-0 z-40 fixed left-0 top-0">
      <div className="p-4 border-b border-white">
        <div className="text-xl font-bold tracking-widest text-white border-b-2 border-white mb-4 pb-2">CL_GEN_v1.0</div>
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-white text-black flex items-center justify-center font-bold">OP</div>
          <div>
            <div className="text-[10px]">OPERATOR_01</div>
            <div className="text-[8px] text-zinc-400">STATUS: LOCAL_ONLY</div>
          </div>
        </div>
        <button className="mt-6 w-full bg-white text-black py-2 font-bold hover:invert transition-none active:scale-95 cursor-pointer" onClick={() => setMode('SINGLE')}>
          NEW_GEN
        </button>
      </div>
      <div className="flex-1 overflow-y-auto py-4">
        {links.map((link) => (
          <a
            key={link.id}
            className={`flex items-center px-4 py-2 hover:invert transition-none active:scale-95 cursor-pointer ${activeMode === link.id ? 'bg-white text-black font-bold' : 'text-white hover:bg-zinc-900'}`}
            onClick={() => setMode(link.id)}
          >
            <span className="material-symbols-outlined mr-3 text-lg" style={{ fontVariationSettings: "'FILL' 0" }}>{link.icon}</span>
            {link.label}
          </a>
        ))}
      </div>
    </nav>
  );
};
