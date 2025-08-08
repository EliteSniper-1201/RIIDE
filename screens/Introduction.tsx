import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet, FlatList, Dimensions } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import LocationMarkerIcon from './LocationMarkerIcon'; // Import the icon

const { width } = Dimensions.get('window');

const slides = [
  {
    key: '1',
    title: 'Request & Select',
    description: 'Request a RIIDE car and get picked up by a nearby community driver or reserve a car for a later time/date.',
    image: require('@/assets/images/slide.png'),
  },
  {
    key: '2',
    title: 'Confirm & Pay',
    description: "Once you've confirmed your car and options, simply pay using your debit or credit card, RIIDE tokens or other selected cryptocurrency.",
    image: require('@/assets/images/slide.png'),
  },
  {
    key: '3',
    title: 'Relax & RIIDE',
    description: 'Enjoy a variety of our EV (electric vehicle) cars, comfortable, safe and cheap ride.',
    image: require('@/assets/images/slide.png'),
  },
];

const OnboardingScreen = () => {
  const navigation = useNavigation();

  const renderItem = ({ item, index }) => (
    <View style={styles.slide}>
      <Image source={item.image} style={styles.image} resizeMode="contain" />
      <Text style={styles.title}>{item.title}</Text>
      <Text style={styles.description}>{item.description}</Text>
      {index === slides.length - 1 && (
        <TouchableOpacity style={styles.button} onPress={() => navigation.replace('locationSelection')}>
          <Text style={styles.buttonText}>GET STARTED!</Text>
        </TouchableOpacity>
      )}
    </View>
  );

  return (
    <FlatList
      horizontal
      pagingEnabled
      showsHorizontalScrollIndicator={false}
      data={slides}
      renderItem={renderItem}
      keyExtractor={(item) => item.key}
    />
  );
};

const LocationSelection = () => {
  const navigation = useNavigation(); // Added navigation hook

  return (
    <View style={styles.container}>
      <Image source={require('@/assets/images/location_header.png')} style={styles.headerImage} resizeMode="contain" />
      <Text style={styles.welcomeText}>Welcome to R<Text style={styles.brand}>II</Text>DE</Text>
      <Text style={styles.subText}>Choose your location to start find restaurants around you.</Text>
      <TouchableOpacity 
        style={[styles.locationButton, { borderColor: '#00C674', backgroundColor: 'transparent' }]} 
        onPress={() => navigation.navigate('registration')} // Added onPress handler
      >
        <View style={styles.buttonContentWrapper}>
          <LocationMarkerIcon color="#00C674" />
          <Text style={[styles.locationButtonText, { color: '#00C674', marginLeft: 8 }]}>Use Current Location</Text>
        </View>
      </TouchableOpacity>
      <TouchableOpacity style={[styles.locationButton, { borderColor: '#00C674', backgroundColor: 'transparent' }]}>
        <View style={styles.buttonContentWrapper}>
          <LocationMarkerIcon color="#00C674" />
          <Text style={[styles.locationButtonText, { color: '#00C674', marginLeft: 8 }]}>Select Manually</Text>
        </View>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  slide: {
    width,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#000',
    padding: 20,
  },
  image: {
    width: 250,
    height: 300,
    marginBottom: 30,
  },
  title: {
    color: '#fff',
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  description: {
    color: '#ccc',
    fontSize: 14,
    textAlign: 'center',
    paddingHorizontal: 20,
  },
  button: {
    marginTop: 20,
    backgroundColor: '#00C674',
    paddingHorizontal: 30,
    paddingVertical: 12,
    borderRadius: 10,
  },
  buttonText: {
    color: '#000',
    fontWeight: 'bold',
  },
  container: {
    flex: 1,
    backgroundColor: '#000',
    padding: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerImage: {
    width: width,
    height: 300,
    marginBottom: 20,
  },
  welcomeText: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 10,
  },
  brand: {
    color: '#00C674',
  },
  subText: {
    color: '#ccc',
    textAlign: 'center',
    marginBottom: 30,
  },
  locationButton: {
    paddingVertical: 12,
    paddingHorizontal: 25,
    borderRadius: 10,
    marginVertical: 10,
    borderWidth: 1,
    borderColor: '#00C674',
    width: width - 40,
  },
  buttonContentWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 60,
  },
  locationButtonText: {
    // color is set dynamically
    fontWeight: '600',
    // marginLeft is set dynamically for spacing
  },
});

export { OnboardingScreen, LocationSelection };
