import React from 'react';
import { useWeather } from '../context/WeatherContext';
import { Droplets, Wind, Sun, Gauge, Sunset, Sunrise } from 'lucide-react';
import { format } from 'date-fns';

export const WeatherDetails = () => {
    const { weather } = useWeather();

    if (!weather) return null;

    const details = [
        {
            label: 'Humidity',
            value: `${weather.current.relative_humidity_2m}%`,
            icon: <Droplets className="h-6 w-6 text-blue-500" />,
        },
        {
            label: 'Wind',
            value: `${weather.current.wind_speed_10m} km/h`,
            icon: <Wind className="h-6 w-6 text-gray-500" />,
        },
        {
            label: 'UV Index',
            value: weather.current.uv_index,
            icon: <Sun className="h-6 w-6 text-orange-500" />,
        },
        {
            label: 'Sunrise',
            value: format(new Date(weather.daily.sunrise[0]), 'h:mm a'),
            icon: <Sunrise className="h-6 w-6 text-yellow-500" />,
        },
        {
            label: 'Sunset',
            value: format(new Date(weather.daily.sunset[0]), 'h:mm a'),
            icon: <Sunset className="h-6 w-6 text-orange-400" />,
        },
        {
            label: 'Pressure',
            value: `${weather.current.pressure_msl} hPa`,
            icon: <Gauge className="h-6 w-6 text-purple-500" />,
        },
    ];

    return (
        <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 mb-6">
            <h2 className="text-xl font-bold text-gray-800 mb-4">Weather Details</h2>
            <div className="grid grid-cols-2 gap-4">
                {details.map((item) => (
                    <div key={item.label} className="bg-gray-50 p-4 rounded-2xl flex flex-col gap-2">
                        <div className="flex items-center gap-2 text-gray-500 text-sm font-medium">
                            {item.icon}
                            {item.label}
                        </div>
                        <div className="text-2xl font-bold text-gray-800">{item.value}</div>
                    </div>
                ))}
            </div>
        </div>
    );
};
