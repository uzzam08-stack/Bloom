import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, TextInput } from 'react-native';
import ConfettiCannon from 'react-native-confetti-cannon';
import axios from 'axios';

const mockUserId = "user123";

const scenarios = [
  { id: 1, title: 'Order Food', difficulty: 1, emoji: '🍔' },
  { id: 2, title: 'Say Hello', difficulty: 1, emoji: '👋' },
  { id: 3, title: 'Make a Friend', difficulty: 2, emoji: '🤝' },
  { id: 4, title: 'Say No Kindly', difficulty: 2, emoji: '🛑' },
  { id: 5, title: 'Ask for Help', difficulty: 2, emoji: '🙋' },
  { id: 6, title: 'Job Interview', difficulty: 3, emoji: '💼' },
];

export default function MirrorScreen() {
  const [activeScenario, setActiveScenario] = useState<any>(null);
  const [conversation, setConversation] = useState<any[]>([]);
  const [confidence, setConfidence] = useState(0);
  const [options, setOptions] = useState<string[]>([]);
  const [finished, setFinished] = useState(false);

  const startScenario = async (scenario: any) => {
    setActiveScenario(scenario);
    setConversation([]);
    setConfidence(0);
    setFinished(false);
    
    // Call backend
    try {
      const res = await axios.post(`${process.env.EXPO_PUBLIC_API_URL || 'http://localhost:3000'}/mirror/${mockUserId}/session/turn`, {
        conversation: [],
        systemPrompt: `Scenario: ${scenario.title}`
      });
      setConversation([{ role: 'assistant', content: res.data.reply }]);
      setOptions(res.data.responseOptions || ["Hi", "Okay", "Bye"]);
    } catch (err) {
      console.log(err);
      setConversation([{ role: 'assistant', content: "Hello! Let's practice." }]);
      setOptions(["Hi", "Okay", "Bye"]);
    }
  };

  const handleTurn = async (text: string) => {
    const newConv = [...conversation, { role: 'user', content: text }];
    setConversation(newConv);
    
    try {
      const res = await axios.post(`${process.env.EXPO_PUBLIC_API_URL || 'http://localhost:3000'}/mirror/${mockUserId}/session/turn`, {
        conversation: newConv,
        systemPrompt: `Scenario: ${activeScenario.title}`
      });
      setConversation([...newConv, { role: 'assistant', content: res.data.reply }]);
      setOptions(res.data.responseOptions || ["Hi", "Okay", "Bye"]);
      setConfidence(c => Math.min(100, c + (res.data.confidenceDelta || 10)));
      if (newConv.length >= 10) setFinished(true);
    } catch (err) {
      console.log(err);
    }
  };

  if (finished) {
    return (
      <View style={styles.container}>
        <ConfettiCannon count={200} origin={{x: -10, y: 0}} />
        <Text style={styles.title}>Great Job!</Text>
        <Text style={{ fontFamily: 'Nunito', fontSize: 18, marginVertical: 20 }}>Confidence Score: {confidence}%</Text>
        <TouchableOpacity style={styles.btn} onPress={() => setActiveScenario(null)}>
          <Text style={styles.btnText}>Back to Scenarios</Text>
        </TouchableOpacity>
      </View>
    );
  }

  if (activeScenario) {
    return (
      <View style={styles.container}>
        <View style={styles.confBar}>
          <View style={[styles.confFill, { width: `${confidence}%` }]} />
        </View>
        
        <ScrollView style={styles.chatArea}>
          {conversation.map((msg, i) => (
            <View key={i} style={[styles.bubble, msg.role === 'user' ? styles.userBubble : styles.botBubble]}>
              <Text style={styles.bubbleText}>{msg.content}</Text>
            </View>
          ))}
        </ScrollView>

        <View style={styles.inputArea}>
          {options.map((opt, i) => (
            <TouchableOpacity key={i} style={styles.optBtn} onPress={() => handleTurn(opt)}>
              <Text style={styles.optBtnText}>{opt}</Text>
            </TouchableOpacity>
          ))}
          <TouchableOpacity style={[styles.btn, { backgroundColor: '#ccc' }]} onPress={() => setFinished(true)}>
            <Text style={styles.btnText}>Finish</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.grid}>
      {scenarios.map((s, i) => (
        <TouchableOpacity key={i} style={styles.card} onPress={() => startScenario(s)}>
          <Text style={styles.cardEmoji}>{s.emoji}</Text>
          <Text style={styles.cardTitle}>{s.title}</Text>
          <Text style={styles.cardDiff}>{'★'.repeat(s.difficulty)}</Text>
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff9f4' },
  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', padding: 10 },
  card: { width: '45%', backgroundColor: '#fff', margin: '2.5%', padding: 20, borderRadius: 15, alignItems: 'center', elevation: 3, shadowColor: '#000', shadowOffset: {width:0, height:2}, shadowOpacity: 0.1 },
  cardEmoji: { fontSize: 40, marginBottom: 10 },
  cardTitle: { fontFamily: 'Baloo 2', fontSize: 18, textAlign: 'center' },
  cardDiff: { color: '#ffb347', marginTop: 5 },
  confBar: { height: 10, backgroundColor: '#e0e0e0', margin: 20, borderRadius: 5 },
  confFill: { height: '100%', backgroundColor: '#4caf50', borderRadius: 5 },
  chatArea: { flex: 1, padding: 10 },
  bubble: { padding: 15, borderRadius: 20, marginVertical: 5, maxWidth: '80%' },
  userBubble: { backgroundColor: '#ff9f7f', alignSelf: 'flex-end', borderBottomRightRadius: 0 },
  botBubble: { backgroundColor: '#fff', alignSelf: 'flex-start', borderBottomLeftRadius: 0 },
  bubbleText: { fontFamily: 'Nunito', fontSize: 16, color: '#333' },
  inputArea: { padding: 20, backgroundColor: '#fff', borderTopWidth: 1, borderColor: '#eee' },
  optBtn: { backgroundColor: '#ffb347', padding: 15, borderRadius: 10, marginVertical: 5, alignItems: 'center', minHeight: 48 },
  optBtnText: { color: '#fff', fontFamily: 'Nunito', fontSize: 16, fontWeight: 'bold' },
  title: { fontFamily: 'Baloo 2', fontSize: 32, alignSelf: 'center', marginTop: 50 },
  btn: { backgroundColor: '#ff9f7f', padding: 15, borderRadius: 10, alignItems: 'center', minHeight: 48, justifyContent: 'center', marginTop: 10 },
  btnText: { color: '#fff', fontFamily: 'Nunito', fontWeight: 'bold' }
});
