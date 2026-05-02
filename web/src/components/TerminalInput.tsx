import React from 'react';

interface TerminalInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
}

export const TerminalInput: React.FC<TerminalInputProps> = ({ label, className = "", ...props }) => {
  return (
    <div className={`flex flex-col gap-2 group ${className}`}>
      <label className="font-label-caps text-[11px] text-secondary uppercase tracking-[0.15em] font-bold">
        &gt; {label}
      </label>
      <div className="relative flex items-center">
        <input 
          className="terminal-input w-full bg-transparent border-0 border-b border-zinc-700 text-white font-code text-[13px] p-2 focus:ring-0 placeholder:text-zinc-800 transition-colors" 
          {...props} 
        />
        <span className="cursor hidden bg-white w-[8px] h-[1em] absolute right-2"></span>
      </div>
    </div>
  );
};
