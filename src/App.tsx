import React, { useState, useEffect, useCallback } from 'react';
import { WeatherData } from './types/weather';
import { fetchWeatherByCity, fetchWeatherByCoords } from './services/weatherService';
import { Navbar } from './components/Navbar';
import { WeatherParticles } from './components/WeatherParticles';
import { HomeSection } from './components/HomeSection';
import { FeaturesSection } from './components/FeaturesSection';
import { AboutSection } from './components/AboutSection';

export const App: React.FC = () => {
  const [isLight, setIsLight] = useState<boolean>(() => {
    return localStorage.getItem('smork_theme') === 'light';
  });
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [loadingMessage, setLoadingMessage] = useState<string>('Loading...');
  const [error, setError] = useState<string | null>(null);

  // Sync theme with body class and localStorage
  useEffect(() => {
    if (isLight) {
      document.body.classList.add('light');
      localStorage.setItem('smork_theme', 'light');
    } else {
      document.body.classList.remove('light');
      localStorage.setItem('smork_theme', 'dark');
    }
  }, [isLight]);

  const toggleTheme = useCallback(() => {
    setIsLight((prev) => !prev);
  }, []);

  const handleSearch = useCallback(async (city: string) => {
    if (!city.trim()) return;
    setLoading(true);
    setLoadingMessage('Loading...');
    setError(null);
    try {
      const data = await fetchWeatherByCity(city);
      setWeather(data);
    } catch (err: unknown) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError('Failed to fetch weather data.');
      }
    } finally {
      setLoading(false);
    }
  }, []);

  const handleGetLocation = useCallback(() => {
    if (!navigator.geolocation) {
      setError('Geolocation is not supported by your browser.');
      return;
    }

    setLoading(true);
    setLoadingMessage('Getting location...');
    setError(null);

    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        try {
          const lat = pos.coords.latitude;
          const lon = pos.coords.longitude;
          const data = await fetchWeatherByCoords(lat, lon);
          setWeather(data);
        } catch (err: unknown) {
          if (err instanceof Error) {
            setError(err.message);
          } else {
            setError('Could not retrieve weather for your coordinates.');
          }
        } finally {
          setLoading(false);
        }
      },
      (err) => {
        setLoading(false);
        if (err.code === err.PERMISSION_DENIED) {
          setError('Location access denied. Please type a city name.');
        } else {
          setError('Location unavailable. Please search by city name.');
        }
      },
      { timeout: 10000 }
    );
  }, []);

  // Intersection Observer for fade-up animations on scroll
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('show');
          }
        });
      },
      { threshold: 0.1 }
    );

    const elements = document.querySelectorAll('.fade-up');
    elements.forEach((el) => observer.observe(el));

    return () => {
      elements.forEach((el) => observer.unobserve(el));
      observer.disconnect();
    };
  }, [weather]);

  return (
    <div className="relative min-h-screen text-inherit">
      {/* Background Bubbles */}
      <WeatherParticles />

      {/* Navigation */}
      <Navbar isLight={isLight} onToggleTheme={toggleTheme} />

      {/* Main Sections */}
      <main>
        <HomeSection
          weather={weather}
          loading={loading}
          loadingMessage={loadingMessage}
          error={error}
          onSearch={handleSearch}
          onGetLocation={handleGetLocation}
        />

        <FeaturesSection />

        <AboutSection />
      </main>
    </div>
  );
};

export default App;
