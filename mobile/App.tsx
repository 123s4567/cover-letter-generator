import React, { useState, useEffect } from 'react';
import { StyleSheet, Text, View, ScrollView, TouchableOpacity, SafeAreaView, StatusBar, Platform } from 'react-native';
import * as Font from 'expo-font';
import { Terminal, FileText, Layers, History, User } from 'lucide-react-native';

import { BatchMode } from './components/BatchMode';
import { SingleMode } from './components/SingleMode';
import { LogHistory } from './components/LogHistory';
import { Profile } from './components/Profile';
import { Onboarding } from './components/Onboarding';
import { useDatabase } from './hooks/useDatabase';

const TypewriterText = ({ text }: { text: string }) => {
  const [displayed, setDisplayed] = useState('');
  useEffect(() => {
    let i = 0;
    setDisplayed('');
    const interval = setInterval(() => {
      setDisplayed(text.substring(0, i));
      i++;
      if (i > text.length) clearInterval(interval);
    }, 10);
    return () => clearInterval(interval);
  }, [text]);
  return <Text style={styles.consoleText}>&gt; {displayed}</Text>;
};

export default function App() {
  const scrollViewRef = React.useRef<ScrollView>(null);
  const [fontsLoaded] = Font.useFonts({
    'SpaceMono': require('./assets/SpaceMono-Regular.ttf'),
  });

  const [activeMode, setActiveMode] = useState('BATCH');
  const [logs, setLogs] = useState<string[]>(['INIT MOBILE SYSTEM... OK', 'SECURE_LOCAL_ENV VERIFIED.']);
  const db = useDatabase();

  const addLog = (log: string) => setLogs(prev => [...prev, log]);

  if (!fontsLoaded) return (
    <View style={styles.loadingContainer}>
      <Text style={styles.loadingText}>BOOTING_SYSTEM...</Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />
      
      {/* Header */}
      <View style={styles.header}>
        <Terminal color="#fff" size={20} />
        <Text style={styles.headerText}>CL_GEN_V1.0_MOB</Text>
      </View>

      {/* Content */}
      <View style={styles.mainContent}>
        {!db.isLoaded ? null : !db.profile.isInitialized ? (
          <Onboarding initialProfile={db.profile} onSave={db.saveProfile} />
        ) : (
          <>
            {activeMode === 'BATCH' && <BatchMode addLog={addLog} addHistory={db.addHistory} />}
            {activeMode === 'SINGLE' && <SingleMode addLog={addLog} addHistory={db.addHistory} />}
            {activeMode === 'HISTORY' && <LogHistory history={db.history} clearHistory={db.clearHistory} />}
            {activeMode === 'PROFILE' && <Profile profile={db.profile} saveProfile={db.saveProfile} />}
          </>
        )}
      </View>

      {/* Console Section (Always visible at bottom above Nav) */}
      <View style={styles.console}>
        <View style={styles.consoleHeader}>
          <Text style={styles.consoleHeaderText}>SYSTEM_CONSOLE</Text>
        </View>
        <ScrollView 
          style={styles.consoleScroll}
          ref={scrollViewRef}
          onContentSizeChange={() => scrollViewRef.current?.scrollToEnd({ animated: true })}
        >
          {logs.map((log, i) => (
            <TypewriterText key={i} text={log} />
          ))}
        </ScrollView>
      </View>

      {/* Bottom Navigation */}
      <View style={styles.navBar}>
        <TouchableOpacity 
          style={[styles.navItem, activeMode === 'BATCH' && styles.navItemActive]} 
          onPress={() => setActiveMode('BATCH')}
        >
          <Layers color={activeMode === 'BATCH' ? '#000' : '#fff'} size={20} />
          <Text style={[styles.navText, activeMode === 'BATCH' && styles.navTextActive]}>BATCH</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={[styles.navItem, activeMode === 'SINGLE' && styles.navItemActive]} 
          onPress={() => setActiveMode('SINGLE')}
        >
          <FileText color={activeMode === 'SINGLE' ? '#000' : '#fff'} size={20} />
          <Text style={[styles.navText, activeMode === 'SINGLE' && styles.navTextActive]}>SINGLE</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={[styles.navItem, activeMode === 'HISTORY' && styles.navItemActive]} 
          onPress={() => setActiveMode('HISTORY')}
        >
          <History color={activeMode === 'HISTORY' ? '#000' : '#fff'} size={20} />
          <Text style={[styles.navText, activeMode === 'HISTORY' && styles.navTextActive]}>LOGS</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={[styles.navItem, activeMode === 'PROFILE' && styles.navItemActive]} 
          onPress={() => setActiveMode('PROFILE')}
        >
          <User color={activeMode === 'PROFILE' ? '#000' : '#fff'} size={20} />
          <Text style={[styles.navText, activeMode === 'PROFILE' && styles.navTextActive]}>USER</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000', paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0 },
  loadingContainer: { flex: 1, backgroundColor: '#000', justifyContent: 'center', alignItems: 'center' },
  loadingText: { color: '#fff', fontFamily: 'SpaceMono' },
  header: { 
    flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 12, 
    borderBottomWidth: 1, borderBottomColor: '#353535', backgroundColor: '#000'
  },
  headerText: { color: '#fff', fontFamily: 'SpaceMono', fontSize: 14, fontWeight: 'bold', marginLeft: 10 },
  mainContent: { flex: 1 },
  console: { height: 160, backgroundColor: '#0e0e0e', borderTopWidth: 1, borderTopColor: '#353535' },
  consoleHeader: { backgroundColor: '#1c1b1b', paddingHorizontal: 10, paddingVertical: 4, borderBottomWidth: 1, borderBottomColor: '#353535' },
  consoleHeaderText: { color: '#fff', fontFamily: 'SpaceMono', fontSize: 8, fontWeight: 'bold' },
  consoleScroll: { flex: 1, padding: 10 },
  consoleText: { color: '#e5e2e1', fontFamily: 'SpaceMono', fontSize: 11, marginBottom: 4 },
  navBar: { 
    flexDirection: 'row', height: 70, backgroundColor: '#000', 
    borderTopWidth: 1, borderTopColor: '#353535', paddingBottom: 10
  },
  navItem: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 4 },
  navItemActive: { backgroundColor: '#fff' },
  navText: { color: '#fff', fontFamily: 'SpaceMono', fontSize: 10, fontWeight: 'bold' },
  navTextActive: { color: '#000' }
});
