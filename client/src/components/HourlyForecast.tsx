import { useWeather } from '../context/WeatherContext';
import { Cloud, Sun, CloudRain, CloudSnow, CloudLightning, Moon, CloudDrizzle } from 'lucide-react';
import { Temp } from './Temp';

export const HourlyForecast = () => {
    const { weather } = useWeather();

    if (!weather) return null;

    // Find the current hour by comparing the hour part of the timestamp
    const currentTime = weather.current.time;
    const currentHour = currentTime.split('T')[1]?.split(':')[0];

    const currentHourIndex = weather.hourly.time.findIndex(t => {
        const hourlyHour = t.split('T')[1]?.split(':')[0];
        const hourlyDate = t.split('T')[0];
        const currentDate = currentTime.split('T')[0];
        return hourlyDate === currentDate && hourlyHour === currentHour;
    });

    const startIndex = currentHourIndex !== -1 ? currentHourIndex : 0;

    const next24Hours = weather.hourly.time.slice(startIndex, startIndex + 24);
    const next24Temps = weather.hourly.temperature_2m.slice(startIndex, startIndex + 24);
    const next24Codes = weather.hourly.weather_code.slice(startIndex, startIndex + 24);
    const next24IsDay = weather.hourly.is_day.slice(startIndex, startIndex + 24);

    const getWeatherIcon = (code: number, isDay: number) => {
        if (code <= 1) {
            return isDay
                ? <Sun className="h-6 w-6 text-yellow-300" />
                : <Moon className="h-6 w-6 text-indigo-200" />;
        }
        if (code <= 3) return <Cloud className="h-6 w-6 text-slate-200" />;
        if (code <= 57) return <CloudDrizzle className="h-6 w-6 text-sky-300" />;
        if (code <= 67) return <CloudRain className="h-6 w-6 text-blue-400" />;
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
                            {index === 0 ? 'Now' : (() => {
                                // Parse time directly from ISO string (already in location's timezone)
                                const hour = parseInt(time.split('T')[1].split(':')[0]);
                                const period = hour >= 12 ? 'PM' : 'AM';
                                const displayHour = hour === 0 ? 12 : hour > 12 ? hour - 12 : hour;
                                return `${displayHour}${period}`;
                            })()}
                        </span>
                        {getWeatherIcon(next24Codes[index], next24IsDay[index])}
                        <span className="text-lg font-semibold"><Temp value={next24Temps[index]} showUnit={false} />°</span>
                    </div>
                ))}
            </div>
        </div>
    );
};
