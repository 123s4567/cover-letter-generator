import PizZip from 'pizzip';
import Docxtemplater from 'docxtemplater';

/**
 * Generates a DOCX file by replacing placeholders with data.
 * @param templateBuffer The array buffer of the DOCX template.
 * @param data Dictionary of key-value pairs to inject.
 * @returns Blob of the generated DOCX file.
 */
export const generateLetter = async (templateBuffer: ArrayBuffer, data: Record<string, any>): Promise<Blob> => {
    try {
        const zip = new PizZip(templateBuffer);
        const doc = new Docxtemplater(zip, {
            paragraphLoop: true,
            linebreaks: true,
        });

        // Set the template variables
        doc.render(data);

        // Get the zip document and generate it as a blob
        const out = doc.getZip().generate({
            type: 'blob',
            mimeType: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
        });

        return out;
    } catch (error) {
        console.error("Error generating DOCX:", error);
        throw error;
    }
};

/**
 * Generates a DOCX file as ArrayBuffer, suitable for JSZip or Node.js environments
 */
export const generateLetterBuffer = (templateBuffer: ArrayBuffer, data: Record<string, any>): Uint8Array => {
    try {
        const zip = new PizZip(templateBuffer);
        const doc = new Docxtemplater(zip, {
            paragraphLoop: true,
            linebreaks: true,
        });

        doc.render(data);

        // Get the zip document and generate it as a uint8array
        const out = doc.getZip().generate({
            type: 'uint8array',
        });

        return out;
    } catch (error) {
        console.error("Error generating DOCX buffer:", error);
        throw error;
    }
};
