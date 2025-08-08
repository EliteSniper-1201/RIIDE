import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function ProfileScreen() {
  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.avatarContainer}>
          <View style={styles.avatarCircle}>
            <Ionicons name="person" size={40} color="#aaa" />
            <View style={styles.avatarPlus}>
              <Text style={{ color: '#000', fontWeight: 'bold' }}>+</Text>
            </View>
          </View>
          <View style={{ marginLeft: 16 }}>
            <Text style={styles.name}>Douglas Jones</Text>
            <Text style={styles.riideId}>RIIDE 001</Text>
          </View>
        </View>

        <View style={styles.ratingContainer}>
          <View style={styles.starWrapper}>
            <Text style={styles.rating}>5.0</Text>
          </View>
          <View style={styles.qrButtons}>
            <Ionicons name="scan-outline" size={22} color="#000" />
            <Ionicons name="qr-code-outline" size={22} color="#000" style={{ marginLeft: 12 }} />
          </View>
        </View>
      </View>

      {/* Info Section */}
      <ScrollView contentContainerStyle={styles.form}>
        {[
          { label: 'Name', value: 'Douglas Jones', editable: false },
          { label: 'RIIDE ID', value: 'RIIDE 001' },
          { label: 'Address', value: 'W1 3QH' },
          { label: 'DOB', value: '08.12.1974' },
          { label: 'Email', value: 'douglas@riide.org' },
          { label: 'Telephone', value: '+44 07712345678' },
          { label: 'Country', value: 'UK' },
        ].map((item, index) => (
          <View style={styles.inputRow} key={index}>
            <Text style={styles.inputLabel}>{item.label}:</Text>
            <Text style={styles.inputValue}>{item.value}</Text>
            <TouchableOpacity>
              <View style={styles.iconButton}>
                <Text style={{ color: '#00C675', fontSize: 20 }}>
                  {item.editable === false ? '✕' : '+'}
                </Text>
              </View>
            </TouchableOpacity>
          </View>
        ))}

        {/* Action Buttons */}
        <View style={styles.actionButtons}>
          <TouchableOpacity style={styles.saveButton}>
            <Text style={styles.saveText}>Save</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.discardButton}>
            <Text style={styles.discardText}>Discard</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      {/* Bottom Navigation */}
      <View style={styles.bottomNav}>
        {['home', 'location', 'radio', 'document', 'settings-sharp'].map((icon, i) => (
          <TouchableOpacity key={i} style={styles.navButton}>
            <Ionicons name={icon as any} size={22} color="#00C675" />
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#121212',
  },
  header: {
    backgroundColor: '#00C675',
    padding: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  avatarContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatarCircle: {
    width: 64,
    height: 64,
    backgroundColor: '#1E1E1E',
    borderRadius: 32,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  avatarPlus: {
    position: 'absolute',
    bottom: -2,
    right: -2,
    backgroundColor: '#00C675',
    width: 20,
    height: 20,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  name: {
    color: '#000',
    fontSize: 18,
    fontWeight: 'bold',
  },
  riideId: {
    color: '#fff',
    fontSize: 14,
    marginTop: 2,
  },
  ratingContainer: {
    alignItems: 'center',
  },
  starWrapper: {
    backgroundColor: '#1E1E1E',
    borderRadius: 40,
    padding: 10,
    marginBottom: 8,
  },
  rating: {
    color: '#00C675',
    fontWeight: 'bold',
    fontSize: 18,
  },
  qrButtons: {
    flexDirection: 'row',
    gap: 8,
  },
  form: {
    padding: 20,
    paddingBottom: 80,
  },
  inputRow: {
    backgroundColor: '#1E1E1E',
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 6,
    marginBottom: 12,
    paddingHorizontal: 12,
    paddingVertical: 14,
  },
  inputLabel: {
    color: '#aaa',
    flex: 1.2,
  },
  inputValue: {
    color: '#fff',
    flex: 2,
  },
  iconButton: {
    width: 28,
    height: 28,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: '#00C675',
    alignItems: 'center',
    justifyContent: 'center',
  },
  actionButtons: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 20,
  },
  saveButton: {
    borderWidth: 1,
    borderColor: '#00C675',
    borderRadius: 8,
    paddingVertical: 10,
    paddingHorizontal: 20,
  },
  discardButton: {
    borderWidth: 1,
    borderColor: '#D22',
    borderRadius: 8,
    paddingVertical: 10,
    paddingHorizontal: 20,
  },
  saveText: {
    color: '#00C675',
    fontWeight: 'bold',
  },
  discardText: {
    color: '#D22',
    fontWeight: 'bold',
  },
  bottomNav: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: 12,
    borderTopWidth: 1,
    borderTopColor: '#333',
    backgroundColor: '#1E1E1E',
  },
  navButton: {
    padding: 10,
  },
});
