import React, { useState } from 'react';
import { StyleSheet, Text, View, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { TerminalInput } from './TerminalInput';
import type { UserProfile } from '../hooks/useDatabase';
import { User, Save } from 'lucide-react-native';

interface ProfileProps {
  profile: UserProfile;
  saveProfile: (profile: UserProfile) => void;
}

export const Profile: React.FC<ProfileProps> = ({ profile: initialProfile, saveProfile }) => {
  const [profile, setProfile] = useState<UserProfile>(initialProfile);

  const handleSave = () => {
    saveProfile(profile);
    Alert.alert('SYS_EVENT', 'PROFILE_SAVED');
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <User color="#fff" size={24} />
        <Text style={styles.title}>USER_PROFILE</Text>
      </View>
      
      <View style={styles.card}>
        <View style={styles.form}>
          <TerminalInput 
            label="FULL_NAME" 
            placeholder="_ENTER_YOUR_NAME" 
            value={profile.name} 
            onChangeText={(text) => setProfile({...profile, name: text})} 
          />
          <TerminalInput 
            label="EMAIL_ADDRESS" 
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
          <Text style={styles.buttonText}>SAVE_CHANGES</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { padding: 20, paddingBottom: 40 },
  header: { flexDirection: 'row', alignItems: 'center', gap: 10, borderBottomWidth: 1, borderBottomColor: '#fff', paddingBottom: 10, marginBottom: 20 },
  title: { color: '#fff', fontFamily: 'SpaceMono', fontSize: 24, fontWeight: 'bold' },
  card: { backgroundColor: '#1c1b1b', borderWidth: 1, borderColor: '#353535', padding: 16 },
  form: { gap: 16 },
  button: { 
    backgroundColor: '#fff', padding: 16, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 10, marginTop: 20 
  },
  buttonText: { color: '#000', fontFamily: 'SpaceMono', fontWeight: 'bold', fontSize: 14, textTransform: 'uppercase' },
});
