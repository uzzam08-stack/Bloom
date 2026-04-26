import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Modal } from 'react-native';
import LottieView from 'lottie-react-native';

const affirmations = [
  "You're doing great!",
  "Take your time, I'm here.",
  "You're making wonderful progress.",
  "It's okay to feel however you feel.",
  "I'm proud of you!",
];

export const CompanionFace = ({ weatherState }: { weatherState: string }) => {
  const [showAffirmation, setShowAffirmation] = useState(false);
  const [affirmation, setAffirmation] = useState("");

  const handleTap = () => {
    const random = affirmations[Math.floor(Math.random() * affirmations.length)];
    setAffirmation(random);
    setShowAffirmation(true);
    setTimeout(() => setShowAffirmation(false), 3000);
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={handleTap} style={styles.companion}>
        <Text style={styles.emoji}>{weatherState === 'stormy' ? '😟' : '🌻'}</Text>
      </TouchableOpacity>
      
      {showAffirmation && (
        <View style={styles.bubble}>
          <Text style={styles.bubbleText}>{affirmation}</Text>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    top: 50,
    left: 20,
    zIndex: 100,
  },
  companion: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: '#ffb347',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    elevation: 5,
  },
  emoji: {
    fontSize: 32,
  },
  bubble: {
    position: 'absolute',
    top: 70,
    left: 0,
    backgroundColor: '#fff',
    padding: 10,
    borderRadius: 10,
    width: 150,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    elevation: 3,
  },
  bubbleText: {
    fontFamily: 'Nunito',
    fontSize: 14,
    color: '#333',
  }
});
