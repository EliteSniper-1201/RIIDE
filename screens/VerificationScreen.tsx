import React, { useState, useRef } from 'react';
import { View, Text, TextInput as RNTextInput, TouchableOpacity, StyleSheet } from 'react-native';

interface VerificationScreenProps {
  onVerificationSuccess: () => void;
}

export default function VerificationScreen({ onVerificationSuccess }: VerificationScreenProps) {
  const [code, setCode] = useState(['', '', '', '']);
  const inputs = useRef<(RNTextInput | null)[]>([]);

  const handleChange = (text: string, index: number) => {
    const newCode = [...code];
    newCode[index] = text;
    setCode(newCode);

    if (text && index < 3) {
      if (inputs.current[index + 1]) {
        inputs.current[index + 1]!.focus();
      }
    }
  };

  const isButtonDisabled = code.some(digit => digit === '');

  const handleVerify = () => {
    if (!isButtonDisabled) {
      // Here you would typically add actual verification logic with a backend.
      // For now, we'll assume verification is successful.
      console.log('Verification code:', code.join(''));
      onVerificationSuccess(); // Call the callback on success
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>Verify</Text>
        <View style={styles.bar} />
        <View style={styles.divideLine} />
        <Text style={styles.subtitle}>Please enter your verification code</Text>
        
        <View style={styles.inputContainer}>
          {code.map((digit, index) => (
            <RNTextInput
              key={index}
              ref={(ref: RNTextInput | null) => (inputs.current[index] = ref)}
              style={styles.input}
              keyboardType="number-pad"
              maxLength={1}
              value={digit}
              placeholder="*"
              onChangeText={(text) => handleChange(text, index)}
            />
          ))}
        </View>

        <TouchableOpacity 
          style={[styles.button, isButtonDisabled && styles.buttonDisabled]}
          disabled={isButtonDisabled}
          onPress={handleVerify} // Added onPress handler
        >
          <Text style={[styles.buttonText, isButtonDisabled && styles.buttonTextDisabled]}>Verify</Text>
        </TouchableOpacity>
      </View>
      <View style={styles.bottomBar} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.7)',
    alignItems: 'center',
    justifyContent: 'center',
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
  },
  title: {
    fontSize: 24,
    color: 'white',
    fontWeight: '600',
  },
  bar: {
    width: 40,
    height: 4,
    backgroundColor: '#00C675',
    marginVertical: 10,
    borderRadius: 2,
  },
  subtitle: {
    color: '#CCC',
    marginBottom: 24,
    textAlign: 'center',
  },
  inputContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '90%',
    marginBottom: 24,
  },
  input: {
    backgroundColor: '#121212',
    borderBottomWidth: 2,
    borderColor: '#00C675',
    color: 'white',
    fontSize: 24,
    textAlign: 'center',
    paddingVertical: 10,
    paddingHorizontal: 5,
    width: 50,
  },
  button: {
    backgroundColor: '#00C675',
    paddingVertical: 12,
    borderRadius: 6,
    width: '100%',
  },
  buttonText: {
    color: '#121212',
    textAlign: 'center',
    fontWeight: '600',
    fontSize: 16,
  },
  buttonDisabled: {
    backgroundColor: '#A9A9A9',
  },
  buttonTextDisabled: {
    color: '#666',
  },
  bottomBar: {
    position: 'absolute',
    bottom: 20,
    width: 60,
    height: 4,
    backgroundColor: '#00C675',
    borderRadius: 2,
  },
  divideLine: {
    width: '100%',
    height: 1,
    backgroundColor: '#444',
    marginBottom: 20,
    marginTop: 10,
  },
});
