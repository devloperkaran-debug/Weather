import { useWeather } from '../context/WeatherContext';
import { Droplets, Wind, Sun, Gauge, Sunset, Sunrise, Waves } from 'lucide-react';
import { format } from 'date-fns';
import { Temp } from './Temp';

export const WeatherDetails = () => {
    const { weather } = useWeather();

    if (!weather) return null;

    // Helper to get AQI color and label
    const getAQIInfo = (aqi: number) => {
        if (aqi <= 50) return { color: 'text-green-300', label: 'Good' };
        if (aqi <= 100) return { color: 'text-yellow-300', label: 'Moderate' };
        if (aqi <= 150) return { color: 'text-orange-300', label: 'Unhealthy for Sensitive' };
        if (aqi <= 200) return { color: 'text-red-300', label: 'Unhealthy' };
        if (aqi <= 300) return { color: 'text-purple-300', label: 'Very Unhealthy' };
        return { color: 'text-rose-300', label: 'Hazardous' };
    };

    const details = [
        {
            label: 'Feels Like',
            value: <Temp value={weather.current.apparent_temperature} />,
            icon: <Gauge className="h-5 w-5 text-pink-200" />,
        },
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
        ...(weather.air_quality ? [{
            label: 'Air Quality',
            value: weather.air_quality.us_aqi,
            icon: <Waves className={`h-5 w-5 ${getAQIInfo(weather.air_quality.us_aqi).color}`} />,
            subtitle: getAQIInfo(weather.air_quality.us_aqi).label,
        }] : []),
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
                        {'subtitle' in item && item.subtitle && (
                            <>
                                <div className="mt-1 text-xs text-slate-400">{item.subtitle}</div>
                                {/* AQI Color Bar */}
                                <div className="mt-3 relative h-2 rounded-full overflow-hidden bg-gradient-to-r from-green-400 via-yellow-400 via-orange-400 via-red-400 via-purple-400 to-rose-500">
                                    <div
                                        className="absolute top-1/2 h-3 w-3 rounded-full bg-white shadow-lg border-2 border-slate-800"
                                        style={{
                                            left: `${(() => {
                                                const aqi = typeof item.value === 'number' ? item.value : 0;
                                                if (aqi <= 50) return (aqi / 50) * 20; // 0-50 → 0-20%
                                                if (aqi <= 100) return 20 + ((aqi - 50) / 50) * 20; // 50-100 → 20-40%
                                                if (aqi <= 150) return 40 + ((aqi - 100) / 50) * 20; // 100-150 → 40-60%
                                                if (aqi <= 200) return 60 + ((aqi - 150) / 50) * 20; // 150-200 → 60-80%
                                                if (aqi <= 300) return 80 + ((aqi - 200) / 100) * 10; // 200-300 → 80-90%
                                                return 90 + Math.min(10, ((aqi - 300) / 200) * 10); // 300+ → 90-100%
                                            })()}%`,
                                            transform: 'translate(-50%, -50%)'
                                        }}
                                    />
                                </div>
                            </>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
};
