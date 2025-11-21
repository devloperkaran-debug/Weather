import React from 'react';
import { useWeather } from '../context/WeatherContext';
import { Cloud, Sun, CloudRain, CloudSnow, CloudLightning } from 'lucide-react';
import { format } from 'date-fns';

export const HourlyForecast = () => {
    const { weather } = useWeather();

    if (!weather) return null;

    const currentHourIndex = weather.hourly.time.findIndex(t => t === weather.current.time);
    const startIndex = currentHourIndex !== -1 ? currentHourIndex : 0;

    const next24Hours = weather.hourly.time.slice(startIndex, startIndex + 24);
    const next24Temps = weather.hourly.temperature_2m.slice(startIndex, startIndex + 24);
    const next24Codes = weather.hourly.weather_code.slice(startIndex, startIndex + 24);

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
            <h2 className="text-xl font-bold text-gray-800 mb-4">Hourly Forecast</h2>
            <div className="flex overflow-x-auto pb-4 gap-8 scrollbar-hide">
                {next24Hours.map((time, index) => (
                    <div key={time} className="flex flex-col items-center min-w-[60px] gap-3">
                        <span className="text-sm text-gray-500 whitespace-nowrap">
                            {index === 0 ? 'Now' : format(new Date(time), 'h a')}
                        </span>
                        {getWeatherIcon(next24Codes[index])}
                        <span className="font-bold text-lg text-gray-800">{Math.round(next24Temps[index])}°</span>
                    </div>
                ))}
            </div>
        </div>
    );
};
