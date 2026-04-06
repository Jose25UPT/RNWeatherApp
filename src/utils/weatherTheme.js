export const getWeatherTheme = (weatherId) => {
  const id = Number(weatherId);
  if (id >= 200 && id < 300) return { gradient: ['#1a2a6c', '#b21f1f'], icon: '⛈️', text: 'Tormentas' };
  if (id >= 300 && id < 500) return { gradient: ['#4b6cb7', '#182848'], icon: '🌧️', text: 'Lluvia ligera' };
  if (id >= 500 && id < 600) return { gradient: ['#0f2027', '#203a43', '#2c5364'], icon: '🌧️', text: 'Lluvia' };
  if (id >= 600 && id < 700) return { gradient: ['#e6dada', '#274046'], icon: '❄️', text: 'Nieve' };
  if (id >= 700 && id < 800) return { gradient: ['#3a6186', '#89253e'], icon: '🌫️', text: 'Niebla' };
  if (id === 800) return { gradient: ['#f7971e', '#ffd200'], icon: '☀️', text: 'Despejado' };
  if (id > 800) return { gradient: ['#757f9a', '#d7dde8'], icon: '☁️', text: 'Nublado' };
  return { gradient: ['#434343', '#000000'], icon: '🌤️', text: 'Desconocido' };
};