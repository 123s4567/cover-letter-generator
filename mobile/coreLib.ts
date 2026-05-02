/**
 * Inlined core library for EAS cloud builds.
 * Mirrors: core/src/docxEngine.ts + csvParser.ts + bulkGenerator.ts
 */
import PizZip from 'pizzip';
import Docxtemplater from 'docxtemplater';
import Papa from 'papaparse';
import JSZip from 'jszip';

export interface ParsedCsvData {
    data: Record<string, string>[];
    errors: any[];
}

export interface BulkProgress {
    total: number;
    completed: number;
    failed: number;
}

export const generateLetter = async (templateBuffer: ArrayBuffer, data: Record<string, any>): Promise<Uint8Array> => {
    const zip = new PizZip(templateBuffer);
    const doc = new Docxtemplater(zip, { paragraphLoop: true, linebreaks: true });
    doc.render(data);
    return doc.getZip().generate({
        type: 'uint8array',
    });
};

export const generateLetterBuffer = (templateBuffer: ArrayBuffer, data: Record<string, any>): Uint8Array => {
    const zip = new PizZip(templateBuffer);
    const doc = new Docxtemplater(zip, { paragraphLoop: true, linebreaks: true });
    doc.render(data);
    return doc.getZip().generate({ type: 'uint8array' });
};

export const parseCsv = (csvFile: any): Promise<ParsedCsvData> => {
    return new Promise((resolve, reject) => {
        Papa.parse(csvFile, {
            header: true,
            skipEmptyLines: true,
            complete: (results: any) => resolve({ data: results.data, errors: results.errors }),
            error: (error: Error) => reject(error),
        });
    });
};

export const generateBulkLetters = async (
    templateBuffer: ArrayBuffer,
    parsedCsv: ParsedCsvData,
    onProgress?: (progress: BulkProgress) => void
): Promise<Uint8Array> => {
    const zip = new JSZip();
    const rows = parsedCsv.data;
    const progress: BulkProgress = { total: rows.length, completed: 0, failed: 0 };

    for (let i = 0; i < rows.length; i++) {
        const rowData = rows[i];
        if (!rowData) continue;
        try {
            const letterBuffer = generateLetterBuffer(templateBuffer, rowData);
            const companyName = rowData['College Name'] || rowData['Company'] || rowData['Institution'] || rowData['Name'] || `Letter_${i + 1}`;
            const safeName = String(companyName).replace(/[^a-z0-9]/gi, '_').toLowerCase();
            zip.file(`CoverLetter_${safeName}.docx`, letterBuffer);
            progress.completed++;
        } catch {
            progress.failed++;
        }
        if (onProgress) onProgress({ ...progress });
    }

    return zip.generateAsync({ type: 'uint8array' });
};
