import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, TextInput, ScrollView, Switch } from 'react-native';
import axios from 'axios';

const mockUserId = "user123";

export default function CaregiverSettingsScreen() {
  const [email, setEmail] = useState('');
  const [caregivers, setCaregivers] = useState<any[]>([]);

  useEffect(() => {
    axios.get(`${process.env.EXPO_PUBLIC_API_URL || 'http://localhost:3000'}/circle/${mockUserId}`).then(res => {
      setCaregivers(res.data.caregivers || []);
    }).catch(console.log);
  }, []);

  const addCaregiver = () => {
    if (!email) return;
    axios.post(`${process.env.EXPO_PUBLIC_API_URL || 'http://localhost:3000'}/circle/${mockUserId}/invite`, { email })
      .then(res => {
        setCaregivers(res.data.circle.caregivers);
        setEmail('');
      }).catch(console.log);
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.header}>My Circle</Text>
      
      {caregivers.map((c, i) => (
        <View key={i} style={styles.card}>
          <Text style={styles.email}>{c.email}</Text>
          <Text style={styles.tag}>{c.relationship}</Text>
          <View style={styles.row}>
            <Text style={styles.label}>Joy Highlights</Text>
            <Switch value={c.joyHighlights} />
          </View>
        </View>
      ))}

      <View style={styles.addCard}>
        <TextInput 
          style={styles.input} 
          placeholder="Caregiver Email" 
          value={email} 
          onChangeText={setEmail}
          autoCapitalize="none"
        />
        <TouchableOpacity style={styles.btn} onPress={addCaregiver}>
          <Text style={styles.btnText}>Add Caregiver</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff9f4', padding: 20 },
  header: { fontFamily: 'Baloo 2', fontSize: 28, marginBottom: 20 },
  card: { backgroundColor: '#fff', padding: 20, borderRadius: 15, marginBottom: 15, elevation: 2 },
  email: { fontFamily: 'Nunito', fontSize: 18, fontWeight: 'bold' },
  tag: { fontFamily: 'Nunito', color: '#666', marginBottom: 10 },
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginVertical: 5 },
  label: { fontFamily: 'Nunito', fontSize: 16 },
  addCard: { backgroundColor: '#fff', padding: 20, borderRadius: 15, marginTop: 10 },
  input: { backgroundColor: '#f5f5f5', padding: 15, borderRadius: 10, fontFamily: 'Nunito', marginBottom: 15 },
  btn: { backgroundColor: '#ff9f7f', padding: 15, borderRadius: 10, alignItems: 'center', minHeight: 48 },
  btnText: { color: '#fff', fontFamily: 'Nunito', fontWeight: 'bold', fontSize: 16 }
});
