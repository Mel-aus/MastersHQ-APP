import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import {
  useFonts,
  Inter_400Regular,
  Inter_500Medium,
  Inter_600SemiBold,
} from '@expo-google-fonts/inter';
import { AthleteProvider } from './src/context/AthleteContext';
import { NavigationProvider } from './src/context/NavigationContext';
import { RootScreen } from './src/RootScreen';
import { colors } from './src/theme/tokens';
import { View } from 'react-native';

export default function App() {
  const [fontsLoaded] = useFonts({
    Inter_400Regular,
    Inter_500Medium,
    Inter_600SemiBold,
  });

  if (!fontsLoaded) {
    return <View style={{ flex: 1, backgroundColor: colors.bg }} />;
  }

  return (
    <SafeAreaProvider>
      <AthleteProvider>
        <NavigationProvider>
          <RootScreen />
        </NavigationProvider>
      </AthleteProvider>
      <StatusBar style="light" />
    </SafeAreaProvider>
  );
}
