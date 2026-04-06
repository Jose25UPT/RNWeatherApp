// app.config.js ← Debe estar en la RAÍZ, junto a package.json
require('dotenv').config();

module.exports = ({ config }) => {
  return {
    ...config,
    name: config?.name || 'WeatherApp',
    slug: config?.slug || 'weather-app',
    version: config?.version || '1.0.0',
    orientation: config?.orientation || 'portrait',
    icon: config?.icon || './assets/icon.png',
    userInterfaceStyle: config?.userInterfaceStyle || 'light',
    splash: {
      image: config?.splash?.image || './assets/splash.png',
      resizeMode: config?.splash?.resizeMode || 'contain',
      backgroundColor: config?.splash?.backgroundColor || '#ffffff',
    },
    ios: {
      supportsTablet: config?.ios?.supportsTablet || true,
    },
    android: {
      adaptiveIcon: {
        foregroundImage: config?.android?.adaptiveIcon?.foregroundImage || './assets/adaptive-icon.png',
        backgroundColor: config?.android?.adaptiveIcon?.backgroundColor || '#ffffff',
      },
      permissions: ['ACCESS_FINE_LOCATION', 'ACCESS_COARSE_LOCATION'],
      package: config?.android?.package || 'com.weatherapp.app',
    },
    web: {
      favicon: config?.web?.favicon || './assets/favicon.png',
    },
    // 👇 AQUÍ ESTÁ LA CLAVE: Inyectar la variable de entorno
    extra: {
      ...config?.extra,
      openWeatherApiKey: process.env.OPENWEATHER_API_KEY,
    },
    plugins: config?.plugins || [],
  };
};