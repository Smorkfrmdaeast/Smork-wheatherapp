import { WeatherData } from '../types/weather';

const DEFAULT_API_KEY = "48f2e2d483db1224f1d43f4d99bc4822";

export function getWeatherIcon(mainType: string = ''): string {
  const type = mainType.toLowerCase();
  if (type.includes('cloud')) return '☁️';
  if (type.includes('rain')) return '🌧️';
  if (type.includes('thunder')) return '⛈️';
  if (type.includes('clear')) return '☀️';
  if (type.includes('snow')) return '❄️';
  if (type.includes('drizzle')) return '🌦️';
  if (type.includes('fog') || type.includes('mist') || type.includes('haze')) return '🌫️';
  return '🌤️';
}

export async function fetchWeatherByCity(city: string): Promise<WeatherData> {
  const trimmed = city.trim();
  if (!trimmed) {
    throw new Error('Please enter a city name');
  }

  const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(trimmed)}&units=metric&appid=${DEFAULT_API_KEY}`;
  const res = await fetch(url);
  
  if (!res.ok) {
    if (res.status === 404) {
      throw new Error(`City "${trimmed}" not found. Please try another.`);
    }
    throw new Error(`Weather service error (${res.status})`);
  }

  const data: WeatherData = await res.json();
  return data;
}

export async function fetchWeatherByCoords(lat: number, lon: number): Promise<WeatherData> {
  const url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&appid=${DEFAULT_API_KEY}`;
  const res = await fetch(url);
  
  if (!res.ok) {
    throw new Error(`Unable to fetch weather for your coordinates (${res.status})`);
  }

  const data: WeatherData = await res.json();
  return data;
}
