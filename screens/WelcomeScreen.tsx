import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Modal } from 'react-native';

interface WelcomeScreenProps {
  onContinue: () => void;
  onSetProfile: () => void;
}

export default function WelcomeScreen({ onContinue, onSetProfile }: WelcomeScreenProps) {
  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>Welcome to RIIDE!</Text>
        <View style={styles.bar} />
        <Text style={styles.subtitle}>
          Congratulations, you are now a{' '}
          <Text style={{ color: '#00C675' }}>RIIDE</Text>
          {' '}community member
        </Text>
        <TouchableOpacity style={styles.button} onPress={onSetProfile}>
          <Text style={styles.buttonText}>Set Profile</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.button} onPress={onContinue}>
          <Text style={styles.buttonText}>Book a RIIDE</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.7)', // Semi-transparent background
    alignItems: 'center',
    justifyContent: 'flex-end',
  },
  card: {
    backgroundColor: '#000',
    borderRadius: 12,
    padding: 24,
    width: '85%',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
    marginBottom: 200,
  },
  title: {
    fontSize: 24,
    color: 'white',
    fontWeight: '600',
    textAlign: 'center',
  },
  bar: {
    width: 40,
    height: 4,
    backgroundColor: '#00C675',
    marginVertical: 15,
    borderRadius: 2,
  },
  subtitle: {
    color: '#CCC',
    marginBottom: 30,
    textAlign: 'center',
    fontSize: 16,
    lineHeight: 22,
  },
  button: {
//     backgroundColor: '#00C675',
    paddingVertical: 12,
    borderRadius: 6,
    width: '100%',
    marginBottom: 30,
    borderWidth: 1,
    borderColor: '#00C675',
  },
  buttonText: {
    color: '#fff',
    textAlign: 'center',
    fontWeight: '600',
    fontSize: 16,
  },
});
