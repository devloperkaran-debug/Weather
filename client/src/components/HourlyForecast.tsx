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
        if (code <= 1) return <Sun className="h-6 w-6 text-yellow-300" />;
        if (code <= 3) return <Cloud className="h-6 w-6 text-slate-200" />;
        if (code <= 67) return <CloudRain className="h-6 w-6 text-sky-300" />;
        if (code <= 77) return <CloudSnow className="h-6 w-6 text-cyan-200" />;
        if (code <= 99) return <CloudLightning className="h-6 w-6 text-violet-300" />;
        return <Cloud className="h-6 w-6 text-slate-200" />;
    };

    return (
        <div className="glass-card glass-card--light p-6">
            <div className="mb-4 flex items-center justify-between">
                <h2 className="text-xl font-semibold text-white">Next 24 hours</h2>
                <span className="text-xs uppercase tracking-[0.3em] text-slate-300">Hourly</span>
            </div>
            <div className="flex gap-6 overflow-x-auto pb-4 scrollbar-hide">
                {next24Hours.map((time, index) => (
                    <div key={time} className="flex min-w-[72px] flex-col items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-3 py-4 text-slate-100">
                        <span className="text-xs text-slate-300 whitespace-nowrap">
                            {index === 0 ? 'Now' : format(new Date(time), 'ha')}
                        </span>
                        {getWeatherIcon(next24Codes[index])}
                        <span className="text-lg font-semibold">{Math.round(next24Temps[index])}°</span>
                    </div>
                ))}
            </div>
        </div>
    );
};
