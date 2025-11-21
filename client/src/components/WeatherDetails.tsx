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
            icon: <Droplets className="h-5 w-5 text-sky-300" />,
        },
        {
            label: 'Wind',
            value: `${Math.round(weather.current.wind_speed_10m)} km/h`,
            icon: <Wind className="h-5 w-5 text-slate-200" />,
        },
        {
            label: 'UV Index',
            value: weather.current.uv_index,
            icon: <Sun className="h-5 w-5 text-amber-200" />,
        },
        {
            label: 'Sunrise',
            value: format(new Date(weather.daily.sunrise[0]), 'h:mm a'),
            icon: <Sunrise className="h-5 w-5 text-yellow-200" />,
        },
        {
            label: 'Sunset',
            value: format(new Date(weather.daily.sunset[0]), 'h:mm a'),
            icon: <Sunset className="h-5 w-5 text-orange-200" />,
        },
        {
            label: 'Pressure',
            value: `${weather.current.pressure_msl} hPa`,
            icon: <Gauge className="h-5 w-5 text-purple-200" />,
        },
    ];

    return (
        <div className="glass-card glass-card--light p-6">
            <h2 className="text-xl font-semibold text-white">Weather details</h2>
            <div className="mt-4 grid grid-cols-2 gap-4">
                {details.map((item) => (
                    <div key={item.label} className="rounded-2xl border border-white/10 bg-white/5 p-4 text-slate-100">
                        <div className="flex items-center gap-2 text-xs uppercase tracking-wide text-slate-300">
                            {item.icon}
                            {item.label}
                        </div>
                        <div className="mt-3 text-2xl font-semibold text-white">{item.value}</div>
                    </div>
                ))}
            </div>
        </div>
    );
};
