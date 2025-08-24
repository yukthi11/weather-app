// Configuration for the Weather App
const config = {
  // OpenWeather API configuration
  openWeatherMap: {
    API_KEY: '09062768043c04abcf1cd463414940be',
    BASE_URL: 'https://api.openweathermap.org/data/2.5',
    ICON_URL: 'https://openweathermap.org/img/wn'
  },
  
  // Pastel color theme
  theme: {
    primary: '#A0D2EB',     // Light pastel blue
    secondary: '#E5EAF5',   // Very light blue/lavender
    accent: '#D0BDF4',      // Light pastel purple
    warm: '#FFCAD4',        // Light pastel pink
    success: '#B5EAD7',     // Light pastel green
    warning: '#FFE2A0',     // Light pastel yellow
    error: '#FF9AA2',       // Light pastel red
    background: '#F8F9FA',  // Very light gray/off-white
    cardBackground: '#FFFFFF', // White
    text: '#5E6472',        // Dark gray with slight blue tint
    lightText: '#8D99AE'    // Lighter text color
  }
};

export default config;