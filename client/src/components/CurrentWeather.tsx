import { useWeather } from '../context/WeatherContext';
import { Cloud, Sun, CloudRain, CloudSnow, CloudLightning, Star, Moon, CloudDrizzle } from 'lucide-react';
import { format } from 'date-fns';
import { Temp } from './Temp';

export const CurrentWeather = () => {
    const { weather, location, toggleFavorite, favorites } = useWeather();

    if (!weather) return null;

    const isFavorite = favorites.some(f => Math.abs(f.lat - location.lat) < 0.01 && Math.abs(f.lon - location.lon) < 0.01);

    const getWeatherIcon = (code: number, isDay: number) => {
        // Clear sky
        if (code <= 1) {
            return isDay
                ? <Sun className="h-20 w-20 text-yellow-300 drop-shadow-[0_0_20px_rgba(250,204,21,0.4)]" />
                : <Moon className="h-20 w-20 text-indigo-200 drop-shadow-[0_0_20px_rgba(199,210,254,0.4)]" />;
        }
        // Partly cloudy
        if (code <= 3) {
            return <Cloud className="h-20 w-20 text-slate-200 drop-shadow-[0_0_25px_rgba(148,163,184,0.4)]" />;
        }
        // Drizzle/Light rain (45-57)
        if (code <= 57) {
            return <CloudDrizzle className="h-20 w-20 text-sky-300 drop-shadow-[0_0_25px_rgba(14,165,233,0.35)]" />;
        }
        // Rain (58-67)
        if (code <= 67) {
            return <CloudRain className="h-20 w-20 text-blue-400 drop-shadow-[0_0_25px_rgba(59,130,246,0.35)]" />;
        }
        // Snow (68-77)
        if (code <= 77) {
            return <CloudSnow className="h-20 w-20 text-cyan-200 drop-shadow-[0_0_25px_rgba(6,182,212,0.35)]" />;
        }
        // Thunderstorm (80-99)
        if (code <= 99) {
            return <CloudLightning className="h-20 w-20 text-violet-300 drop-shadow-[0_0_25px_rgba(167,139,250,0.35)]" />;
        }
        return <Cloud className="h-20 w-20 text-slate-200" />;
    };

    const describeWeather = (code: number, isDay: number) => {
        if (code <= 1) return isDay ? 'Clear skies' : 'Clear night';
        if (code <= 3) return 'Partly cloudy';
        if (code <= 48) return 'Foggy';
        if (code <= 57) return 'Light drizzle';
        if (code <= 67) return 'Rainy';
        if (code <= 77) return 'Snowy';
        if (code <= 82) return 'Rain showers';
        if (code <= 86) return 'Snow showers';
        if (code <= 99) return 'Thunderstorms';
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
                            <Temp value={weather.current.temperature_2m} showUnit={false} />°
                        </div>
                        <div className="flex flex-col items-center gap-2">
                            {getWeatherIcon(weather.current.weather_code, weather.current.is_day)}
                            <span className="text-sm font-medium text-slate-200">{describeWeather(weather.current.weather_code, weather.current.is_day)}</span>
                        </div>
                    </div>
                </div>
                <p className="text-sm font-medium text-slate-300">
                    Feels like <Temp value={weather.current.apparent_temperature} showUnit={false} />° • High <Temp value={weather.daily.temperature_2m_max[0]} showUnit={false} />° • Low <Temp value={weather.daily.temperature_2m_min[0]} showUnit={false} />°
                </p>
                {/* Temperature Graph */}
                <div className="rounded-2xl border border-white/10 bg-gradient-to-br from-white/5 to-white/[0.02] p-6 backdrop-blur-sm">
                    <p className="text-xs uppercase tracking-wider text-slate-300 mb-6 font-semibold">Temperature Trend (Next 12 Hrs)</p>
                    <div className="relative h-40">
                        {(() => {
                            // Get next 12 hours of temperature data
                            const currentHourIndex = weather.hourly.time.findIndex(t => {
                                const hourlyHour = t.split('T')[1]?.split(':')[0];
                                const hourlyDate = t.split('T')[0];
                                const currentDate = weather.current.time.split('T')[0];
                                const currentHour = weather.current.time.split('T')[1]?.split(':')[0];
                                return hourlyDate === currentDate && hourlyHour === currentHour;
                            });
                            const startIdx = currentHourIndex !== -1 ? currentHourIndex : 0;
                            const temps = weather.hourly.temperature_2m.slice(startIdx, startIdx + 12);

                            // Safety check: ensure we have data
                            if (!temps || temps.length === 0) {
                                return (
                                    <div className="flex items-center justify-center h-full text-slate-400 text-sm">
                                        No temperature data available
                                    </div>
                                );
                            }

                            const minTemp = Math.min(...temps);
                            const maxTemp = Math.max(...temps);
                            const tempRange = maxTemp - minTemp || 1;

                            return (
                                <>
                                    <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                                        {/* Grid lines */}
                                        <line x1="0" y1="20" x2="100" y2="20" stroke="rgba(255,255,255,0.05)" strokeWidth="0.5" vectorEffect="non-scaling-stroke" />
                                        <line x1="0" y1="40" x2="100" y2="40" stroke="rgba(255,255,255,0.05)" strokeWidth="0.5" vectorEffect="non-scaling-stroke" />
                                        <line x1="0" y1="60" x2="100" y2="60" stroke="rgba(255,255,255,0.05)" strokeWidth="0.5" vectorEffect="non-scaling-stroke" />
                                        <line x1="0" y1="80" x2="100" y2="80" stroke="rgba(255,255,255,0.05)" strokeWidth="0.5" vectorEffect="non-scaling-stroke" />

                                        {/* Gradient definitions */}
                                        <defs>
                                            <linearGradient id="tempGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                                                <stop offset="0%" stopColor="#3b82f6" />
                                                <stop offset="33%" stopColor="#06b6d4" />
                                                <stop offset="66%" stopColor="#f59e0b" />
                                                <stop offset="100%" stopColor="#ef4444" />
                                            </linearGradient>
                                            <linearGradient id="tempFill" x1="0%" y1="0%" x2="0%" y2="100%">
                                                <stop offset="0%" stopColor="rgba(59,130,246,0.3)" />
                                                <stop offset="100%" stopColor="rgba(59,130,246,0)" />
                                            </linearGradient>
                                            <filter id="glow">
                                                <feGaussianBlur stdDeviation="2" result="coloredBlur" />
                                                <feMerge>
                                                    <feMergeNode in="coloredBlur" />
                                                    <feMergeNode in="SourceGraphic" />
                                                </feMerge>
                                            </filter>
                                        </defs>

                                        {/* Gradient fill under line */}
                                        <polygon
                                            points={`0,100 ${temps.map((temp, i) => {
                                                const x = (i / (temps.length - 1)) * 100;
                                                const y = 100 - ((temp - minTemp) / tempRange) * 70 - 15;
                                                return `${x},${y}`;
                                            }).join(' ')} 100,100`}
                                            fill="url(#tempFill)"
                                            opacity="0.6"
                                        >
                                            <animate
                                                attributeName="opacity"
                                                values="0.4;0.6;0.4"
                                                dur="3s"
                                                repeatCount="indefinite"
                                            />
                                        </polygon>

                                        {/* Temperature line with consistent stroke width */}
                                        <polyline
                                            points={temps.map((temp, i) => {
                                                const x = (i / (temps.length - 1)) * 100;
                                                const y = 100 - ((temp - minTemp) / tempRange) * 70 - 15;
                                                return `${x},${y}`;
                                            }).join(' ')}
                                            fill="none"
                                            stroke="url(#tempGradient)"
                                            strokeWidth="2.5"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            filter="url(#glow)"
                                            vectorEffect="non-scaling-stroke"
                                            strokeDasharray="1000"
                                            strokeDashoffset="1000"
                                        >
                                            <animate
                                                attributeName="stroke-dashoffset"
                                                from="1000"
                                                to="0"
                                                dur="2s"
                                                fill="freeze"
                                            />
                                        </polyline>
                                    </svg>

                                    {/* Temperature dots and labels */}
                                    <div className="absolute inset-0 pointer-events-none">
                                        {temps.map((temp, i) => {
                                            const x = (i / (temps.length - 1)) * 100;
                                            const y = 100 - ((temp - minTemp) / tempRange) * 70 - 15;
                                            const isKeyPoint = i === 0 || i === Math.floor(temps.length / 2) || i === temps.length - 1;

                                            return (
                                                <div
                                                    key={i}
                                                    className="absolute group pointer-events-auto cursor-pointer"
                                                    style={{
                                                        left: `${x}%`,
                                                        top: `${y}%`,
                                                        transform: 'translate(-50%, -50%)',
                                                        zIndex: 10
                                                    }}
                                                >
                                                    {/* Dot - larger and more visible */}
                                                    <div className="w-3 h-3 rounded-full bg-white shadow-lg ring-2 ring-blue-400/60 transition-all duration-300 group-hover:scale-[1.8] group-hover:ring-4 group-hover:ring-blue-400/80 group-hover:shadow-2xl" />

                                                    {/* Temperature label - always visible for key points, hover for others */}
                                                    <div className={`absolute bottom-full mb-3 left-1/2 -translate-x-1/2 transition-all duration-200 ${isKeyPoint ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
                                                        }`}
                                                        style={{ zIndex: 20 }}
                                                    >
                                                        <div className="bg-slate-900/95 backdrop-blur-md text-white text-xs font-bold px-2.5 py-1.5 rounded-lg shadow-2xl whitespace-nowrap border border-white/10">
                                                            <Temp value={temp} showUnit={false} />°
                                                            <div className="absolute top-full left-1/2 -translate-x-1/2 -mt-px">
                                                                <div className="border-[5px] border-transparent border-t-slate-900/95" />
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            );
                                        })}
                                    </div>
                                </>
                            );
                        })()}
                    </div>
                    {/* Time labels with enhanced styling */}
                    <div className="flex justify-between mt-4 text-xs font-medium">
                        <span className="text-blue-300">Now</span>
                        <span className="text-slate-400">6h</span>
                        <span className="text-slate-400">12h</span>
                    </div>
                    {/* Min/Max temperature indicators */}
                    <div className="flex justify-between mt-3 text-xs">
                        <div className="flex items-center gap-1.5">
                            <div className="w-2 h-2 rounded-full bg-blue-400" />
                            <span className="text-slate-400">Low: <Temp value={weather.daily.temperature_2m_min[0]} showUnit={false} />°</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                            <div className="w-2 h-2 rounded-full bg-red-400" />
                            <span className="text-slate-400">High: <Temp value={weather.daily.temperature_2m_max[0]} showUnit={false} />°</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
