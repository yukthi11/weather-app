import React, { useState, useEffect } from 'react';
import './App.css';
import config from './config';
import WeatherDisplay from './components/WeatherDisplay';
import SearchBar from './components/SearchBar';

function App() {
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [city, setCity] = useState('');
  const [backgroundColor, setBackgroundColor] = useState('#f0f2f5');
  const [weatherImage, setWeatherImage] = useState('/images/default.jpg');

  // Function to get weather image based on weather condition
  const updateWeatherImage = (weatherId) => {
    let imagePath;
    
    if (weatherId >= 200 && weatherId < 300) {
      imagePath = '/images/thunderstorm.jpg'; // Thunderstorm image
    } else if (weatherId >= 300 && weatherId < 400) {
      imagePath = '/images/drizzle.jpg'; // Drizzle image
    } else if (weatherId >= 500 && weatherId < 600) {
      imagePath = '/images/rain.jpg'; // Rain image
    } else if (weatherId >= 600 && weatherId < 700) {
      imagePath = '/images/snow.jpg'; // Snow image
    } else if (weatherId >= 700 && weatherId < 800) {
      imagePath = '/images/mist.jpg'; // Atmosphere (fog, mist) image
    } else if (weatherId === 800) {
      imagePath = '/images/clear.jpg'; // Clear sky image
    } else if (weatherId > 800) {
      imagePath = '/images/clouds.jpg'; // Cloudy image
    } else {
      imagePath = '/images/default.jpg'; // Default image
    }
    
    setWeatherImage(imagePath);
  };

  const fetchWeatherData = async (searchCity) => {
    if (!searchCity) return;
    
    setLoading(true);
    setError(null);
    
    try {
      const response = await fetch(
        `${config.openWeatherMap.BASE_URL}/weather?q=${searchCity}&appid=${config.openWeatherMap.API_KEY}&units=metric`
      );
      
      if (!response.ok) {
        throw new Error('City not found or weather data unavailable');
      }
      
      const data = await response.json();
      setWeatherData(data);
      updateWeatherImage(data.weather[0].id);
    } catch (err) {
      console.error('Error fetching weather:', err);
      setError(err.message);
      setWeatherData(null);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (searchCity) => {
    setCity(searchCity);
    fetchWeatherData(searchCity);
  };

  // Handle weather change to update background color
  const handleWeatherChange = (weatherId, temp) => {
    let newColor;
    
    if (weatherId >= 200 && weatherId < 300) {
      newColor = "#4A5568"; // Dark gray-blue for thunderstorms
    } else if (weatherId >= 300 && weatherId < 400) {
      newColor = "#CBD5E0"; // Light gray-blue for drizzle
    } else if (weatherId >= 500 && weatherId < 600) {
      newColor = "#90CDF4"; // Medium blue for rain
    } else if (weatherId >= 600 && weatherId < 700) {
      newColor = "#F7FAFC"; // White-blue for snow
    } else if (weatherId >= 700 && weatherId < 800) {
      newColor = "#E2E8F0"; // Light gray for fog/mist
    } else if (weatherId === 800) {
      if (temp > 30) {
        newColor = "#FEEBC8"; // Warm orange-yellow for hot sunny days
      } else if (temp < 5) {
        newColor = "#EBF8FF"; // Light blue for cold sunny days
      } else {
        newColor = "#FAFAD2"; // Light yellow for clear, mild weather
      }
    } else if (weatherId > 800) {
      newColor = "#EDF2F7"; // Very light gray-blue for cloudy
    } else {
      newColor = "#F5F5F5"; // Default light gray
    }
    
    setBackgroundColor(newColor);
  };

  // Optional: Get user's location weather on initial load
  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition((position) => {
        const { latitude, longitude } = position.coords;
        fetch(
          `${config.openWeatherMap.BASE_URL}/weather?lat=${latitude}&lon=${longitude}&appid=${config.openWeatherMap.API_KEY}&units=metric`
        )
          .then(response => {
            if (!response.ok) {
              throw new Error('Error fetching location weather');
            }
            return response.json();
          })
          .then(data => {
            setWeatherData(data);
            setCity(data.name);
            updateWeatherImage(data.weather[0].id);
          })
          .catch(err => {
            console.error('Error fetching location weather:', err);
            setError('Could not fetch weather for your location');
          });
      }, (err) => {
        console.log('Geolocation permission denied or error:', err);
      });
    }
  }, []);

  return (
    <div className='App'
      style={{
        backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.3), rgba(0, 0, 0, 0.3)), url(${weatherImage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
        backgroundColor,
        transition: 'background-color 0.5s ease, background-image 0.5s ease',
        minHeight: '100vh',
      }}
    >
      <div className="overlay" style={{ backgroundColor: `${backgroundColor}80` }}>
        <header className="App-header">
          <h1>Weather App</h1>
        </header>

        <div className="search-section">
          <SearchBar onSearch={handleSearch} />
        </div>

        <div className="weather-section">
          {loading && <div className="loading">Loading weather data...</div>}
          {error && <div className="error">{error}</div>}
          {weatherData && !loading && !error && (
            <WeatherDisplay 
              weatherData={weatherData} 
              onWeatherChange={handleWeatherChange}
            />
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
