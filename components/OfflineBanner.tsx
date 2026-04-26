import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';

export const OfflineBanner = () => {
  const [isOffline, setIsOffline] = useState(false);

  useEffect(() => {
    // In a real app we'd use NetInfo from @react-native-community/netinfo
    // Simulating online for now, but we can set this via a mock hook
    setIsOffline(false);
  }, []);

  if (!isOffline) return null;

  return (
    <View style={styles.banner}>
      <Text style={styles.text}>You are currently offline. Some features may be limited.</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  banner: {
    backgroundColor: '#ffb347',
    padding: 10,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'absolute',
    top: 0,
    width: '100%',
    zIndex: 99,
  },
  text: {
    color: '#fff',
    fontFamily: 'Nunito',
    fontWeight: 'bold',
  }
});
