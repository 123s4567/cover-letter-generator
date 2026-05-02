import Papa from 'papaparse';

export interface ParsedCsvData {
    data: Record<string, string>[];
    errors: Papa.ParseError[];
}

/**
 * Parses a CSV string or File into an array of objects.
 * @param csvFile The CSV File or string to parse
 * @returns Parsed data array and any errors
 */
export const parseCsv = (csvFile: File | string): Promise<ParsedCsvData> => {
    return new Promise((resolve, reject) => {
        Papa.parse<Record<string, string>>(csvFile as any, {
            header: true,
            skipEmptyLines: true,
            complete: (results) => {
                resolve({
                    data: results.data,
                    errors: results.errors,
                });
            },
            error: (error: Error) => {
                reject(error);
            }
        });
    });
};
