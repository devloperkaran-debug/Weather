import axios from 'axios';
import type { WeatherData, FavoriteCity, SearchResult } from '../types/weather';

const API_URL = import.meta.env.VITE_API_URL ?? 'http://localhost:3001/api';

export const getWeatherData = async (lat: number, lon: number): Promise<WeatherData> => {
    const response = await axios.get(`${API_URL}/weather`, { params: { lat, lon } });
    return response.data;
};

export const searchCities = async (query: string): Promise<SearchResult[]> => {
    const response = await axios.get(`${API_URL}/weather/search`, { params: { query } });
    return response.data;
};

export const getFavorites = async (): Promise<FavoriteCity[]> => {
    const response = await axios.get(`${API_URL}/favorites`);
    return response.data;
};

export const addFavorite = async (city: Omit<FavoriteCity, '_id'>): Promise<FavoriteCity> => {
    const response = await axios.post(`${API_URL}/favorites`, city);
    return response.data;
};

export const removeFavorite = async (id: string): Promise<void> => {
    await axios.delete(`${API_URL}/favorites/${id}`);
};
