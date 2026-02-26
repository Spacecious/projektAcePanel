import { BottomTabBar } from '@react-navigation/bottom-tabs';
import { Tabs } from 'expo-router';
import Ionicons from '@expo/vector-icons/Ionicons';

export default function TabLayout() {
  return (
    <Tabs 
    screenOptions={{
    headerTintColor: '#1d3557',
    tabBarActiveTintColor: '#254e7b',
    headerStyle: { 
        backgroundColor: '#1d3557',
    }, 
    headerShadowVisible: false,
    tabBarStyle: {
        backgroundColor: '#1d3557',
        borderTopWidth: 0,
    },
    }}
    >
      <Tabs.Screen name="index" 
      options={{ 
        title: 'Home', 
        tabBarIcon: ({ color, focused }) => (
            <Ionicons name={focused ? 'home-sharp' : 'home-outline'} color={color} size={24} />)
        }} />

      <Tabs.Screen name="about"
      options={{ 
        title: 'About',
        tabBarIcon: ({ color, focused }) => (
            <Ionicons name={focused ? 'book-sharp' : 'book-outline'} color={color} size={24} />
          )
        }} />

      <Tabs.Screen name="store" 
      options={{ 
        title: 'Store',
        tabBarIcon: ({ color, focused }) => (
            <Ionicons name={focused ? 'bag-sharp' : 'bag-outline'} color={color} size={24} />
          )
        }} />

      <Tabs.Screen name="Contact" 
      options={{ 
        title: 'Contact',
        tabBarIcon: ({ color, focused }) => (
            <Ionicons name={focused ? 'call-sharp' : 'call-outline'} color={color} size={24} />
          )
        }} />
    </Tabs>
  );
}
