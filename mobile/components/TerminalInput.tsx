import React from 'react';
import { StyleSheet, Text, View, TextInput } from 'react-native';

interface TerminalInputProps {
  label: string;
  placeholder: string;
  value: string;
  onChangeText: (text: string) => void;
  multiline?: boolean;
}

export const TerminalInput: React.FC<TerminalInputProps> = ({ label, placeholder, value, onChangeText, multiline }) => {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>&gt; {label}</Text>
      <View style={[styles.inputWrapper, multiline && styles.multilineWrapper]}>
        <TextInput
          style={[styles.input, multiline && styles.multilineInput]}
          placeholder={placeholder}
          placeholderTextColor="#353535"
          value={value}
          onChangeText={onChangeText}
          multiline={multiline}
          autoCapitalize="none"
        />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 20,
  },
  label: {
    color: '#e5e2e1',
    fontFamily: 'SpaceMono',
    fontSize: 10,
    fontWeight: 'bold',
    marginBottom: 4,
    textTransform: 'uppercase',
  },
  inputWrapper: {
    borderWidth: 1,
    borderColor: '#353535',
    backgroundColor: '#0e0e0e',
    padding: 10,
  },
  multilineWrapper: {
    minHeight: 120,
  },
  input: {
    color: '#fff',
    fontFamily: 'SpaceMono',
    fontSize: 13,
  },
  multilineInput: {
    textAlignVertical: 'top',
  },
});
