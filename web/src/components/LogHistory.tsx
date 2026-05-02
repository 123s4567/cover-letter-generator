import React from 'react';
import type { GenerationHistory } from '../hooks/useDatabase';

interface LogHistoryProps {
  history: GenerationHistory[];
  clearHistory: () => void;
}

export const LogHistory: React.FC<LogHistoryProps> = ({ history, clearHistory }) => {
  return (
    <div className="w-full max-w-5xl flex flex-col gap-8 relative mx-auto mt-8 pb-12 px-4 animate-fade-in">
      <div className="flex justify-between items-end border-b border-white pb-4">
        <div>
          <h1 className="text-[48px] font-bold text-white leading-tight uppercase tracking-tight">Log History</h1>
          <p className="font-code text-[13px] text-secondary mt-2">&gt; SYS_AUDIT_LOGS</p>
        </div>
        <button 
           onClick={clearHistory}
           className="border border-white px-4 py-2 text-[11px] font-bold hover:bg-white hover:text-black transition-colors uppercase text-white"
        >
          CLEAR_LOGS
        </button>
      </div>

      <div className="overflow-x-auto w-full">
        {history.length === 0 ? (
          <div className="flex flex-col items-center justify-center p-12 border border-dashed border-zinc-700 bg-surface-container-low">
            <span className="material-symbols-outlined text-zinc-600 mb-4" style={{ fontSize: 48 }}>history</span>
            <span className="font-code text-[13px] text-zinc-500 uppercase">&gt; NO_ARCHIVES_FOUND_IN_LOCAL_STORAGE</span>
          </div>
        ) : (
          <table className="w-full text-left font-code text-[12px] text-white border-collapse">
            <thead>
              <tr className="border-b border-zinc-700 bg-surface-container-low">
                <th className="p-4 font-bold text-secondary uppercase tracking-widest">ID</th>
                <th className="p-4 font-bold text-secondary uppercase tracking-widest">TIMESTAMP</th>
                <th className="p-4 font-bold text-secondary uppercase tracking-widest">MODE</th>
                <th className="p-4 font-bold text-secondary uppercase tracking-widest">TARGET / COUNT</th>
                <th className="p-4 font-bold text-secondary uppercase tracking-widest">STATUS</th>
              </tr>
            </thead>
            <tbody>
              {history.map((entry) => (
                <tr key={entry.id} className="border-b border-zinc-800 hover:bg-zinc-900 transition-colors">
                  <td className="p-4 text-zinc-500">{entry.id}</td>
                  <td className="p-4">{new Date(entry.date).toLocaleString()}</td>
                  <td className="p-4">
                    <span className={`px-2 py-1 bg-white text-black font-bold text-[10px]`}>
                      {entry.mode}
                    </span>
                  </td>
                  <td className="p-4 text-zinc-400">
                    {entry.mode === 'SINGLE' ? entry.target : `${entry.count} DOCUMENTS`}
                  </td>
                  <td className="p-4">
                    <span className={`flex items-center gap-2 ${entry.status === 'SUCCESS' ? 'text-green-500' : 'text-red-500'}`}>
                      <span className="w-2 h-2 rounded-full bg-current"></span>
                      {entry.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};
