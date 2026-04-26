import { Stack } from 'expo-router';
import { View, StyleSheet } from 'react-native';
import { CompanionFace } from '../components/CompanionFace';
import { OfflineBanner } from '../components/OfflineBanner';

export default function Layout() {
  return (
    <View style={styles.container}>
      <OfflineBanner />
      <CompanionFace weatherState="sunny" />
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="(tabs)" />
      </Stack>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff9f4',
  }
});
