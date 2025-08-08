import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  SafeAreaView,
  StyleSheet,
  Image,
  Modal,
  ImageBackground,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import CountryPicker, { CountryCode, Country, Flag } from 'react-native-country-picker-modal';
import VerificationScreen from './VerificationScreen';
import WelcomeScreen from './WelcomeScreen'; // Import WelcomeScreen
import { router } from 'expo-router'; // Import router

export default function AuthScreen() {
  const [mode, setMode] = useState<'signup' | 'login'>('signup');
  const [isModalVisible, setIsModalVisible] = useState(true);
  const [isVerificationModalVisible, setIsVerificationModalVisible] = useState(false);
  const [isWelcomeModalVisible, setIsWelcomeModalVisible] = useState(false); // New state for Welcome modal

  const initialCountry: Country = {
    cca2: 'GB',
    callingCode: ['44'],
    name: 'United Kingdom',
    currency: ['GBP'],
    region: 'Europe',
    subregion: 'Northern Europe',
    flag: '🇬🇧',
  };

  const [country, setCountry] = useState<Country>(initialCountry);
  const [countryCode, setCountryCode] = useState<CountryCode>(initialCountry.cca2);
  const [countryPickerVisible, setCountryPickerVisible] = useState(false);
  const [email, setEmail] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');

  const isSubmitDisabled = email.trim() === '' || phoneNumber.trim() === '';

  const handleAuthSubmit = () => {
    if (isSubmitDisabled) {
      return;
    }
    if (mode === 'signup') {
      console.log('Sign up attempt:', { email, phoneNumber });
      setIsModalVisible(false);
      setIsVerificationModalVisible(true);
    } else {
      console.log('Login attempt:', { email, phoneNumber });
      // Handle login logic here
    }
  };

  const handleVerificationSuccess = () => {
    setIsVerificationModalVisible(false);
    setIsWelcomeModalVisible(true);
  };

  const handleWelcomeContinue = () => {
    setIsWelcomeModalVisible(false);
    // Here you would typically navigate to the main app screen
    console.log('Welcome modal continued (Book a RIIDE). Navigate to main app.');
    // Example: router.push('/home'); // Or your main app screen
  };

  const handleSetProfile = () => {
    setIsWelcomeModalVisible(false);
    router.push('/profile');
  };

  return (
    <SafeAreaView style={styles.container}>
      <ImageBackground
        source={require('@/assets/images/skyline_1.png')}
        style={styles.headerBackground}
        resizeMode="cover"
      >
        <View style={styles.logoContainer}>
          <Image
            source={require('@/assets/images/Subtraction 63.png')}
            style={styles.logoImage}
          />
        </View>
      </ImageBackground>

      {/* Authentication Form Modal */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={isModalVisible}
        onRequestClose={() => {
          setIsModalVisible(!isModalVisible);
        }}
      >
        <View style={styles.modalCenteredView}>
          <View style={styles.modalView}>
            <View style={styles.tabContainer}>
              <TouchableOpacity onPress={() => setMode('signup')} style={[styles.tab, mode === 'signup' && styles.activeTab]}>
                <Text style={[styles.tabText, mode === 'signup' && styles.activeTabText]}>Sign up</Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={() => setMode('login')} style={[styles.tab, mode === 'login' && styles.activeTab]}>
                <Text style={[styles.tabText, mode === 'login' && styles.activeTabText]}>Login</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.divideLine} />

            <TextInput
              placeholder="email@example.com"
              placeholderTextColor="#ccc"
              style={styles.input}
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
            />

            <View style={styles.phoneContainer}>
              <TouchableOpacity
                style={styles.countryPickerButton}
                onPress={() => setCountryPickerVisible(true)}
              >
                <Flag countryCode={country.cca2} flagSize={styles.countryPickerText.fontSize || 20} />
                <Ionicons name="chevron-down" size={18} color="#ccc" style={{ marginLeft: 5 }} />
              </TouchableOpacity>

              {countryPickerVisible && (
                <CountryPicker
                  onSelect={(selected: Country) => {
                    if (selected && selected.cca2) {
                      setCountryCode(selected.cca2);
                      setCountry(selected);
                    }
                    setCountryPickerVisible(false);
                  }}
                  onClose={() => setCountryPickerVisible(false)}
                  withAlphaFilter
                  withCallingCode
                  withFlag
                  withEmoji
                  visible={countryPickerVisible}
                  countryCode={countryCode}
                />
              )}

              <Text style={styles.countryCode}>
                {country.callingCode && country.callingCode.length > 0 ? `+${country.callingCode[0]}` : ''}
              </Text>

              <TextInput
                placeholder="Mobile Number"
                placeholderTextColor="#ccc"
                style={styles.phoneInput}
                keyboardType="phone-pad"
                value={phoneNumber}
                onChangeText={setPhoneNumber}
              />
            </View>

            <TouchableOpacity style={styles.button}>
              <Image source={require('@/assets/images/dfinity.png')} style={styles.icon} />
              <Text style={styles.buttonText}>{mode === 'signup' ? 'Internet Identity' : 'II'}</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.button}>
              {mode !== 'signup' && <Image source={require('@/assets/images/ID.png')} style={styles.icon} />}
              <Text style={styles.buttonText}>{mode === 'signup' ? 'Biosign' : 'Wallets'}</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.submitButton, isSubmitDisabled && styles.submitButtonDisabled]}
              onPress={handleAuthSubmit} // Renamed from handleSubmit
              disabled={isSubmitDisabled}
            >
              <Text style={styles.submitText}>{mode === 'signup' ? 'Sign up' : 'Sign in'}</Text>
            </TouchableOpacity>

            <Text style={styles.footerText}>By signing up, you agree to our <Text style={styles.link}>Terms and Conditions</Text></Text>

          </View>
        </View>
      </Modal>

      {/* Verification Screen Modal */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={isVerificationModalVisible}
        onRequestClose={() => {
          setIsVerificationModalVisible(false);
        }}
      >
        <VerificationScreen onVerificationSuccess={handleVerificationSuccess} />
      </Modal>

      {/* Welcome Screen Modal */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={isWelcomeModalVisible}
        onRequestClose={() => {
          setIsWelcomeModalVisible(false); 
        }}
      >
        <WelcomeScreen 
          onContinue={handleWelcomeContinue} 
          onSetProfile={handleSetProfile} // Pass the new handler
        />
      </Modal>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  headerBackground: {
    width: '100%',
    height: 200,
    marginTop: 200,
  },
  logoContainer: {
    alignItems: 'center',
  },
  logoImage: {
    width: 100,
    height: 100,
    marginTop: -100,
    resizeMode: 'contain',
  },
  modalCenteredView: {
    flex: 1,
    justifyContent: 'flex-end',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  modalView: {
    margin: 0,
    backgroundColor: '#000',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 20,
    alignItems: 'stretch',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: -2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
    width: '87%',
    height: 530,
  },
  tabContainer: {
    flexDirection: 'row',
    marginBottom: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#444',
  },
  tab: {
    flex: 1,
    paddingVertical: 8,
    alignItems: 'center',
  },
  activeTab: {
    borderBottomWidth: 3,
    borderBottomColor: '#00FF88',
  },
  tabText: {
    color: '#888',
    fontSize: 18,
  },
  activeTabText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  divideLine: {
    borderBottomWidth: 1,
    borderBottomColor: '#444',
    marginBottom: 40,
  },
  input: {
    backgroundColor: '#000',
    color: '#fff',
    borderRadius: 5,
    padding: 12,
    marginBottom: 15,
    borderColor: '#444',
    borderWidth: 1,
  },
  phoneContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#000',
    borderRadius: 5,
    marginBottom: 15,
    paddingHorizontal: 10,
    borderColor: '#444',
    borderWidth: 1,
    height: 50,
  },
  countryPickerButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingRight: 8,
    paddingVertical: 5,
    borderRightWidth: 1,
    borderRightColor: '#666',
  },
  countryPickerText: {
    color: '#fff',
    fontSize: 20,
  },
  countryCode: {
    color: '#fff',
    marginHorizontal: 8,
    fontSize: 16,
    fontWeight: 'bold',
  },
  phoneInput: {
    flex: 1,
    color: '#fff',
    paddingVertical: 12,
    fontSize: 16,
  },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#000',
    borderColor: '#444',
    borderWidth: 1,
    borderRadius: 5,
    padding: 12,
    marginBottom: 12,
  },
  icon: {
    width: 40,
    height: 24,
    marginRight: 10,
    borderRadius: 5,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
  },
  submitButton: {
    backgroundColor: '#00FF88',
    borderRadius: 5,
    padding: 14,
    alignItems: 'center',
    marginTop: 8,
  },
  submitButtonDisabled: {
    backgroundColor: '#555',
    opacity: 0.6,
  },
  submitText: {
    color: '#000',
    fontWeight: 'bold',
    fontSize: 16,
  },
  footerText: {
    marginTop: 15,
    fontSize: 12,
    color: '#888',
    textAlign: 'center',
  },
  link: {
    color: '#00FF88',
  },
});
