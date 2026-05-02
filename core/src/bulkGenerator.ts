import JSZip from 'jszip';
import { generateLetterBuffer } from './docxEngine';
import type { ParsedCsvData } from './csvParser';

export interface BulkProgress {
    total: number;
    completed: number;
    failed: number;
}

/**
 * Generates multiple DOCX files from a template and a list of data rows, and zips them.
 * @param templateBuffer The ArrayBuffer of the DOCX template
 * @param parsedCsv The parsed CSV data
 * @param onProgress Callback to track progress for the UI
 * @returns A Blob representing the final ZIP archive
 */
export const generateBulkLetters = async (
    templateBuffer: ArrayBuffer,
    parsedCsv: ParsedCsvData,
    onProgress?: (progress: BulkProgress) => void
): Promise<Blob> => {
    const zip = new JSZip();
    const rows = parsedCsv.data;
    const progress: BulkProgress = { total: rows.length, completed: 0, failed: 0 };

    for (let i = 0; i < rows.length; i++) {
        const rowData = rows[i];
        if (!rowData) continue;
        
        try {
            // Generate the docx as a Uint8Array
            const letterBuffer = generateLetterBuffer(templateBuffer, rowData);
            
            // Name the file based on the company or row index
            // Try to find a 'College Name', 'Company', 'Institution', or 'Name' field, else use index
            const companyName = rowData['College Name'] || rowData['Company'] || rowData['Institution'] || rowData['Name'] || `Letter_${i+1}`;
            const safeName = String(companyName).replace(/[^a-z0-9]/gi, '_').toLowerCase();
            const fileName = `CoverLetter_${safeName}.docx`;
            
            // Add to zip
            zip.file(fileName, letterBuffer);
            progress.completed++;
        } catch (error) {
            console.error(`Failed to generate letter for row ${i}`, error);
            progress.failed++;
        }

        if (onProgress) {
            onProgress({ ...progress });
        }
    }

    // Generate the final zip file
    const zipBlob = await zip.generateAsync({ type: 'blob' });
    return zipBlob;
};
