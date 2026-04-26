import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, TextInput, ScrollView, Animated } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import { CameraView, useCameraPermissions } from 'expo-camera';
import axios from 'axios';

const mockUserId = "user123";

const emojis = [
  { label: 'Happy', emoji: '😊' }, { label: 'Sad', emoji: '😢' }, { label: 'Angry', emoji: '😠' },
  { label: 'Calm', emoji: '😌' }, { label: 'Anxious', emoji: '😰' }, { label: 'Excited', emoji: '🤩' },
  { label: 'Tired', emoji: '😴' }, { label: 'Bored', emoji: '😐' }, { label: 'Confused', emoji: '😕' },
  { label: 'Overwhelmed', emoji: '😵' }, { label: 'Proud', emoji: '😎' }, { label: 'Scared', emoji: '😨' },
];

export default function EmotionsScreen() {
  const [weatherState, setWeatherState] = useState('sunny');
  const [inputText, setInputText] = useState('');
  const [response, setResponse] = useState('');
  const [suggestion, setSuggestion] = useState('');
  const [showCamera, setShowCamera] = useState(false);
  const [permission, requestPermission] = useCameraPermissions();

  const handleMoodSelect = async (mood: string) => {
    try {
      const res = await axios.post(`${process.env.EXPO_PUBLIC_API_URL || 'http://localhost:3000'}/mood/${mockUserId}/infer`, {
        weatherState: weatherState,
        inputText: mood
      });
      setWeatherState(res.data.weatherState);
      setResponse(res.data.empathicResponse);
      setSuggestion(res.data.activitySuggestion);
    } catch (err) {
      console.log(err);
    }
  };

  if (showCamera) {
    if (!permission?.granted) {
      return (
        <View style={styles.container}>
          <Text style={{ fontFamily: 'Nunito' }}>We need your permission to show the camera</Text>
          <TouchableOpacity style={styles.btn} onPress={requestPermission}>
            <Text style={styles.btnText}>Grant Permission</Text>
          </TouchableOpacity>
        </View>
      );
    }
    return (
      <View style={styles.container}>
        <CameraView style={styles.camera} facing="front">
          <TouchableOpacity style={styles.closeCam} onPress={() => setShowCamera(false)}>
            <Text style={styles.closeCamText}>Close</Text>
          </TouchableOpacity>
        </CameraView>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <View style={[styles.weatherScene, weatherState === 'stormy' ? {backgroundColor: '#555'} : {}]}>
        {weatherState === 'sunny' && <Text style={{fontSize: 100}}>☀️</Text>}
        {weatherState === 'stormy' && <Text style={{fontSize: 100}}>⛈️</Text>}
        {weatherState === 'cloudy' && <Text style={{fontSize: 100}}>☁️</Text>}
        
        {response ? (
          <View style={styles.speechBubble}>
            <Text style={styles.bubbleText}>{response}</Text>
          </View>
        ) : null}
      </View>

      <View style={styles.grid}>
        {emojis.map((e, i) => (
          <TouchableOpacity key={i} style={styles.gridBtn} onPress={() => handleMoodSelect(e.label)}>
            <Text style={styles.gridEmoji}>{e.emoji}</Text>
            <Text style={styles.gridLabel}>{e.label}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <TextInput
        style={styles.input}
        placeholder="How do you feel? (you don't have to)"
        value={inputText}
        onChangeText={setInputText}
        onSubmitEditing={() => handleMoodSelect(inputText)}
      />

      <TouchableOpacity style={styles.camBtn} onPress={() => setShowCamera(true)}>
        <MaterialIcons name="camera-alt" size={24} color="#fff" />
        <Text style={styles.camBtnText}>Let Bloom see your face</Text>
      </TouchableOpacity>

      {suggestion ? (
        <View style={styles.suggestionCard}>
          <Text style={styles.suggestionText}>{suggestion}</Text>
        </View>
      ) : null}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff9f4' },
  weatherScene: { height: 250, backgroundColor: '#87CEEB', justifyContent: 'center', alignItems: 'center' },
  speechBubble: { position: 'absolute', top: 20, right: 20, backgroundColor: '#fff', padding: 10, borderRadius: 10, maxWidth: 150 },
  bubbleText: { fontFamily: 'Baloo 2', fontSize: 18 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', padding: 10 },
  gridBtn: { width: 80, height: 80, justifyContent: 'center', alignItems: 'center', margin: 5, backgroundColor: '#fff', borderRadius: 10, elevation: 2, shadowColor: '#000', shadowOffset: {width: 0, height: 1}, shadowOpacity: 0.1 },
  gridEmoji: { fontSize: 32 },
  gridLabel: { fontFamily: 'Nunito', fontSize: 12, marginTop: 5 },
  input: { backgroundColor: '#fff', margin: 20, padding: 15, borderRadius: 10, fontFamily: 'Nunito', fontSize: 16, minHeight: 48 },
  camBtn: { flexDirection: 'row', backgroundColor: '#ff9f7f', marginHorizontal: 20, padding: 15, borderRadius: 10, alignItems: 'center', justifyContent: 'center', minHeight: 48 },
  camBtnText: { color: '#fff', fontFamily: 'Nunito', fontSize: 16, fontWeight: 'bold', marginLeft: 10 },
  suggestionCard: { backgroundColor: '#fff', margin: 20, padding: 15, borderRadius: 10, elevation: 2 },
  suggestionText: { fontFamily: 'Nunito', fontSize: 16, color: '#333' },
  btn: { backgroundColor: '#ff9f7f', padding: 15, borderRadius: 10, alignItems: 'center', margin: 20 },
  btnText: { color: '#fff', fontFamily: 'Nunito', fontWeight: 'bold' },
  camera: { flex: 1, height: 400 },
  closeCam: { position: 'absolute', bottom: 20, alignSelf: 'center', backgroundColor: '#ff9f7f', padding: 10, borderRadius: 10 },
  closeCamText: { color: '#fff', fontFamily: 'Nunito' }
});
