import React from 'react';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { StatusBar } from 'expo-status-bar';
import { useSettingsStore } from './store/settingsStore';
import './utils/i18n';
import { Slot } from 'expo-router';

export default function App() {
  // This component is now much simpler and just sets up the root providers
  // and the main navigation component from Expo Router.
  const language = useSettingsStore((state) => state.language);

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <StatusBar style="auto" />
      <Slot />
    </GestureHandlerRootView>
  );
}
