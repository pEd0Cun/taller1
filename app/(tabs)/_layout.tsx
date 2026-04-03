import { Tabs } from 'expo-router';
import React from 'react';

import { HapticTab } from '@/components/haptic-tab';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';
import { UserProvider } from '@/context/UserContext';
import { useUser } from '@/context/UserContext';


export default function RootLayout() {
  const colorScheme = useColorScheme();

  return (
    <UserProvider>
      <RootContent />
    </UserProvider>
  );
}

function RootContent() {
  const { user } = useUser();

  return (
    <ThemeProvider value={user.darkMode ? DarkTheme : DefaultTheme}>
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="modal" />
      </Stack>

      <StatusBar style={user.darkMode ? "light" : "dark"} />
    </ThemeProvider>
  );
}