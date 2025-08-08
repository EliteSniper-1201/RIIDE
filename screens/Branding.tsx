import React from 'react';
import { View, Text, StyleSheet, ImageBackground, StatusBar, Dimensions, TouchableOpacity, Image } from 'react-native'; // Added Image
import { useNavigation } from '@react-navigation/native';

const { width } = Dimensions.get('window');

export default function Branding() {
  const navigation = useNavigation();

  const handlePress = () => {
    navigation.navigate('introduction');
  };

  return (
    <TouchableOpacity style={styles.touchableContainer} onPress={handlePress} activeOpacity={1}>
      <View style={styles.container}>
        <StatusBar backgroundColor="#111" barStyle="light-content" />

        {/* Top Logo */}
        <Image 
          source={require('@/assets/images/Subtraction 5.png')}
          style={styles.logoImage} 
        />

        {/* Brand Text */}
        <Text style={styles.brandText}>
          r
          <Text style={styles.greenLetter}>i</Text>
          <Text style={styles.greenLetter}>i</Text>
          de
        </Text>

        {/* Tagline */}
        <Text style={styles.tagline}>A Community Driven Company</Text>

        {/* Bottom Skyline with Text Overlay */}
        <ImageBackground
          source={require('@/assets/images/skyline.png')}
          style={styles.footerImageBackground}
          resizeMode="cover"
        >
          <Text style={styles.poweredText}>Powered by the</Text>
        </ImageBackground>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  touchableContainer: { 
    flex: 1,
  },
  container: {
    flex: 1,
    backgroundColor: '#1c1c1c',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  logoImage: { // New style for the logo image
    width: 170,
    height: 170,
    resizeMode: 'contain',
    marginTop: 150,
    marginBottom: 24,
  },
  brandText: {
    fontSize: 120,
    fontWeight: '700',
    color: 'white',
    marginBottom: 8,
  },
  greenLetter: {
    color: '#32B768',
  },
  tagline: {
    color: '#ccc',
    fontSize: 16,
    marginTop: 4,
  },
  footerImageBackground: {
    position: 'absolute',
    bottom: 0,
    width: width,
    height: 270,
    justifyContent: 'flex-end',
    alignItems: 'center',
  },
  poweredText: {
    color: '#FFFFFF',
    fontSize: 12,
    paddingBottom: 20,
  },
});
