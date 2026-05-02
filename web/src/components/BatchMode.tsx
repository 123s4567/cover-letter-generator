import React, { useState } from 'react';
import { CrosshairContainer } from './CrosshairContainer';
import { ConsoleOutput } from './ConsoleOutput';
import { parseCsv, generateBulkLetters } from 'core';
import type { ParsedCsvData } from 'core';

import type { GenerationHistory } from '../hooks/useDatabase';

// Check if running in Tauri
const isTauri = () => typeof window !== 'undefined' && '__TAURI_INTERNALS__' in window;

interface BatchModeProps {
  addHistory?: (entry: Omit<GenerationHistory, 'id' | 'date'>) => void;
}

export const BatchMode: React.FC<BatchModeProps> = ({ addHistory }) => {
  const [logs, setLogs] = useState<string[]>(['> INIT BATCH_MODE ... OK', '> SECURE_LOCAL_ENV ... VERIFIED', '> AWAITING I/O ...']);
  const [templateFile, setTemplateFile] = useState<File | null>(null);
  const [csvFile, setCsvFile] = useState<File | null>(null);
  const [parsedData, setParsedData] = useState<ParsedCsvData | null>(null);

  const addLog = (log: string) => setLogs(prev => [...prev, log]);

  const handleTemplateUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setTemplateFile(e.target.files[0]);
      addLog(`[SYS_EVENT] TEMPLATE.DOCX MOUNTED: ${e.target.files[0].name}`);
    }
  };

  const handleCsvUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setCsvFile(file);
      addLog(`[SYS_EVENT] DATA.CSV MOUNTED: ${file.name}`);
      try {
        const parsed = await parseCsv(file);
        setParsedData(parsed);
        addLog(`PARSING CSV HEADERS ... OK. FOUND ${parsed.data.length} ROWS.`);
      } catch (err) {
        addLog(`[ERROR] FAILED TO PARSE CSV.`);
      }
    }
  };

  const handleExecute = async () => {
    if (!templateFile) return addLog('[ERROR] MISSING TEMPLATE');
    if (!parsedData) return addLog('[ERROR] MISSING DATA.CSV');
    
    addLog(`INITIATING BATCH GENERATION FOR ${parsedData.data.length} RECORDS...`);
    
    try {
      const arrayBuffer = await templateFile.arrayBuffer();
      const zipBlob = await generateBulkLetters(arrayBuffer, parsedData, (progress) => {
        if (progress.completed % 10 === 0 && progress.completed > 0) {
            addLog(`GENERATED ${progress.completed} / ${progress.total}...`);
        }
      });
      
      addLog('BATCH GENERATION COMPLETE. ARCHIVING...');
      
      if (isTauri()) {
        try {
            // Use dynamic imports to avoid breaking web build
            const { save } = await import('@tauri-apps/plugin-dialog');
            const { writeFile } = await import('@tauri-apps/plugin-fs');
            
            const filePath = await save({
              filters: [{
                name: 'Zip Archive',
                extensions: ['zip']
              }],
              defaultPath: 'Batch_Cover_Letters.zip'
            });
            
            if (filePath) {
               const arrayBuffer = await zipBlob.arrayBuffer();
               await writeFile(filePath, new Uint8Array(arrayBuffer));
               addLog(`[SYS_EVENT] ARCHIVE SAVED TO NATIVE FS.`);
            } else {
               addLog(`[SYS_EVENT] SAVE CANCELLED BY OPERATOR.`);
            }
        } catch (e) {
             addLog(`[ERROR] NATIVE FS WRITE FAILED. FALLING BACK TO BROWSER...`);
             fallbackDownload(zipBlob);
        }
      } else {
         fallbackDownload(zipBlob);
      }
      
      if (addHistory) {
          addHistory({
             mode: 'BATCH',
             target: 'N/A',
             count: parsedData.data.length,
             status: 'SUCCESS'
          });
      }
    } catch (err) {
      addHistory && addHistory({
         mode: 'BATCH',
         target: 'N/A',
         count: parsedData.data.length,
         status: 'FAILED'
      });
      addLog(`[ERROR] GENERATION FAILED: ${err}`);
    }
  };

  const fallbackDownload = (zipBlob: Blob) => {
      const url = URL.createObjectURL(zipBlob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'Batch_Cover_Letters.zip';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      addLog('[SYS_EVENT] ARCHIVE DOWNLOADED VIA BROWSER.');
  };

  return (
    <div className="flex flex-1 w-full border-b border-surface-variant overflow-hidden flex-col lg:flex-row">
      <section className="w-full lg:w-2/3 border-b lg:border-b-0 lg:border-r border-surface-variant flex flex-col relative bg-surface overflow-y-auto min-h-[500px]">
        <div className="h-12 border-b border-surface-variant flex items-center px-4 justify-between bg-surface-container-lowest shrink-0">
          <h2 className="font-bold text-[11px] tracking-[0.15em] uppercase">Input Configuration //</h2>
          <div className="font-code text-[13px] text-on-surface-variant">VOL_01</div>
        </div>

        <div className="flex-1 flex flex-col p-8 gap-8 relative">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 flex-1">
            <CrosshairContainer>
              <label className="cursor-pointer flex flex-col items-center justify-center w-full h-full">
                <input type="file" accept=".docx" className="hidden" onChange={handleTemplateUpload} />
                <span className="material-symbols-outlined text-[64px] text-on-surface-variant group-hover:text-on-surface mb-6">draft</span>
                <span className="font-code text-[13px] text-on-surface-variant group-hover:text-on-surface text-center">
                  {templateFile ? templateFile.name : '[UPLOAD TEMPLATE.DOCX]'}
                </span>
                <div className="mt-4 border-t border-surface-variant pt-2 w-full text-center">
                  <span className="font-bold text-[11px] text-on-surface-variant opacity-50">MAX_SIZE: 5MB</span>
                </div>
              </label>
            </CrosshairContainer>

            <CrosshairContainer>
              <label className="cursor-pointer flex flex-col items-center justify-center w-full h-full">
                <input type="file" accept=".csv" className="hidden" onChange={handleCsvUpload} />
                <span className="material-symbols-outlined text-[64px] text-on-surface-variant group-hover:text-on-surface mb-6">dataset</span>
                <span className="font-code text-[13px] text-on-surface-variant group-hover:text-on-surface text-center">
                  {csvFile ? csvFile.name : '[UPLOAD DATA.CSV]'}
                </span>
                <div className="mt-4 border-t border-surface-variant pt-2 w-full text-center">
                  <span className="font-bold text-[11px] text-on-surface-variant opacity-50">REQ_HEADERS: ANY</span>
                </div>
              </label>
            </CrosshairContainer>
          </div>

          <div className="flex justify-between items-end border-t border-surface-variant pt-8 flex-col sm:flex-row gap-4 sm:gap-0">
            <div className="flex items-center border border-on-surface px-4 py-2 bg-surface-container-lowest self-start sm:self-auto">
              <span className="material-symbols-outlined text-on-surface mr-2 animate-[pulse_2s_ease-in-out_infinite]">shield_locked</span>
              <span className="font-bold text-[11px] tracking-[0.15em] text-on-surface uppercase">100% Local &amp; Private</span>
            </div>
            <button 
              onClick={handleExecute}
              className="bg-surface-container-lowest text-on-surface border border-on-surface text-[24px] font-bold uppercase px-12 py-4 hover:bg-on-surface hover:text-surface-container-lowest transition-none focus:outline-none cursor-pointer w-full sm:w-auto"
            >
              EXECUTE BATCH
            </button>
          </div>
        </div>
      </section>

      <section className="w-full lg:w-1/3 flex flex-col min-h-[300px]">
         <ConsoleOutput logs={logs} />
      </section>
    </div>
  );
};
