import React from 'react';
import { View, Text, ScrollView, StyleSheet, ActivityIndicator, RefreshControl } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useWeatherData } from '../hooks/useWeatherData';
import { getWeatherTheme } from '../utils/weatherTheme';

const formatDate = (timestamp) => {
  const days = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'];
  const date = new Date(timestamp * 1000);
  return days[date.getDay()];
};

const HourlyItem = ({ item }) => (
  <View style={styles.hourlyItem}>
    <Text style={styles.hourText}>{new Date(item.dt * 1000).getHours()}:00</Text>
    <Text style={styles.iconText}>{getWeatherTheme(item.weather[0].id).icon}</Text>
    <Text style={styles.tempText}>{Math.round(item.temp)}°</Text>
  </View>
);

const DailyItem = ({ item }) => (
  <View style={styles.dailyRow}>
    <Text style={styles.dayText}>{formatDate(item.dt)}</Text>
    <Text style={styles.iconText}>{getWeatherTheme(item.weather[0].id).icon}</Text>
    <Text style={styles.tempText}>{Math.round(item.temp.day)}° / {Math.round(item.temp.night)}°</Text>
  </View>
);

export default function WeatherScreen() {
  const { weather, loading, error } = useWeatherData();

  if (loading) return <View style={styles.center}><ActivityIndicator size="large" color="#fff" /></View>;
  if (error) return <View style={styles.center}><Text style={{color:'#fff'}}>{error}</Text></View>;

  const theme = getWeatherTheme(weather.current.weather[0].id);

  return (
    <LinearGradient colors={theme.gradient} style={styles.container}>
      <ScrollView 
        contentContainerStyle={styles.scroll}
        refreshControl={<RefreshControl refreshing={loading} onRefresh={() => useWeatherData()} tintColor="#fff"/>}
      >
            {/* Clima Actual */}
        <View style={styles.header}>
        <Text style={styles.title}>
            {weather.timezone || 'Tu ubicación'}  {/* 👈 Ahora es seguro */}
        </Text>
        <Text style={styles.currentTemp}>{Math.round(weather.current.temp)}°C</Text>
        <Text style={styles.description}>
            {weather.current.weather[0].description.charAt(0).toUpperCase() + 
            weather.current.weather[0].description.slice(1)}
        </Text>
        <View style={styles.row}>
            <Text style={styles.sub}>💧 {weather.current.humidity}%</Text>
            <Text style={styles.sub}>💨 {Math.round(weather.current.wind_speed * 3.6)} km/h</Text>
        </View>
</View>

        {/* Por Horas */}
        <Text style={styles.sectionTitle}>Próximas horas</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.horizontalScroll}>
          {weather.hourly.slice(0, 24).map((h, i) => <HourlyItem key={i} item={h} />)}
        </ScrollView>

        {/* Por Días */}
        <Text style={styles.sectionTitle}>Próximos días</Text>
        {weather.daily.map((d, i) => <DailyItem key={i} item={d} />)}
      </ScrollView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  scroll: { padding: 20, paddingTop: 60 },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#222' },
  title: { fontSize: 24, fontWeight: '600', color: '#fff', marginBottom: 5 },
  currentTemp: { fontSize: 72, fontWeight: 'bold', color: '#fff' },
  description: { fontSize: 18, color: '#eee', marginBottom: 15, textTransform: 'capitalize' },
  row: { flexDirection: 'row', gap: 20, marginBottom: 20 },
  sub: { fontSize: 16, color: '#ddd' },
  sectionTitle: { fontSize: 20, fontWeight: '600', color: '#fff', marginTop: 15, marginBottom: 10 },
  horizontalScroll: { marginBottom: 20 },
  hourlyItem: { alignItems: 'center', marginRight: 15, padding: 10, backgroundColor: 'rgba(255,255,255,0.15)', borderRadius: 15 },
  dailyRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: 'rgba(255,255,255,0.2)' },
  hourText: { color: '#fff', fontSize: 14, marginBottom: 5 },
  dayText: { color: '#fff', fontSize: 16, fontWeight: '500' },
  iconText: { fontSize: 22 },
  tempText: { color: '#fff', fontSize: 16, fontWeight: '600' }
});