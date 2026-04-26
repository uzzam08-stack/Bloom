import { Tabs } from 'expo-router';
import { MaterialIcons } from '@expo/vector-icons';

export default function TabLayout() {
  return (
    <Tabs screenOptions={{ 
      headerShown: true, 
      tabBarActiveTintColor: '#ff9f7f',
      tabBarInactiveTintColor: '#ccc',
      tabBarStyle: { backgroundColor: '#fff', borderTopWidth: 0, elevation: 5 },
      headerStyle: { backgroundColor: '#fff9f4' },
      headerTitleStyle: { fontFamily: 'Baloo 2', color: '#333' }
    }}>
      <Tabs.Screen
        name="roadmap"
        options={{
          title: 'Roadmap',
          tabBarIcon: ({ color }) => <MaterialIcons name="map" size={28} color={color} />,
        }}
      />
      <Tabs.Screen
        name="emotions"
        options={{
          title: 'Emotions',
          tabBarIcon: ({ color }) => <MaterialIcons name="mood" size={28} color={color} />,
        }}
      />
      <Tabs.Screen
        name="mirror"
        options={{
          title: 'Mirror Me',
          tabBarIcon: ({ color }) => <MaterialIcons name="people" size={28} color={color} />,
        }}
      />
      <Tabs.Screen
        name="caregiver-settings"
        options={{
          title: 'Care Circle',
          tabBarIcon: ({ color }) => <MaterialIcons name="favorite" size={28} color={color} />,
        }}
      />
    </Tabs>
  );
}
