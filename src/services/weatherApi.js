// src/services/weatherApi.js
import Constants from 'expo-constants';

// 👇 Acceso a la API key con fallback para desarrollo
export const OPENWEATHER_API_KEY = 
  Constants.expoConfig?.extra?.openWeatherApiKey || 
  'a5d978f5b792b309f4aa7ddbc43771c9'; // ← Fallback temporal (tu key real)

const BASE_URL = 'https://api.openweathermap.org/data/2.5';

export const fetchWeather = async (lat, lon, lang = 'es') => {
  console.log('🌍 Fetching weather for:', { lat, lon, lang });
  
  if (!OPENWEATHER_API_KEY || OPENWEATHER_API_KEY.length !== 32) {
    console.error('❌ API Key inválida:', { 
      length: OPENWEATHER_API_KEY?.length,
      value: OPENWEATHER_API_KEY?.substring(0, 5) + '...' 
    });
    throw new Error('❌ API Key no configurada correctamente');
  }

  const urlCurrent = `${BASE_URL}/weather?lat=${lat}&lon=${lon}&units=metric&lang=${lang}&appid=${OPENWEATHER_API_KEY}`;
  const urlForecast = `${BASE_URL}/forecast?lat=${lat}&lon=${lon}&units=metric&lang=${lang}&appid=${OPENWEATHER_API_KEY}`;
  
  console.log('🔗 URLs:', {
    current: urlCurrent.replace(OPENWEATHER_API_KEY, '***'),
    forecast: urlForecast.replace(OPENWEATHER_API_KEY, '***'),
  });

  try {
    const [currentRes, forecastRes] = await Promise.all([
      fetch(urlCurrent),
      fetch(urlForecast)
    ]);

    // Leer respuestas como texto primero para ver errores crudos
    const [currentText, forecastText] = await Promise.all([
      currentRes.text(),
      forecastRes.text()
    ]);

    if (!currentRes.ok) {
      console.error('❌ Current API Error:', currentRes.status, currentText);
      throw new Error(`Current weather error ${currentRes.status}: ${currentText}`);
    }
    if (!forecastRes.ok) {
      console.error('❌ Forecast API Error:', forecastRes.status, forecastText);
      throw new Error(`Forecast error ${forecastRes.status}: ${forecastText}`);
    }

    const current = JSON.parse(currentText);
    const forecast = JSON.parse(forecastText);

    console.log('✅ Weather data received:', {
      location: current.name,
      temp: current.main.temp,
      weather: current.weather[0].description,
      forecast_items: forecast.list.length,
    });

    // 👇 Transformamos los datos para compatibilidad con tu UI
    return {
      current: {
        temp: current.main.temp,
        feels_like: current.main.feels_like,
        humidity: current.main.humidity,
        pressure: current.main.pressure,
        wind_speed: current.wind.speed,
        weather: current.weather,
        dt: current.dt,
      },
      hourly: forecast.list.slice(0, 8).map(item => ({
        dt: item.dt,
        temp: item.main.temp,
        weather: item.weather,
        wind_speed: item.wind.speed,
        pop: item.pop || 0,
      })),
      daily: (() => {
        const byDay = {};
        forecast.list.forEach(item => {
          const date = new Date(item.dt * 1000).toISOString().split('T')[0];
          if (!byDay[date]) byDay[date] = [];
          byDay[date].push(item);
        });
        
        return Object.values(byDay).slice(0, 7).map(day => {
          const temps = day.map(d => d.main.temp);
          return {
            dt: day[0].dt,
            temp: { day: Math.max(...temps), night: Math.min(...temps) },
            weather: day[0].weather,
            pop: Math.max(...day.map(d => d.pop || 0)),
          };
        });
      })(),
      timezone: current.name || 'Tu ubicación', 
    };
    
  } catch (error) {
    console.error('🔥 fetchWeather error:', {
      message: error.message,
      name: error.name,
    });
    throw error;
  }
};