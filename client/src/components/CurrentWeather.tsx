import React from 'react';
import { useWeather } from '../context/WeatherContext';
import { Cloud, Sun, CloudRain, CloudSnow, CloudLightning, Star } from 'lucide-react';
import { format } from 'date-fns';

export const CurrentWeather = () => {
    const { weather, location, toggleFavorite, favorites } = useWeather();

    if (!weather) return null;

    const isFavorite = favorites.some(f => Math.abs(f.lat - location.lat) < 0.01 && Math.abs(f.lon - location.lon) < 0.01);

    const getWeatherIcon = (code: number) => {
        if (code <= 1) return <Sun className="h-20 w-20 text-yellow-300 drop-shadow-[0_0_20px_rgba(250,204,21,0.4)]" />;
        if (code <= 3) return <Cloud className="h-20 w-20 text-slate-200 drop-shadow-[0_0_25px_rgba(148,163,184,0.4)]" />;
        if (code <= 67) return <CloudRain className="h-20 w-20 text-sky-300 drop-shadow-[0_0_25px_rgba(14,165,233,0.35)]" />;
        if (code <= 77) return <CloudSnow className="h-20 w-20 text-cyan-200 drop-shadow-[0_0_25px_rgba(6,182,212,0.35)]" />;
        if (code <= 99) return <CloudLightning className="h-20 w-20 text-violet-300 drop-shadow-[0_0_25px_rgba(167,139,250,0.35)]" />;
        return <Cloud className="h-20 w-20 text-slate-200" />;
    };

    const describeWeather = (code: number) => {
        if (code <= 1) return 'Clear skies';
        if (code <= 3) return 'Cloudy intervals';
        if (code <= 55) return 'Light showers';
        if (code <= 67) return 'Rain likely';
        if (code <= 77) return 'Snow possible';
        if (code <= 99) return 'Storm activity';
        return 'Mixed conditions';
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
        <div className="glass-card relative overflow-hidden p-8">
            <div className="pointer-events-none absolute -right-6 top-0 h-64 w-64 rounded-full bg-gradient-to-br from-sky-400/30 to-purple-500/10 blur-[120px]" />
            <div className="relative z-10 flex flex-col gap-8">
                <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                    <div>
                        <p className="text-xs uppercase tracking-[0.4em] text-slate-400">Currently in</p>
                        <div className="mt-2 flex items-center gap-3">
                            <h1 className="text-4xl font-semibold text-white">{location.name}</h1>
                            <button
                                onClick={handleFavorite}
                                className="rounded-full border border-white/20 p-2 text-slate-200 transition hover:border-yellow-300 hover:text-yellow-300 focus:outline-none"
                                aria-label="Toggle favorite"
                            >
                                <Star className={`h-5 w-5 ${isFavorite ? 'fill-yellow-300 text-yellow-300' : ''}`} />
                            </button>
                        </div>
                        <p className="text-sm text-slate-400">
                            Updated {format(new Date(weather.current.time), 'MMM d, h:mm a')}
                        </p>
                    </div>
                    <div className="flex items-center gap-6">
                        <div className="text-7xl font-light tracking-tight text-white sm:text-8xl">
                            {Math.round(weather.current.temperature_2m)}°
                        </div>
                        <div className="flex flex-col items-center gap-2">
                            {getWeatherIcon(weather.current.weather_code)}
                            <span className="text-sm font-medium text-slate-200">{describeWeather(weather.current.weather_code)}</span>
                        </div>
                    </div>
                </div>
                <p className="text-sm font-medium text-slate-300">
                    Feels like {Math.round(weather.current.apparent_temperature)}° • High {Math.round(weather.daily.temperature_2m_max[0])}° • Low {Math.round(weather.daily.temperature_2m_min[0])}°
                </p>
                <div className="grid grid-cols-2 gap-4 text-sm text-slate-200 sm:grid-cols-4">
                    <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                        <p className="text-xs uppercase tracking-wider text-slate-400">Humidity</p>
                        <p className="mt-2 text-2xl font-semibold">{weather.current.relative_humidity_2m}%</p>
                    </div>
                    <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                        <p className="text-xs uppercase tracking-wider text-slate-400">Wind</p>
                        <p className="mt-2 text-2xl font-semibold">{Math.round(weather.current.wind_speed_10m)} km/h</p>
                    </div>
                    <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                        <p className="text-xs uppercase tracking-wider text-slate-400">Pressure</p>
                        <p className="mt-2 text-2xl font-semibold">{weather.current.pressure_msl} hPa</p>
                    </div>
                    <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                        <p className="text-xs uppercase tracking-wider text-slate-400">UV Index</p>
                        <p className="mt-2 text-2xl font-semibold">{weather.current.uv_index}</p>
                    </div>
                </div>
            </div>
        </div>
    );
};
