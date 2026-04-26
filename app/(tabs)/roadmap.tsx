import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Modal } from 'react-native';
import Svg, { Circle, Line, Text as SvgText } from 'react-native-svg';
import axios from 'axios';

const mockUserId = "user123";

export default function RoadmapScreen() {
  const [profileExists, setProfileExists] = useState(false);
  const [milestones, setMilestones] = useState([
    { id: '1', title: 'Start', readiness: 90, x: 100, y: 100 },
    { id: '2', title: 'Say Hello', readiness: 60, x: 200, y: 200 },
    { id: '3', title: 'Order Food', readiness: 30, x: 100, y: 300 }
  ]);
  const [selectedNode, setSelectedNode] = useState<any>(null);

  useEffect(() => {
    // Check if profile exists
    setProfileExists(true);
  }, []);

  const handleNodeTap = (node: any) => {
    setSelectedNode(node);
  };

  const handlePracticed = () => {
    axios.post(`${process.env.EXPO_PUBLIC_API_URL || 'http://localhost:3000'}/roadmap/${mockUserId}/session-score`, {
      sessionLog: "Practiced today",
      milestoneId: selectedNode.id
    }).catch(console.log);
    setSelectedNode(null);
  };

  return (
    <View style={styles.container}>
      <View style={styles.pill}>
        <Text style={styles.pillText}>Next for you: Say Hello</Text>
      </View>
      <ScrollView horizontal contentContainerStyle={{ width: 500, height: 600 }}>
        <Svg width="500" height="600">
          {/* Edges */}
          <Line x1="100" y1="100" x2="200" y2="200" stroke="#ccc" strokeWidth="2" />
          <Line x1="200" y1="200" x2="100" y2="300" stroke="#ccc" strokeWidth="2" />
          {/* Nodes */}
          {milestones.map((m, i) => (
            <React.Fragment key={i}>
              <Circle 
                cx={m.x} cy={m.y} 
                r={m.readiness > 80 ? 28 : (m.readiness > 40 ? 24 : 20)} 
                fill={m.readiness > 80 ? '#4caf50' : (m.readiness > 40 ? '#ffb347' : '#9e9e9e')} 
                onPress={() => handleNodeTap(m)}
              />
              <SvgText x={m.x} y={m.y + 40} fill="#333" fontSize="14" textAnchor="middle">
                {m.title}
              </SvgText>
            </React.Fragment>
          ))}
        </Svg>
      </ScrollView>

      {selectedNode && (
        <View style={styles.bottomSheet}>
          <Text style={styles.sheetTitle}>{selectedNode.title}</Text>
          <Text style={styles.sheetText}>1. Take a breath</Text>
          <Text style={styles.sheetText}>2. Smile</Text>
          <Text style={styles.sheetText}>3. Say Hi</Text>
          <TouchableOpacity style={styles.btn} onPress={handlePracticed}>
            <Text style={styles.btnText}>I practised this today</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff9f4' },
  pill: { 
    position: 'absolute', top: 20, alignSelf: 'center', backgroundColor: '#fff', 
    padding: 10, borderRadius: 20, zIndex: 10, elevation: 3, shadowColor: '#000', shadowOffset: {width: 0, height: 2}, shadowOpacity: 0.1 
  },
  pillText: { fontFamily: 'Nunito', fontSize: 16, color: '#333' },
  bottomSheet: {
    position: 'absolute', bottom: 0, width: '100%', backgroundColor: '#fff', 
    padding: 20, borderTopLeftRadius: 20, borderTopRightRadius: 20, elevation: 10,
    shadowColor: '#000', shadowOffset: {width: 0, height: -2}, shadowOpacity: 0.1
  },
  sheetTitle: { fontFamily: 'Baloo 2', fontSize: 24, marginBottom: 10 },
  sheetText: { fontFamily: 'Nunito', fontSize: 16, marginBottom: 5 },
  btn: {
    backgroundColor: '#4caf50', padding: 15, borderRadius: 10, alignItems: 'center', marginTop: 15, minHeight: 48, justifyContent: 'center'
  },
  btnText: { color: '#fff', fontFamily: 'Nunito', fontSize: 18, fontWeight: 'bold' }
});
