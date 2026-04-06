import { useState, useEffect } from 'react';
import * as Location from 'expo-location';
import { fetchWeather } from '../services/weatherApi';

export const useWeatherData = () => {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const init = async () => {
      try {
        let { status } = await Location.requestForegroundPermissionsAsync();
        if (status !== 'granted') {
          setError('Permiso de ubicación denegado. Usando ubicación por defecto.');
          // Fallback: Ciudad de México
          const data = await fetchWeather(19.4326, -99.1332);
          setWeather(data);
          return;
        }

        const location = await Location.getCurrentPositionAsync({});
        const data = await fetchWeather(location.coords.latitude, location.coords.longitude);
        setWeather(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    init();
  }, []);

  return { weather, loading, error };
};