import React, { useState, useRef } from 'react';
import { TerminalInput } from './TerminalInput';
import { generateLetter } from 'core';

import type { GenerationHistory } from '../hooks/useDatabase';

interface SingleModeProps {
  addHistory?: (entry: Omit<GenerationHistory, 'id' | 'date'>) => void;
}

export const SingleMode: React.FC<SingleModeProps> = ({ addHistory }) => {
  const [formData, setFormData] = useState({
    targetName: '',
    targetCompany: '',
    linkedin: '',
    roleTitle: '',
    description: ''
  });
  const [templateFile, setTemplateFile] = useState<File | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isGenerating, setIsGenerating] = useState(false);

  const handleGenerate = async () => {
    if (!templateFile) return alert('Please select a template .docx first');
    setIsGenerating(true);
    try {
        const buffer = await templateFile.arrayBuffer();
        const blob = await generateLetter(buffer, formData);
        
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `Cover_Letter_${formData.targetCompany.replace(/\s+/g, '_') || 'Generated'}.docx`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        
        if (addHistory) {
          addHistory({
            mode: 'SINGLE',
            target: formData.targetCompany || 'UNKNOWN_TARGET',
            count: 1,
            status: 'SUCCESS'
          });
        }
    } catch (e) {
        if (addHistory) {
          addHistory({
            mode: 'SINGLE',
            target: formData.targetCompany || 'UNKNOWN_TARGET',
            count: 1,
            status: 'FAILED'
          });
        }
        alert('Failed to generate document');
    } finally {
        setIsGenerating(false);
    }
  };

  return (
    <div className="w-full max-w-3xl flex flex-col gap-8 relative mx-auto mt-8 pb-12 px-4">
      {/* Crosshairs & Grid Overlays */}
      <div className="absolute top-0 left-0 w-4 h-4 border-t border-l border-white -translate-x-2 -translate-y-2"></div>
      <div className="absolute top-0 right-0 w-4 h-4 border-t border-r border-white translate-x-2 -translate-y-2"></div>
      
      {/* Header Section */}
      <div className="flex justify-between items-end border-b border-white pb-4">
        <div>
          <h1 className="text-[48px] font-bold text-white leading-tight uppercase tracking-tight">Single Mode</h1>
          <p className="font-code text-[13px] text-secondary mt-2">&gt; INIT_MANUAL_DATA_ENTRY</p>
        </div>
        {/* Privacy Shield Badge */}
        <div className="flex items-center gap-2 border border-white px-3 py-1 relative group bg-surface-container-low hidden md:flex">
          <div className="absolute inset-0 border border-white opacity-0 group-hover:opacity-100 group-hover:animate-ping transition-all"></div>
          <span className="material-symbols-outlined text-white" style={{ fontVariationSettings: "'FILL' 1" }}>security</span>
          <div className="flex flex-col">
            <span className="font-bold text-[11px] text-white tracking-[0.15em] uppercase">100% LOCAL</span>
            <span className="font-code text-[8px] text-secondary">PRIVATE PROCESSING</span>
          </div>
        </div>
      </div>
      
      {/* Template Upload */}
      <div className="flex justify-between items-center bg-surface-container-low border border-zinc-700 p-4">
        <div className="flex flex-col">
            <span className="font-bold text-[11px] text-secondary uppercase tracking-[0.15em]">&gt; TEMPLATE.DOCX</span>
            <span className="font-code text-[13px] text-white mt-1">{templateFile ? templateFile.name : 'NO TEMPLATE SELECTED'}</span>
        </div>
        <input type="file" accept=".docx" className="hidden" ref={fileInputRef} onChange={(e) => setTemplateFile(e.target.files?.[0] || null)} />
        <button type="button" onClick={() => fileInputRef.current?.click()} className="border border-white px-4 py-2 text-[11px] font-bold hover:bg-white hover:text-black transition-colors uppercase">
            MOUNT TEMPLATE
        </button>
      </div>

      <form className="flex flex-col gap-12" onSubmit={(e) => e.preventDefault()}>
        {/* Section 01 */}
        <div className="relative pl-8 border-l border-white">
          <div className="absolute -left-[5px] top-0 w-[9px] h-[9px] bg-black border border-white"></div>
          <h2 className="text-[24px] font-bold text-white mb-6 uppercase flex items-center gap-2 tracking-wide">
            <span className="text-zinc-600">01.</span> RECIPIENT_DATA
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <TerminalInput label="TARGET_NAME" placeholder="_ENTER_FULL_NAME" value={formData.targetName} onChange={e => setFormData({...formData, targetName: e.target.value})} />
            <TerminalInput label="TARGET_COMPANY" placeholder="_ENTER_ORGANIZATION" value={formData.targetCompany} onChange={e => setFormData({...formData, targetCompany: e.target.value})} />
            <TerminalInput label="TARGET_LINKEDIN_URL (OPTIONAL)" placeholder="HTTPS://WWW.LINKEDIN.COM/IN/USER_ID" className="md:col-span-2" value={formData.linkedin} onChange={e => setFormData({...formData, linkedin: e.target.value})} />
          </div>
        </div>

        {/* Section 02 */}
        <div className="relative pl-8 border-l border-white">
          <div className="absolute -left-[5px] top-0 w-[9px] h-[9px] bg-black border border-white"></div>
          <h2 className="text-[24px] font-bold text-white mb-6 uppercase flex items-center gap-2 tracking-wide">
            <span className="text-zinc-600">02.</span> POSITION_DETAILS
          </h2>
          <div className="grid grid-cols-1 gap-6">
            <TerminalInput label="ROLE_TITLE" placeholder="_ENTER_JOB_TITLE" value={formData.roleTitle} onChange={e => setFormData({...formData, roleTitle: e.target.value})} />
            <div className="flex flex-col gap-2 group">
              <label className="font-bold text-[11px] text-secondary uppercase tracking-[0.15em]">&gt; ROLE_DESCRIPTION_RAW</label>
              <div className="relative p-2 border border-zinc-700 focus-within:border-white transition-colors bg-surface-container-low min-h-[120px]">
                <textarea 
                  className="terminal-input w-full h-full bg-transparent border-none text-white font-code text-[13px] p-0 focus:ring-0 resize-none placeholder:text-zinc-800" 
                  placeholder="// PASTE JOB DESCRIPTION HERE..."
                  value={formData.description}
                  onChange={e => setFormData({...formData, description: e.target.value})}
                ></textarea>
              </div>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="pt-8 border-t border-white mt-8 flex flex-col md:flex-row gap-4 items-center justify-between">
          <div className="font-code text-[10px] text-zinc-500 flex flex-col">
            <span>SYS_CHECK: OK</span>
            <span>MEM_ALLOC: 24MB</span>
          </div>
          <button 
             onClick={handleGenerate}
             disabled={isGenerating}
             className="w-full md:w-auto bg-white text-black text-[11px] px-8 py-4 uppercase font-bold hover:invert transition-none active:scale-95 flex items-center justify-center gap-2 group relative cursor-pointer disabled:opacity-50"
          >
            <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>bolt</span>
            {isGenerating ? 'GENERATING...' : 'GENERATE_SINGLE'}
            <div className="absolute inset-0 border-2 border-white translate-x-1 translate-y-1 -z-10 group-hover:translate-x-0 group-hover:translate-y-0 transition-all"></div>
          </button>
        </div>
      </form>
    </div>
  );
};
