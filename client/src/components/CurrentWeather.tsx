import React from 'react';
import { useWeather } from '../context/WeatherContext';
import { Cloud, Sun, CloudRain, CloudSnow, CloudLightning, Star } from 'lucide-react';
import { format } from 'date-fns';

export const CurrentWeather = () => {
    const { weather, location, toggleFavorite, favorites } = useWeather();

    if (!weather) return null;

    const isFavorite = favorites.some(f => Math.abs(f.lat - location.lat) < 0.01 && Math.abs(f.lon - location.lon) < 0.01);

    const getWeatherIcon = (code: number) => {
        if (code <= 1) return <Sun className="h-20 w-20 text-yellow-500" />;
        if (code <= 3) return <Cloud className="h-20 w-20 text-gray-400" />;
        if (code <= 67) return <CloudRain className="h-20 w-20 text-blue-400" />;
        if (code <= 77) return <CloudSnow className="h-20 w-20 text-blue-200" />;
        if (code <= 99) return <CloudLightning className="h-20 w-20 text-purple-500" />;
        return <Cloud className="h-20 w-20 text-gray-500" />;
    };

    const handleFavorite = () => {
        toggleFavorite({
            name: location.name,
            lat: location.lat,
            lon: location.lon,
            country: 'Unknown'
        });
    };

    return (
        <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100 mb-6 relative overflow-hidden">
            <div className="flex justify-between items-start relative z-10">
                <div>
                    <div className="flex items-center gap-3">
                        <h1 className="text-3xl font-bold text-gray-800">
                            {location.name}
                        </h1>
                        <button onClick={handleFavorite} className="focus:outline-none transition-transform active:scale-95">
                            <Star className={`h-6 w-6 ${isFavorite ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300 hover:text-yellow-400'}`} />
                        </button>
                    </div>
                    <p className="text-gray-500 mt-1">{format(new Date(), 'EEEE, d MMMM')}</p>

                    <div className="mt-8 flex items-center gap-6">
                        <span className="text-8xl font-bold text-gray-900 tracking-tighter">
                            {Math.round(weather.current.temperature_2m)}°
                        </span>
                        <div className="flex flex-col items-center">
                            {getWeatherIcon(weather.current.weather_code)}
                            <span className="text-sm font-medium text-gray-500 mt-2">
                                {weather.current.weather_code <= 1 ? 'Sunny' : weather.current.weather_code <= 3 ? 'Cloudy' : 'Rainy'}
                            </span>
                        </div>
                    </div>
                    <p className="text-lg text-gray-600 mt-4 font-medium">
                        Feels like {Math.round(weather.current.apparent_temperature)}° • High {Math.round(weather.daily.temperature_2m_max[0])}° • Low {Math.round(weather.daily.temperature_2m_min[0])}°
                    </p>
                </div>
            </div>
        </div>
    );
};
