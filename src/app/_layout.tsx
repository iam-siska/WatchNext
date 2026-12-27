import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import React from 'react';
import { WatchlistProvider } from '../data/store';
import { colors } from '../styles/tokens';

export default function RootLayout() {
  return (
    <WatchlistProvider>
      <StatusBar style="dark" />
      <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: colors.bg } }}>
        <Stack.Screen name="add" options={{ presentation: 'modal' }} />
        <Stack.Screen name="edit/[editId]" options={{ presentation: 'modal' }} />
      </Stack>
    </WatchlistProvider>
  );
}
