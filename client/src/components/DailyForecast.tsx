import React from 'react';
import { useWeather } from '../context/WeatherContext';
import { Cloud, Sun, CloudRain, CloudSnow, CloudLightning } from 'lucide-react';
import { format } from 'date-fns';

export const DailyForecast = () => {
    const { weather } = useWeather();

    if (!weather) return null;

    const getWeatherIcon = (code: number) => {
        if (code <= 1) return <Sun className="h-6 w-6 text-yellow-500" />;
        if (code <= 3) return <Cloud className="h-6 w-6 text-gray-400" />;
        if (code <= 67) return <CloudRain className="h-6 w-6 text-blue-400" />;
        if (code <= 77) return <CloudSnow className="h-6 w-6 text-blue-200" />;
        if (code <= 99) return <CloudLightning className="h-6 w-6 text-purple-500" />;
        return <Cloud className="h-6 w-6 text-gray-500" />;
    };

    return (
        <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 mb-6">
            <h2 className="text-xl font-bold text-gray-800 mb-4">7-Day Forecast</h2>
            <div className="flex flex-col gap-6">
                {weather.daily.time.map((time, index) => (
                    <div key={time} className="flex items-center justify-between hover:bg-gray-50 p-2 rounded-xl transition-colors">
                        <span className="w-24 font-medium text-gray-700">
                            {index === 0 ? 'Today' : format(new Date(time), 'EEEE')}
                        </span>
                        <div className="flex items-center gap-3 flex-1 justify-center">
                            {getWeatherIcon(weather.daily.weather_code[index])}
                            <span className="text-sm text-gray-500 hidden sm:block w-20">
                                {weather.daily.weather_code[index] <= 1 ? 'Sunny' : weather.daily.weather_code[index] <= 3 ? 'Cloudy' : 'Rainy'}
                            </span>
                        </div>
                        <div className="flex gap-6 w-32 justify-end">
                            <span className="font-bold text-gray-800">{Math.round(weather.daily.temperature_2m_max[index])}°</span>
                            <span className="text-gray-500 font-medium">{Math.round(weather.daily.temperature_2m_min[index])}°</span>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};
