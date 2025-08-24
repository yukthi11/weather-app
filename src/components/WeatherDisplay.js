import React, { useEffect } from 'react';
import './WeatherDisplay.css';
import config from '../config';

const WeatherDisplay = ({ weatherData, onWeatherChange }) => {
  // Move useEffect to the top before any conditional returns
  useEffect(() => {
    if (weatherData && weatherData.weather && onWeatherChange) {
      const weatherId = weatherData.weather[0].id;
      const temp = weatherData.main.temp;
      onWeatherChange(weatherId, temp);
    }
  }, [weatherData, onWeatherChange]);

  // Check if weatherData and required properties exist
  if (!weatherData || !weatherData.main || !weatherData.weather || !weatherData.wind || !weatherData.sys) {
    return <div className="error-message">Weather data is incomplete or unavailable</div>;
  }

  const {
    name,
    main: { temp, feels_like, humidity, temp_min, temp_max },
    weather,
    wind: { speed },
    sys: { country }
  } = weatherData;

  const weatherIcon = weather[0].icon;
  const weatherDescription = weather[0].description;
  const weatherId = weather[0].id;

  // Function to get weather image based on weather condition
  const getWeatherImage = () => {
    // You'll replace these paths with your actual image paths
    if (weatherId >= 200 && weatherId < 300) {
      return '/images/thunderstorm.jpg'; // Thunderstorm image
    } else if (weatherId >= 300 && weatherId < 400) {
      return '/images/drizzle.jpg'; // Drizzle image
    } else if (weatherId >= 500 && weatherId < 600) {
      return '/images/rain.jpg'; // Rain image
    } else if (weatherId >= 600 && weatherId < 700) {
      return '/images/snow.jpg'; // Snow image
    } else if (weatherId >= 700 && weatherId < 800) {
      return '/images/mist.jpg'; // Atmosphere (fog, mist) image
    } else if (weatherId === 800) {
      return '/images/clear.jpg'; // Clear sky image
    } else if (weatherId > 800) {
      return '/images/clouds.jpg'; // Cloudy image
    }
    return '/images/default.jpg'; // Default image
  };

  // Function to get weather advice based on weather conditions
  const getWeatherAdvice = () => {
    // Weather condition codes: https://openweathermap.org/weather-conditions
    if (weatherId >= 200 && weatherId < 300) {
      return "⚠️ Seek shelter! Avoid open areas and electrical equipment during thunderstorms.";
    } else if (weatherId >= 300 && weatherId < 400 || (weatherId >= 500 && weatherId < 600)) {
      return "☂️ Don't forget your umbrella and waterproof footwear today!";
    } else if (weatherId >= 600 && weatherId < 700) {
      return "❄️ Drive carefully on slippery roads and dress in warm layers.";
    } else if (weatherId >= 700 && weatherId < 800) {
      return "😷 Reduced visibility - drive carefully and consider a mask if air quality is poor.";
    } else if (weatherId === 800) {
      if (temp > 30) {
        return "☀️ High UV today! Use sunscreen, stay hydrated, and seek shade.";
      } else if (temp < 5) {
        return "🧣 Clear but cold! Bundle up and watch for icy patches.";
      }
      return "☀️ Perfect weather to enjoy outdoor activities!";
    } else if (weatherId > 800) {
      return "🌥️ Variable conditions today - it's a good idea to layer your clothing.";
    }
    return "";
  };

  return (
    <div className="weather-card">
      <div className="location-info">
        <h2>{name}, {country}</h2>
        <p className="date">{new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
      </div>
      
      <div className="weather-advice">
        <p>{getWeatherAdvice()}</p>
      </div>
      
      <div className="current-weather">
        <div className="temp-container">
          <h1>{Math.round(temp)}°C</h1>
          <p>Feels like: {Math.round(feels_like)}°C</p>
        </div>
        
        <div className="weather-icon-container">
          <img 
            src={`${config.openWeatherMap.ICON_URL}/${weatherIcon}@2x.png`} 
            alt={weatherDescription} 
          />
          <p>{weatherDescription}</p>
        </div>
      </div>
      
      <div className="weather-details-grid">
        <div className="detail-box">
          <span className="detail-label">Min Temp</span>
          <span className="detail-value">{Math.round(temp_min)}°C</span>
        </div>
        
        <div className="detail-box">
          <span className="detail-label">Max Temp</span>
          <span className="detail-value">{Math.round(temp_max)}°C</span>
        </div>
        
        <div className="detail-box">
          <span className="detail-label">Humidity</span>
          <span className="detail-value">{humidity}%</span>
        </div>
        
        <div className="detail-box">
          <span className="detail-label">Wind Speed</span>
          <span className="detail-value">{speed} m/s</span>
        </div>
      </div>
    </div>
  );
};

export default WeatherDisplay;