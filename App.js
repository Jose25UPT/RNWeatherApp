// App.js
import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaView } from 'react-native'; // ✅ Nativa, sin warnings
import Constants from 'expo-constants';
import WeatherScreen from './src/components/WeatherScreen';

export default function App() {
  // 👇 Solo logs de diagnóstico (puedes quitarlos cuando funcione)
  const apiKey = Constants.expoConfig?.extra?.openWeatherApiKey;
  
  React.useEffect(() => {
    if (__DEV__) {
      console.log('🔑 API Key:', {
        existe: !!apiKey,
        length: apiKey?.length,
        first5: apiKey?.substring(0, 5),
      });
    }
  }, [apiKey]);

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#000' }}>
      <StatusBar style="light" />
      <WeatherScreen />
    </SafeAreaView>
  );
}