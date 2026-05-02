import React from 'react';

interface ConsoleOutputProps {
  logs: string[];
}

export const ConsoleOutput: React.FC<ConsoleOutputProps> = ({ logs }) => {
  return (
    <aside className="w-full h-full flex flex-col bg-surface-container-lowest relative border-l border-surface-variant">
      {/* Header Bar */}
      <div className="h-12 border-b border-surface-variant flex items-center px-4 justify-between bg-surface-container-low shrink-0">
        <h2 className="font-label-caps text-[11px] tracking-[0.15em] font-bold uppercase">System Console //</h2>
        <span className="font-code text-[13px] flex items-center text-on-surface">
          <span className="w-2 h-2 bg-on-surface mr-2 block"></span>
          ACTIVE
        </span>
      </div>
      
      {/* Terminal Output Area */}
      <div className="flex-1 p-6 font-code text-[13px] overflow-y-auto flex flex-col gap-2 text-on-surface-variant break-words">
        {logs.map((log, idx) => (
          <div key={idx} className={idx === logs.length - 1 ? "text-on-surface" : ""}>
            &gt; {log}
          </div>
        ))}
        <div className="mt-4 flex items-center text-on-surface">
          &gt; READY FOR EXECUTION <span className="cursor-blink ml-2"></span>
        </div>
      </div>
    </aside>
  );
};
