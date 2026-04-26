import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';

export default function HomeScreen() {
  const [selectedEmotion, setSelectedEmotion] = useState('Happy');

  const emotions = [
    { label: 'Happy', emoji: '😋' },
    { label: 'Tired', emoji: '😴' },
    { label: 'Upset', emoji: '😤' },
    { label: 'Excited', emoji: '🤩' },
  ];

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      {/* Header Card */}
      <View style={styles.headerCard}>
        <View style={styles.headerTop}>
          <View style={styles.avatarContainer}>
            <Text style={styles.avatarEmoji}>🌻</Text>
          </View>
          <View style={styles.headerTextContainer}>
            <Text style={styles.headerTitle}>Hey, superstar! 🌟</Text>
            <Text style={styles.headerSubtitle}>You are amazing just as you are</Text>
          </View>
          <View style={styles.statusDot} />
        </View>
      </View>

      {/* Emotions Selector */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.emotionsContainer}>
        {emotions.map((emotion) => (
          <TouchableOpacity
            key={emotion.label}
            style={[
              styles.emotionBtn,
              selectedEmotion === emotion.label && styles.emotionBtnSelected
            ]}
            onPress={() => setSelectedEmotion(emotion.label)}
          >
            <Text style={styles.emotionEmoji}>{emotion.emoji}</Text>
            <Text style={styles.emotionLabel}>{emotion.label}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Message Bubble */}
      <View style={styles.messageBubble}>
        <Text style={styles.messageText}>
          🌻 "Good morning! Let's make today wonderful together!"
        </Text>
      </View>

      {/* Categories */}
      <View style={styles.categoriesContainer}>
        <TouchableOpacity style={styles.categoryActive}>
          <Text style={styles.categoryTextActive}>🗺️ Life Guide</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.categoryInactive}>
          <Text style={styles.categoryText}>🔍 Tasks</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.categoryInactive}>
          <Text style={styles.categoryText}>💛 Feelings</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.categoryInactive}>
          <Text style={styles.categoryText}>🌱 Grow</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.sectionTitle}>4 UNIQUE FEATURES</Text>

      {/* Feature Card 1 */}
      <View style={styles.featureCard}>
        <View style={styles.featureHeader}>
          <View style={styles.featureIconContainer}>
            <Text style={styles.featureIcon}>🗺️</Text>
          </View>
          <View style={styles.featureTextContainer}>
            <Text style={styles.featureTitle}>Life Roadmap AI</Text>
            <Text style={styles.featureDesc}>
              Personalized life milestones — childhood to adulthood — adapted to the user's pace, not society's
            </Text>
          </View>
        </View>
        <View style={styles.tagsContainer}>
          <Text style={styles.tagUnique}>✦ Unique Feature 1</Text>
          <Text style={styles.tagAi}>AI-Powered</Text>
        </View>
        <View style={styles.progressContainer}>
          <View style={styles.progressBarBg}>
            <View style={[styles.progressBarFill, { width: '42%' }]} />
          </View>
          <Text style={styles.progressText}>42%</Text>
        </View>
      </View>

      {/* Feature Card 2 */}
      <View style={styles.featureCard}>
        <View style={styles.featureHeader}>
          <View style={styles.featureIconContainer}>
            <Text style={styles.featureIcon}>☁️</Text>
          </View>
          <View style={styles.featureTextContainer}>
            <Text style={styles.featureTitle}>Emotion Weather Map</Text>
            <Text style={styles.featureDesc}>
              Visual emotional landscape — AI maps feelings to weather metaphors so users can express the inexpressible
            </Text>
          </View>
        </View>
        <View style={styles.tagsContainer}>
          <Text style={styles.tagUnique}>✦ Unique Feature 2</Text>
          <Text style={styles.tagNlp}>NLP-Driven</Text>
        </View>
      </View>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff9f4',
  },
  content: {
    padding: 20,
    paddingTop: 60,
  },
  headerCard: {
    backgroundColor: '#ffb347',
    borderRadius: 20,
    padding: 20,
    marginBottom: 20,
  },
  headerTop: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatarContainer: {
    width: 50,
    height: 50,
    backgroundColor: '#fff',
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  avatarEmoji: {
    fontSize: 24,
  },
  headerTextContainer: {
    flex: 1,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 4,
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#fff',
    opacity: 0.9,
  },
  statusDot: {
    width: 10,
    height: 10,
    backgroundColor: '#4caf50',
    borderRadius: 5,
    position: 'absolute',
    top: 0,
    right: 0,
  },
  emotionsContainer: {
    flexDirection: 'row',
    marginBottom: 20,
  },
  emotionBtn: {
    backgroundColor: '#fff',
    paddingVertical: 10,
    paddingHorizontal: 15,
    borderRadius: 20,
    marginRight: 10,
    alignItems: 'center',
    flexDirection: 'column',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
    minWidth: 70,
  },
  emotionBtnSelected: {
    borderWidth: 2,
    borderColor: '#ff9f7f',
  },
  emotionEmoji: {
    fontSize: 24,
    marginBottom: 4,
  },
  emotionLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: '#333',
  },
  messageBubble: {
    backgroundColor: '#ffcc80',
    padding: 15,
    borderRadius: 15,
    borderTopLeftRadius: 0,
    marginBottom: 20,
  },
  messageText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 15,
  },
  categoriesContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 25,
  },
  categoryActive: {
    backgroundColor: '#ff9f7f',
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 15,
  },
  categoryTextActive: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 12,
  },
  categoryInactive: {
    paddingVertical: 8,
    paddingHorizontal: 12,
  },
  categoryText: {
    color: '#888',
    fontWeight: 'bold',
    fontSize: 12,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#ff9f7f',
    marginBottom: 15,
    letterSpacing: 1,
  },
  featureCard: {
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 20,
    marginBottom: 15,
    shadowColor: '#ff9f7f',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 4,
  },
  featureHeader: {
    flexDirection: 'row',
    marginBottom: 15,
  },
  featureIconContainer: {
    width: 40,
    height: 40,
    backgroundColor: '#fff9f4',
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  featureIcon: {
    fontSize: 20,
  },
  featureTextContainer: {
    flex: 1,
  },
  featureTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 4,
  },
  featureDesc: {
    fontSize: 13,
    color: '#666',
    lineHeight: 18,
  },
  tagsContainer: {
    flexDirection: 'row',
    marginBottom: 15,
  },
  tagUnique: {
    color: '#9c27b0',
    backgroundColor: '#f3e5f5',
    paddingVertical: 4,
    paddingHorizontal: 8,
    borderRadius: 10,
    fontSize: 11,
    fontWeight: 'bold',
    marginRight: 10,
  },
  tagAi: {
    color: '#2196f3',
    backgroundColor: '#e3f2fd',
    paddingVertical: 4,
    paddingHorizontal: 8,
    borderRadius: 10,
    fontSize: 11,
    fontWeight: 'bold',
  },
  tagNlp: {
    color: '#ffb300',
    backgroundColor: '#fff8e1',
    paddingVertical: 4,
    paddingHorizontal: 8,
    borderRadius: 10,
    fontSize: 11,
    fontWeight: 'bold',
  },
  progressContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  progressBarBg: {
    flex: 1,
    height: 6,
    backgroundColor: '#ffe0b2',
    borderRadius: 3,
    marginRight: 10,
  },
  progressBarFill: {
    height: '100%',
    backgroundColor: '#ff9f7f',
    borderRadius: 3,
  },
  progressText: {
    fontSize: 12,
    color: '#888',
    fontWeight: 'bold',
  },
});

