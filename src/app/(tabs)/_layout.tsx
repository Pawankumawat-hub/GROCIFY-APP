import { useGroceryStore } from '@/src/store/grocery-store';
import { useAuth } from '@clerk/expo';
import { Ionicons } from '@expo/vector-icons';
import { Redirect, Tabs } from 'expo-router';
import { useColorScheme } from 'nativewind';
import { useEffect } from 'react';

export default function TabsLayout() {
  const { isSignedIn, isLoaded } = useAuth()

  const {loadItems, items} = useGroceryStore()

  const { colorScheme } = useColorScheme()
  const isDark = colorScheme === 'dark'
  const tabtintColor = isDark ? 'hsl(142 70% 54%)' : 'hsl(147 70% 33%)'

  useEffect(() => {
    loadItems();
  }, []);


  if (!isLoaded) {
    return null
  }

  if (!isSignedIn) {
    return <Redirect href="/(auth)/sing-in" />
  }

  return (
    <Tabs screenOptions={{
      headerShown: false,
      tabBarActiveTintColor: tabtintColor,
    }}  >
      <Tabs.Screen
        name="index"
        options={{
          title: "Home",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="list" size={size} color={color} />
          ),
        }}
      />

      <Tabs.Screen
        name="planner"
        options={{
          title: "Planner",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="add-circle" size={size} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="insights"
        options={{
          title: "Insights",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="analytics-sharp" size={size} color={color} />
          ),
        }}
      />
    </Tabs>
  );
}