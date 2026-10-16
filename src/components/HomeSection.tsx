import React, { useState } from 'react';
import { LocateFixed, Loader2, Cloud, AlertCircle } from 'lucide-react';
import { WeatherData } from '../types/weather';
import { getWeatherIcon } from '../services/weatherService';

interface HomeSectionProps {
  weather: WeatherData | null;
  loading: boolean;
  loadingMessage: string;
  error: string | null;
  onSearch: (city: string) => void;
  onGetLocation: () => void;
}

export const HomeSection: React.FC<HomeSectionProps> = ({
  weather,
  loading,
  loadingMessage,
  error,
  onSearch,
  onGetLocation,
}) => {
  const [cityInput, setCityInput] = useState('');

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (cityInput.trim()) {
      onSearch(cityInput.trim());
    }
  };

  return (
    <section id="home" className="min-h-screen px-4 py-10 flex flex-col justify-center">
      <div className="max-w-6xl mx-auto w-full">
        {/* Title */}
        <div className="text-center mb-10 fade-up show">
          <h2 className="text-4xl md:text-6xl font-black mb-4 tracking-tight">
            REAL TIME WEATHER
          </h2>
          <p className="opacity-80 text-lg">
            Modern iOS / Android inspired live weather experience
          </p>
        </div>

        {/* Search */}
        <form
          onSubmit={handleSearchSubmit}
          className="glass p-4 max-w-2xl mx-auto flex gap-2 fade-up show items-center"
        >
          <input
            id="cityInput"
            type="text"
            value={cityInput}
            onChange={(e) => setCityInput(e.target.value)}
            placeholder="Search city..."
            className="w-full bg-transparent outline-none px-3 py-2 text-inherit placeholder:opacity-50"
          />

          <button
            type="submit"
            className="glass px-4 py-2 hover:bg-white/10 transition-colors font-medium cursor-pointer shrink-0"
          >
            Search
          </button>

          <button
            type="button"
            onClick={onGetLocation}
            title="Use current location"
            aria-label="Use current location"
            className="glass px-4 py-2 hover:bg-white/10 transition-colors flex items-center justify-center cursor-pointer shrink-0"
          >
            <LocateFixed className="w-5 h-5" />
          </button>
        </form>

        {/* Quick popular city shortcuts */}
        <div className="flex flex-wrap items-center justify-center gap-2 mt-4 text-xs opacity-75">
          <span>Popular:</span>
          {['London', 'New York', 'Tokyo', 'Paris', 'Lagos'].map((c) => (
            <button
              key={c}
              onClick={() => {
                setCityInput(c);
                onSearch(c);
              }}
              className="glass px-2.5 py-1 hover:bg-white/10 transition-colors cursor-pointer"
            >
              {c}
            </button>
          ))}
        </div>

        {/* MAIN WEATHER DISPLAY */}
        <div className="grid md:grid-cols-2 gap-5 mt-8 items-stretch">
          {/* Hero Card */}
          <div
            id="heroCard"
            className="glass p-8 min-h-[320px] flex items-center justify-center fade-up show text-center"
          >
            {loading ? (
              <div className="text-center">
                <Loader2 className="w-14 h-14 animate-spin mx-auto text-current mb-3 opacity-90" />
                <p className="mt-3 text-lg font-medium">{loadingMessage || 'Loading...'}</p>
              </div>
            ) : error ? (
              <div className="text-center max-w-sm px-4">
                <AlertCircle className="w-12 h-12 mx-auto text-rose-400 mb-3" />
                <p className="font-semibold text-lg mb-1">{error}</p>
                <p className="text-sm opacity-70">
                  Try checking the spelling or search another city.
                </p>
              </div>
            ) : weather ? (
              <div className="text-center w-full">
                <div className="text-7xl mb-4 float select-none">
                  {getWeatherIcon(weather.weather?.[0]?.main || '')}
                </div>
                <h2 className="text-6xl font-black">
                  {Math.round(weather.main.temp)}°C
                </h2>
                <p className="text-2xl mt-2 font-semibold">
                  {weather.name}
                  {weather.sys?.country ? `, ${weather.sys.country}` : ''}
                </p>
                <p className="opacity-75 capitalize mt-1 text-lg">
                  {weather.weather?.[0]?.description || ''}
                </p>
              </div>
            ) : (
              <div className="text-center">
                <Cloud className="w-16 h-16 mx-auto mb-4 float opacity-80" />
                <p className="text-lg">Search any city to begin</p>
              </div>
            )}
          </div>

          {/* Details Card */}
          <div className="glass p-6 fade-up show flex flex-col justify-between">
            <div>
              <h3 className="font-bold text-xl mb-4 tracking-tight">Weather Details</h3>
              <div id="details" className="grid grid-cols-2 gap-3 text-sm">
                <div className="glass p-3.5 flex flex-col justify-center">
                  <span className="opacity-70 text-xs uppercase font-medium">Humidity</span>
                  <span className="text-base font-semibold mt-1">
                    {weather ? `${weather.main.humidity}%` : '--'}
                  </span>
                </div>
                <div className="glass p-3.5 flex flex-col justify-center">
                  <span className="opacity-70 text-xs uppercase font-medium">Wind</span>
                  <span className="text-base font-semibold mt-1">
                    {weather ? `${weather.wind.speed} m/s` : '--'}
                  </span>
                </div>
                <div className="glass p-3.5 flex flex-col justify-center">
                  <span className="opacity-70 text-xs uppercase font-medium">Pressure</span>
                  <span className="text-base font-semibold mt-1">
                    {weather ? `${weather.main.pressure} hPa` : '--'}
                  </span>
                </div>
                <div className="glass p-3.5 flex flex-col justify-center">
                  <span className="opacity-70 text-xs uppercase font-medium">Feels Like</span>
                  <span className="text-base font-semibold mt-1">
                    {weather ? `${Math.round(weather.main.feels_like)}°C` : '--'}
                  </span>
                </div>
              </div>
            </div>

            {weather && (
              <div className="mt-4 pt-4 border-t border-white/10 dark:border-black/10 flex justify-between text-xs opacity-70">
                <span>Min: {Math.round(weather.main.temp_min ?? weather.main.temp)}°C</span>
                <span>Max: {Math.round(weather.main.temp_max ?? weather.main.temp)}°C</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
