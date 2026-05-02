import React from 'react';
import { StyleSheet, Text, View, ScrollView, TouchableOpacity } from 'react-native';
import { History } from 'lucide-react-native';
import type { GenerationHistory } from '../hooks/useDatabase';

interface LogHistoryProps {
  history: GenerationHistory[];
  clearHistory: () => void;
}

export const LogHistory: React.FC<LogHistoryProps> = ({ history, clearHistory }) => {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.titleRow}>
          <History color="#fff" size={24} />
          <Text style={styles.title}>LOG_HISTORY</Text>
        </View>
        <TouchableOpacity style={styles.clearBtn} onPress={clearHistory}>
          <Text style={styles.clearText}>CLEAR</Text>
        </TouchableOpacity>
      </View>
      
      {history.length === 0 ? (
        <View style={styles.emptyContent}>
          <Text style={styles.emptyText}>&gt; NO_ARCHIVES_FOUND_IN_LOCAL_STORAGE</Text>
          <View style={styles.line} />
          <Text style={styles.codeText}>// SYSTEM_AWAITING_FIRST_GENERATION_EVENT</Text>
        </View>
      ) : (
        <ScrollView style={styles.list}>
          {history.map((entry) => (
            <View key={entry.id} style={styles.historyCard}>
              <View style={styles.cardHeader}>
                <Text style={styles.cardId}>ID: {entry.id}</Text>
                <Text style={styles.cardDate}>{new Date(entry.date).toLocaleString()}</Text>
              </View>
              <View style={styles.cardBody}>
                <View style={styles.badge}>
                  <Text style={styles.badgeText}>{entry.mode}</Text>
                </View>
                <Text style={styles.targetText}>
                  {entry.mode === 'SINGLE' ? entry.target : `${entry.count} DOCUMENTS`}
                </Text>
              </View>
              <Text style={[styles.statusText, entry.status === 'SUCCESS' ? styles.statusSuccess : styles.statusFailed]}>
                [{entry.status}]
              </Text>
            </View>
          ))}
        </ScrollView>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', borderBottomWidth: 1, borderBottomColor: '#fff', paddingBottom: 10, marginBottom: 20 },
  titleRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  title: { color: '#fff', fontFamily: 'SpaceMono', fontSize: 24, fontWeight: 'bold' },
  clearBtn: { borderWidth: 1, borderColor: '#fff', paddingHorizontal: 10, paddingVertical: 4 },
  clearText: { color: '#fff', fontFamily: 'SpaceMono', fontSize: 10, fontWeight: 'bold' },
  emptyContent: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  emptyText: { color: '#353535', fontFamily: 'SpaceMono', fontSize: 12, textAlign: 'center', marginBottom: 20 },
  line: { width: 40, height: 1, backgroundColor: '#353535', marginBottom: 20 },
  codeText: { color: '#1c1b1b', fontFamily: 'SpaceMono', fontSize: 10 },
  list: { flex: 1 },
  historyCard: { backgroundColor: '#1c1b1b', borderWidth: 1, borderColor: '#353535', padding: 12, marginBottom: 12 },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 10 },
  cardId: { color: '#c6c6c6', fontFamily: 'SpaceMono', fontSize: 10 },
  cardDate: { color: '#c6c6c6', fontFamily: 'SpaceMono', fontSize: 10 },
  cardBody: { flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 10 },
  badge: { backgroundColor: '#fff', paddingHorizontal: 6, paddingVertical: 2 },
  badgeText: { color: '#000', fontFamily: 'SpaceMono', fontSize: 10, fontWeight: 'bold' },
  targetText: { color: '#fff', fontFamily: 'SpaceMono', fontSize: 12 },
  statusText: { fontFamily: 'SpaceMono', fontSize: 10, fontWeight: 'bold' },
  statusSuccess: { color: '#4ade80' },
  statusFailed: { color: '#f87171' },
});
