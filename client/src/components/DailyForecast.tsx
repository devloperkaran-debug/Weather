import React from 'react';
import { useWeather } from '../context/WeatherContext';
import { Cloud, Sun, CloudRain, CloudSnow, CloudLightning } from 'lucide-react';
import { format } from 'date-fns';

export const DailyForecast = () => {
    const { weather } = useWeather();

    if (!weather) return null;

    const getWeatherIcon = (code: number) => {
        if (code <= 1) return <Sun className="h-5 w-5 text-yellow-300" />;
        if (code <= 3) return <Cloud className="h-5 w-5 text-slate-200" />;
        if (code <= 67) return <CloudRain className="h-5 w-5 text-sky-300" />;
        if (code <= 77) return <CloudSnow className="h-5 w-5 text-cyan-200" />;
        if (code <= 99) return <CloudLightning className="h-5 w-5 text-purple-300" />;
        return <Cloud className="h-5 w-5 text-slate-200" />;
    };

    const describe = (code: number) => {
        if (code <= 1) return 'Sunny';
        if (code <= 3) return 'Cloudy';
        if (code <= 55) return 'Light rain';
        if (code <= 67) return 'Showers';
        if (code <= 77) return 'Snow';
        if (code <= 99) return 'Storms';
        return 'Mixed';
    };

    return (
        <div className="glass-card glass-card--light p-6">
            <h2 className="text-xl font-semibold text-white">7-day outlook</h2>
            <div className="mt-4 flex flex-col gap-3">
                {weather.daily.time.map((time, index) => (
                    <div
                        key={time}
                        className="flex items-center rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-slate-100 transition hover:bg-white/10"
                    >
                        <span className="w-24 text-sm font-medium text-slate-300">
                            {index === 0 ? 'Today' : format(new Date(time), 'EEEE')}
                        </span>
                        <div className="flex flex-1 items-center gap-3">
                            <div className="flex items-center gap-2">
                                {getWeatherIcon(weather.daily.weather_code[index])}
                                <span className="text-xs text-slate-400">{describe(weather.daily.weather_code[index])}</span>
                            </div>
                            <div className="ml-auto flex w-28 items-center justify-end gap-4">
                                <span className="text-lg font-semibold text-white">{Math.round(weather.daily.temperature_2m_max[index])}°</span>
                                <span className="text-sm text-slate-300">{Math.round(weather.daily.temperature_2m_min[index])}°</span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};
