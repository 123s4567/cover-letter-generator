import React, { useState } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, ScrollView, Alert } from 'react-native';
import * as DocumentPicker from 'expo-document-picker';
import * as FileSystem from 'expo-file-system/legacy';
import { EncodingType, documentDirectory } from 'expo-file-system/legacy';
import * as Sharing from 'expo-sharing';
import { TerminalInput } from './TerminalInput';
import { generateLetter } from '../coreLib';
import { Shield, FileUp, Bolt } from 'lucide-react-native';
import type { GenerationHistory } from '../hooks/useDatabase';

interface SingleModeProps {
  addLog: (log: string) => void;
  addHistory?: (entry: Omit<GenerationHistory, 'id' | 'date'>) => void;
}

export const SingleMode: React.FC<SingleModeProps> = ({ addLog, addHistory }) => {
  const [formData, setFormData] = useState({
    targetName: '',
    targetCompany: '',
    linkedin: '',
    roleTitle: '',
    description: ''
  });
  const [templateUri, setTemplateUri] = useState<string | null>(null);
  const [templateName, setTemplateName] = useState<string | null>(null);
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

  const handleGenerate = async () => {
    if (!templateUri) {
      Alert.alert('Error', 'Please select a template .docx first');
      return;
    }
    
    setIsGenerating(true);
    addLog('INITIATING SINGLE GENERATION...');
    
    try {
      // Read template as base64 then convert to ArrayBuffer
      const base64 = await FileSystem.readAsStringAsync(templateUri, { encoding: EncodingType.Base64 });
      const arrayBuffer = Buffer.from(base64, 'base64').buffer;
      
      const letterUint8 = await generateLetter(arrayBuffer, formData);
      
      const base64Doc = Buffer.from(letterUint8).toString('base64');
      const fileName = `CoverLetter_${formData.targetCompany.replace(/[^a-z0-9]/gi, '_') || 'Generated'}.docx`;
      const fileUri = documentDirectory + fileName;
      
      await FileSystem.writeAsStringAsync(fileUri, base64Doc, { encoding: EncodingType.Base64 });
      addLog(`[SYS_EVENT] ${fileName} SAVED.`);
      
      if (await Sharing.isAvailableAsync()) {
        await Sharing.shareAsync(fileUri);
      }
      
      if (addHistory) {
        addHistory({
          mode: 'SINGLE',
          target: formData.targetCompany || 'UNKNOWN_TARGET',
          count: 1,
          status: 'SUCCESS'
        });
      }
      
    } catch (err) {
      if (addHistory) {
        addHistory({
          mode: 'SINGLE',
          target: formData.targetCompany || 'UNKNOWN_TARGET',
          count: 1,
          status: 'FAILED'
        });
      }
      addLog(`[ERROR] GENERATION FAILED: ${err}`);
      Alert.alert('Error', 'Failed to generate document');
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <Text style={styles.title}>SINGLE MODE</Text>
        <Text style={styles.subtitle}>&gt; INIT_MANUAL_DATA_ENTRY</Text>
      </View>

      <TouchableOpacity style={styles.templateBox} onPress={pickTemplate}>
        <View>
          <Text style={styles.boxLabel}>&gt; TEMPLATE.DOCX</Text>
          <Text style={styles.boxValue}>{templateName || 'NO TEMPLATE SELECTED'}</Text>
        </View>
        <FileUp color="#fff" size={20} />
      </TouchableOpacity>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}><Text style={styles.sectionNumber}>01.</Text> RECIPIENT_DATA</Text>
        <TerminalInput 
          label="TARGET_NAME" 
          placeholder="_ENTER_FULL_NAME" 
          value={formData.targetName} 
          onChangeText={text => setFormData({...formData, targetName: text})} 
        />
        <TerminalInput 
          label="TARGET_COMPANY" 
          placeholder="_ENTER_ORGANIZATION" 
          value={formData.targetCompany} 
          onChangeText={text => setFormData({...formData, targetCompany: text})} 
        />
        <TerminalInput 
          label="TARGET_LINKEDIN_URL" 
          placeholder="HTTPS://WWW.LINKEDIN.COM/..." 
          value={formData.linkedin} 
          onChangeText={text => setFormData({...formData, linkedin: text})} 
        />
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}><Text style={styles.sectionNumber}>02.</Text> POSITION_DETAILS</Text>
        <TerminalInput 
          label="ROLE_TITLE" 
          placeholder="_ENTER_JOB_TITLE" 
          value={formData.roleTitle} 
          onChangeText={text => setFormData({...formData, roleTitle: text})} 
        />
        <TerminalInput 
          label="ROLE_DESCRIPTION_RAW" 
          placeholder="// PASTE JOB DESCRIPTION HERE..." 
          value={formData.description} 
          onChangeText={text => setFormData({...formData, description: text})} 
          multiline 
        />
      </View>

      <View style={styles.footer}>
        <View style={styles.stats}>
          <Text style={styles.statsText}>SYS_CHECK: OK</Text>
          <Text style={styles.statsText}>MEM_ALLOC: 24MB</Text>
        </View>
        
        <TouchableOpacity 
          style={[styles.button, isGenerating && styles.buttonDisabled]} 
          onPress={handleGenerate}
          disabled={isGenerating}
        >
          <Bolt color="#000" size={18} />
          <Text style={styles.buttonText}>{isGenerating ? 'GENERATING...' : 'GENERATE_SINGLE'}</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { padding: 20, paddingBottom: 40 },
  header: { borderBottomWidth: 1, borderBottomColor: '#fff', marginBottom: 20, paddingBottom: 10 },
  title: { color: '#fff', fontFamily: 'SpaceMono', fontSize: 32, fontWeight: 'bold' },
  subtitle: { color: '#c6c6c6', fontFamily: 'SpaceMono', fontSize: 12, marginTop: 4 },
  templateBox: { 
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    backgroundColor: '#1c1b1b', borderWidth: 1, borderColor: '#353535', padding: 16, marginBottom: 30 
  },
  boxLabel: { color: '#c6c6c6', fontFamily: 'SpaceMono', fontSize: 10, fontWeight: 'bold', textTransform: 'uppercase' },
  boxValue: { color: '#fff', fontFamily: 'SpaceMono', fontSize: 13, marginTop: 4 },
  section: { borderLeftWidth: 1, borderLeftColor: '#fff', paddingLeft: 16, marginBottom: 30 },
  sectionTitle: { color: '#fff', fontFamily: 'SpaceMono', fontSize: 18, fontWeight: 'bold', marginBottom: 16 },
  sectionNumber: { color: '#353535' },
  footer: { borderTopWidth: 1, borderTopColor: '#fff', paddingTop: 20, flexDirection: 'column', gap: 20 },
  stats: { },
  statsText: { color: '#353535', fontFamily: 'SpaceMono', fontSize: 10 },
  button: { 
    backgroundColor: '#fff', padding: 16, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 10 
  },
  buttonDisabled: { opacity: 0.5 },
  buttonText: { color: '#000', fontFamily: 'SpaceMono', fontWeight: 'bold', fontSize: 14, textTransform: 'uppercase' },
});
