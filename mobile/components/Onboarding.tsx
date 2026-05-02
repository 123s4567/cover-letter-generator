import React, { useState } from 'react';
import { StyleSheet, Text, View, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { TerminalInput } from './TerminalInput';
import type { UserProfile } from '../hooks/useDatabase';
import { Save } from 'lucide-react-native';

interface OnboardingProps {
  initialProfile: UserProfile;
  onSave: (profile: UserProfile) => void;
}

export const Onboarding: React.FC<OnboardingProps> = ({ initialProfile, onSave }) => {
  const [profile, setProfile] = useState<UserProfile>(initialProfile);

  const handleSave = () => {
    if (!profile.name || !profile.email) {
      Alert.alert('SYS_ERR', 'NAME AND EMAIL ARE REQUIRED.');
      return;
    }
    onSave(profile);
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <Text style={styles.title}>ONBOARDING</Text>
        <Text style={styles.subtitle}>&gt; INIT_LOCAL_USER_PROFILE</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.cardDesc}>
          // THIS DATA IS STORED LOCALLY AND NEVER TRANSMITTED. IT CAN BE USED AS MERGE FIELDS IN YOUR TEMPLATES (e.g., {"{userName}"}).
        </Text>

        <View style={styles.form}>
          <TerminalInput 
            label="FULL_NAME (REQUIRED)" 
            placeholder="_ENTER_YOUR_NAME" 
            value={profile.name} 
            onChangeText={(text) => setProfile({...profile, name: text})} 
          />
          <TerminalInput 
            label="EMAIL_ADDRESS (REQUIRED)" 
            placeholder="_ENTER_YOUR_EMAIL" 
            value={profile.email} 
            onChangeText={(text) => setProfile({...profile, email: text})} 
          />
          <TerminalInput 
            label="PHONE_NUMBER" 
            placeholder="_ENTER_PHONE" 
            value={profile.phone} 
            onChangeText={(text) => setProfile({...profile, phone: text})} 
          />
          <TerminalInput 
            label="LINKEDIN_URL" 
            placeholder="HTTPS://LINKEDIN.COM/IN/..." 
            value={profile.linkedin} 
            onChangeText={(text) => setProfile({...profile, linkedin: text})} 
          />
          <TerminalInput 
            label="GITHUB_URL" 
            placeholder="HTTPS://GITHUB.COM/..." 
            value={profile.github} 
            onChangeText={(text) => setProfile({...profile, github: text})} 
          />
        </View>

        <TouchableOpacity style={styles.button} onPress={handleSave}>
          <Save color="#000" size={18} />
          <Text style={styles.buttonText}>INITIALIZE_PROFILE</Text>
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
  card: { backgroundColor: '#1c1b1b', borderWidth: 1, borderColor: '#353535', padding: 16 },
  cardDesc: { color: '#c6c6c6', fontFamily: 'SpaceMono', fontSize: 10, textTransform: 'uppercase', marginBottom: 20 },
  form: { gap: 16 },
  button: { 
    backgroundColor: '#fff', padding: 16, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 10, marginTop: 20 
  },
  buttonText: { color: '#000', fontFamily: 'SpaceMono', fontWeight: 'bold', fontSize: 14, textTransform: 'uppercase' },
});
