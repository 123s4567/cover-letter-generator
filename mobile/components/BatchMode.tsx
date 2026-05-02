import React, { useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, ScrollView } from 'react-native';
import * as DocumentPicker from 'expo-document-picker';
import * as FileSystem from 'expo-file-system/legacy';
import { EncodingType, documentDirectory } from 'expo-file-system/legacy';
import * as Sharing from 'expo-sharing';
import { parseCsv, generateBulkLetters } from '../coreLib';
import type { ParsedCsvData } from '../coreLib';
import { Shield, FileUp } from 'lucide-react-native';
import type { GenerationHistory } from '../hooks/useDatabase';

interface BatchModeProps {
  addLog: (log: string) => void;
  addHistory?: (entry: Omit<GenerationHistory, 'id' | 'date'>) => void;
}

export const BatchMode: React.FC<BatchModeProps> = ({ addLog, addHistory }) => {
  const [templateUri, setTemplateUri] = useState<string | null>(null);
  const [templateName, setTemplateName] = useState<string | null>(null);
  const [csvUri, setCsvUri] = useState<string | null>(null);
  const [csvName, setCsvName] = useState<string | null>(null);
  const [parsedData, setParsedData] = useState<ParsedCsvData | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);

  const pickTemplate = async () => {
    try {
      const res = await DocumentPicker.getDocumentAsync({
        type: ['application/vnd.openxmlformats-officedocument.wordprocessingml.document', '*/*'],
      });
      if (!res.canceled && res.assets[0]) {
        setTemplateUri(res.assets[0].uri);
        setTemplateName(res.assets[0].name);
        addLog(`[MOUNTED] ${res.assets[0].name}`);
      }
    } catch (e) {
      addLog(`[ERROR] TEMPLATE PICK FAILED`);
    }
  };

  const pickCsv = async () => {
    try {
      const res = await DocumentPicker.getDocumentAsync({
        type: ['text/csv', '*/*'],
      });
      if (!res.canceled && res.assets[0]) {
        setCsvUri(res.assets[0].uri);
        setCsvName(res.assets[0].name);
        addLog(`[MOUNTED] ${res.assets[0].name}`);
        
        const fileString = await FileSystem.readAsStringAsync(res.assets[0].uri);
        const parsed = await parseCsv(fileString);
        setParsedData(parsed);
        addLog(`PARSED ${parsed.data.length} ROWS.`);
      }
    } catch (e) {
      addLog(`[ERROR] DATA PICK FAILED: ${e}`);
    }
  };

  const executeBatch = async () => {
    if (!templateUri) return addLog('[ERROR] MISSING TEMPLATE');
    if (!parsedData) return addLog('[ERROR] MISSING DATA.CSV');
    
    setIsGenerating(true);
    addLog(`INITIATING BATCH GENERATION...`);
    try {
      const base64 = await FileSystem.readAsStringAsync(templateUri, { encoding: EncodingType.Base64 });
      const arrayBuffer = Buffer.from(base64, 'base64').buffer;
      
      const zipUint8 = await generateBulkLetters(arrayBuffer, parsedData, (progress) => {
        if (progress.completed % 10 === 0 && progress.completed > 0) {
            addLog(`GENERATED ${progress.completed} / ${progress.total}...`);
        }
      });
      
      addLog('ARCHIVING COMPLETE. SAVING TO DEVICE...');
      
      const base64Zip = Buffer.from(zipUint8).toString('base64');
      const fileUri = documentDirectory + 'Batch_Cover_Letters.zip';
      await FileSystem.writeAsStringAsync(fileUri, base64Zip, { encoding: EncodingType.Base64 });
      
      addLog('[SYS_EVENT] ARCHIVE SAVED.');
      
      if (await Sharing.isAvailableAsync()) {
        await Sharing.shareAsync(fileUri);
        addLog('[SYS_EVENT] SHARE SHEET OPENED.');
      }
      
      if (addHistory && parsedData) {
         addHistory({
            mode: 'BATCH',
            target: 'N/A',
            count: parsedData.data.length,
            status: 'SUCCESS'
         });
      }
      
    } catch (err) {
      if (addHistory && parsedData) {
         addHistory({
            mode: 'BATCH',
            target: 'N/A',
            count: parsedData.data.length,
            status: 'FAILED'
         });
      }
      addLog(`[ERROR] GENERATION FAILED: ${err}`);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <TouchableOpacity style={styles.dropZone} onPress={pickTemplate}>
          <FileUp color="#e5e2e1" size={40} />
          <Text style={styles.dropZoneText}>{templateName ? `[${templateName.toUpperCase()}]` : '[UPLOAD TEMPLATE.DOCX]'}</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.dropZone} onPress={pickCsv}>
          <FileUp color="#e5e2e1" size={40} />
          <Text style={styles.dropZoneText}>{csvName ? `[${csvName.toUpperCase()}]` : '[UPLOAD DATA.CSV]'}</Text>
        </TouchableOpacity>

        <View style={styles.securityBadge}>
          <Shield color="#000" size={16} />
          <Text style={styles.securityText}>100% LOCAL PROCESSING</Text>
        </View>

        <TouchableOpacity style={[styles.button, isGenerating && styles.buttonDisabled]} onPress={executeBatch} disabled={isGenerating}>
          <Text style={styles.buttonText}>{isGenerating ? 'PROCESSING...' : 'EXECUTE BATCH'}</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { flex: 1, padding: 20, gap: 20 },
  dropZone: { 
    borderWidth: 1, borderColor: '#353535', borderStyle: 'dashed', 
    backgroundColor: '#0e0e0e', padding: 30, alignItems: 'center', justifyContent: 'center' 
  },
  dropZoneText: { color: '#e5e2e1', fontFamily: 'SpaceMono', marginTop: 10, fontSize: 12, textAlign: 'center' },
  securityBadge: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#e5e2e1', padding: 10, alignSelf: 'flex-start' },
  securityText: { color: '#000', fontFamily: 'SpaceMono', fontWeight: 'bold', fontSize: 12, marginLeft: 8 },
  button: { backgroundColor: '#fff', padding: 16, alignItems: 'center' },
  buttonDisabled: { opacity: 0.5 },
  buttonText: { color: '#000', fontFamily: 'SpaceMono', fontWeight: 'bold', fontSize: 18 },
});
