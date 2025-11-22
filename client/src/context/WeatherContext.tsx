import { createContext, useContext, useState, useEffect, type ReactNode } from 'react';
import type { WeatherData, FavoriteCity } from '../types/weather';
import * as api from '../services/api';

interface WeatherContextType {
    weather: WeatherData | null;
    loading: boolean;
    error: string | null;
    location: { lat: number; lon: number; name: string };
    favorites: FavoriteCity[];
    fetchWeather: (lat: number, lon: number, name: string) => Promise<void>;
    refreshFavorites: () => Promise<void>;
    toggleFavorite: (city: Omit<FavoriteCity, '_id'>) => Promise<void>;
    hoveredDay: number | null;
    setHoveredDay: (day: number | null) => void;
    selectedDay: number | null;
    setSelectedDay: (day: number | null | ((prev: number | null) => number | null)) => void;
    temperatureUnit: 'C' | 'F';
    setTemperatureUnit: (unit: 'C' | 'F') => void;
    convertTemp: (tempC: number) => number;
}

const WeatherContext = createContext<WeatherContextType | undefined>(undefined);

export const WeatherProvider = ({ children }: { children: ReactNode }) => {
    const [weather, setWeather] = useState<WeatherData | null>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [location, setLocation] = useState({ lat: 40.7128, lon: -74.0060, name: 'New York' }); // Default
    const [favorites, setFavorites] = useState<FavoriteCity[]>([]);

    const [hoveredDay, setHoveredDay] = useState<number | null>(null);
    const [selectedDay, setSelectedDay] = useState<number | null>(null);
    const [temperatureUnit, setTemperatureUnit] = useState<'C' | 'F'>('C');

    // Temperature conversion function
    const convertTemp = (tempC: number): number => {
        if (temperatureUnit === 'F') {
            return (tempC * 9 / 5) + 32;
        }
        return tempC;
    };

    const fetchWeather = async (lat: number, lon: number, name: string) => {
        // Update location immediately for faster perceived performance
        setLocation({ lat, lon, name });
        setLoading(true);
        setError(null);
        setSelectedDay(null); // Reset selection on location change
        try {
            const data = await api.getWeatherData(lat, lon);
            setWeather(data);
        } catch (err) {
            setError('Failed to fetch weather data');
        } finally {
            setLoading(false);
        }
    };

    const refreshFavorites = async () => {
        try {
            const data = await api.getFavorites();
            setFavorites(data);
        } catch (err) {
            console.error('Failed to fetch favorites');
        }
    };

    const toggleFavorite = async (city: Omit<FavoriteCity, '_id'>) => {
        const existing = favorites.find(f => Math.abs(f.lat - city.lat) < 0.01 && Math.abs(f.lon - city.lon) < 0.01);
        if (existing) {
            await api.removeFavorite(existing._id);
        } else {
            await api.addFavorite(city);
        }
        await refreshFavorites();
    };

    useEffect(() => {
        // Initial load: Try geolocation or default
        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(
                (position) => {
                    fetchWeather(position.coords.latitude, position.coords.longitude, 'Current Location');
                },
                () => {
                    fetchWeather(location.lat, location.lon, location.name);
                }
            );
        } else {
            fetchWeather(location.lat, location.lon, location.name);
        }
        refreshFavorites();
    }, []);

    return (
        <WeatherContext.Provider value={{
            weather,
            loading,
            error,
            location,
            favorites,
            fetchWeather,
            refreshFavorites,
            toggleFavorite,
            hoveredDay,
            setHoveredDay,
            selectedDay,
            setSelectedDay,
            temperatureUnit,
            setTemperatureUnit,
            convertTemp
        }}>
            {children}
        </WeatherContext.Provider>
    );
};

export const useWeather = () => {
    const context = useContext(WeatherContext);
    if (!context) throw new Error('useWeather must be used within a WeatherProvider');
    return context;
};
