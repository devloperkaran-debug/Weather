import React from 'react';
import { useWeather } from '../context/WeatherContext';
import { MapPin, Trash2 } from 'lucide-react';

export const FavoritesList = () => {
    const { favorites, fetchWeather, toggleFavorite } = useWeather();

    if (favorites.length === 0) return null;

    return (
        <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100">
            <h2 className="text-xl font-bold text-gray-800 mb-4">Saved Locations</h2>
            <div className="flex flex-col gap-3">
                {favorites.map((city) => (
                    <div key={city._id} className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-xl transition-colors group">
                        <button
                            className="flex items-center gap-3 flex-1 text-left"
                            onClick={() => fetchWeather(city.lat, city.lon, city.name)}
                        >
                            <MapPin className="h-5 w-5 text-blue-500" />
                            <div>
                                <span className="font-medium text-gray-700 block">{city.name}</span>
                                {city.country && <span className="text-xs text-gray-400">{city.country}</span>}
                            </div>
                        </button>
                        <button
                            onClick={(e) => {
                                e.stopPropagation();
                                toggleFavorite(city);
                            }}
                            className="p-2 text-gray-400 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity"
                        >
                            <Trash2 className="h-4 w-4" />
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
};
