import React, { useEffect } from 'react';

const isTauri = () => typeof window !== 'undefined' && '__TAURI_INTERNALS__' in window;

const getWin = async () => {
  const { getCurrentWindow } = await import('@tauri-apps/api/window');
  return getCurrentWindow();
};

export const TopAppBar: React.FC = () => {

  const closeApp = async () => {
    if (isTauri()) {
      try {
        const win = await getWin();
        await win.close();
      } catch (e) {
        // Absolute fallback — should never be needed but prevents hang
        window.close();
      }
    }
  };

  const minimizeApp = async () => {
    if (isTauri()) {
      try {
        const win = await getWin();
        await win.minimize();
      } catch (e) {
        console.error('minimize failed', e);
      }
    }
  };

  const toggleMaximize = async () => {
    if (isTauri()) {
      try {
        const win = await getWin();
        const isMax = await win.isMaximized();
        isMax ? await win.unmaximize() : await win.maximize();
      } catch (e) {
        console.error('maximize failed', e);
      }
    }
  };

  // Keyboard shortcut: Alt+F4 close
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.altKey && e.key === 'F4') {
        e.preventDefault();
        closeApp();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, []);

  return (
    <header
      data-tauri-drag-region
      className="bg-black text-white font-['Space_Grotesk'] uppercase border-b border-white flex justify-between items-center w-full px-0 h-12 z-50 sticky top-0 shrink-0 select-none"
    >
      {/* LEFT: Logo + nav links */}
      <div className="flex items-center h-full pointer-events-none pl-4">
        <div className="font-black text-white pr-4 border-r border-white h-12 flex items-center mr-4 text-sm tracking-widest">
          CL_GEN_V1.0
        </div>
        <div className="hidden md:flex items-center h-full">
          <a
            onClick={() => alert('> DOCS_NOT_FOUND_IN_LOCAL_CACHE')}
            className="px-4 h-full flex items-center text-zinc-500 hover:bg-white hover:text-black cursor-pointer pointer-events-auto text-xs"
          >
            DOCS
          </a>
          <a
            onClick={() => alert('> API_ENDPOINT_OFFLINE')}
            className="px-4 h-full flex items-center text-zinc-500 hover:bg-white hover:text-black cursor-pointer pointer-events-auto text-xs"
          >
            API
          </a>
          <a
            onClick={() => alert('> SOURCE_RESTRICTED')}
            className="px-4 h-full flex items-center text-zinc-500 hover:bg-white hover:text-black cursor-pointer pointer-events-auto text-xs"
          >
            SOURCE
          </a>
        </div>
      </div>

      {/* RIGHT: search + window controls */}
      <div className="flex items-center h-full pointer-events-auto">
        {/* Search */}
        <div className="flex items-center h-full border-l border-white px-4">
          <span className="material-symbols-outlined mr-2 text-[18px]">search</span>
          <input
            className="bg-transparent border-none text-white text-xs placeholder:text-zinc-600 focus:ring-0 w-28 p-0 outline-none"
            placeholder="SEARCH..."
            type="text"
          />
        </div>

        {/* Window controls — only relevant in Tauri (no native titlebar) */}
        <div className="flex h-full border-l border-white">
          {/* Minimize */}
          <button
            onClick={minimizeApp}
            title="Minimize"
            className="px-3 h-full flex items-center justify-center hover:bg-zinc-800 transition-none cursor-pointer border-r border-white"
          >
            <span className="material-symbols-outlined text-[18px]">remove</span>
          </button>

          {/* Maximize / Restore */}
          <button
            onClick={toggleMaximize}
            title="Maximize"
            className="px-3 h-full flex items-center justify-center hover:bg-zinc-800 transition-none cursor-pointer border-r border-white"
          >
            <span className="material-symbols-outlined text-[18px]">crop_square</span>
          </button>

          {/* Close */}
          <button
            onClick={closeApp}
            title="Close  (Alt+F4)"
            className="px-3 h-full flex items-center justify-center hover:bg-red-700 hover:text-white transition-none cursor-pointer"
          >
            <span className="material-symbols-outlined text-[18px]">close</span>
          </button>
        </div>
      </div>
    </header>
  );
};
