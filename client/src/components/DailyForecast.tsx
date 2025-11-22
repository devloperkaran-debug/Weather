import { useWeather } from '../context/WeatherContext';
import { Cloud, Sun, CloudRain, CloudSnow, CloudLightning, Moon, CloudDrizzle } from 'lucide-react';
import { format } from 'date-fns';
import { useRef, useCallback, useEffect, useMemo } from 'react';

// Helper functions (moved outside or duplicated as per instruction's implied structure)
// In a real app, these would likely be in a utility file or passed down via props/context
const getWeatherIcon = (code: number, isDay: number = 1, size: string = 'h-5 w-5') => {
    if (code <= 1) {
        return isDay
            ? <Sun className={`${size} text-yellow-300`} />
            : <Moon className={`${size} text-indigo-200`} />;
    }
    if (code <= 3) return <Cloud className={`${size} text-slate-200`} />;
    if (code <= 57) return <CloudDrizzle className={`${size} text-sky-300`} />;
    if (code <= 67) return <CloudRain className={`${size} text-blue-400`} />;
    if (code <= 77) return <CloudSnow className={`${size} text-cyan-200`} />;
    if (code <= 99) return <CloudLightning className={`${size} text-violet-300`} />;
    return <Cloud className={`${size} text-slate-200`} />;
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

// New DailyForecast component (7-day outlook)
export const DailyForecast = () => {
    const { weather, setHoveredDay, selectedDay, setSelectedDay } = useWeather();
    const hoverTimeoutRef = useRef<number | null>(null);

    if (!weather) return null;

    // Cleanup timeout on unmount
    useEffect(() => {
        return () => {
            if (hoverTimeoutRef.current) {
                clearTimeout(hoverTimeoutRef.current);
            }
        };
    }, []);

    // Debounce hover updates to prevent lag - memoized to prevent re-renders
    const handleMouseEnter = useCallback((index: number) => {
        if (hoverTimeoutRef.current) {
            clearTimeout(hoverTimeoutRef.current);
        }
        hoverTimeoutRef.current = window.setTimeout(() => setHoveredDay(index), 150);
    }, [setHoveredDay]);

    const handleMouseLeave = useCallback(() => {
        if (hoverTimeoutRef.current) {
            clearTimeout(hoverTimeoutRef.current);
        }
        setHoveredDay(null);
    }, [setHoveredDay]);

    return (
        <div className="glass-card glass-card--light p-6 w-full">
            <h2 className="text-xl font-semibold text-white mb-4">7-day outlook</h2>
            <div className="flex flex-col gap-3">
                {weather.daily.time.map((time, index) => (
                    <div
                        key={time}
                        className={`flex items-center rounded-2xl border px-4 py-3 transition-all duration-200 cursor-pointer ${selectedDay === index
                            ? 'bg-white/10 border-white/20'
                            : 'bg-white/5 border-white/10 hover:bg-white/10 hover:border-white/15'
                            }`}
                        onMouseEnter={() => handleMouseEnter(index)}
                        onMouseLeave={handleMouseLeave}
                        onClick={() => setSelectedDay(index === selectedDay ? null : index)}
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

// New DailyForecastGrid component (24-hour forecast)
export const DailyForecastGrid = () => {
    const { weather, hoveredDay, selectedDay } = useWeather();

    if (!weather) return null;

    // Get hourly data for a specific day - memoized
    const getHourlyDataForDay = useCallback((dayIndex: number) => {
        const dayDate = weather.daily.time[dayIndex];
        const hourlyIndices: number[] = [];

        weather.hourly.time.forEach((time, index) => {
            if (time.startsWith(dayDate)) {
                hourlyIndices.push(index);
            }
        });

        return hourlyIndices.map(index => ({
            time: weather.hourly.time[index],
            temp: weather.hourly.temperature_2m[index],
            code: weather.hourly.weather_code[index],
            isDay: weather.hourly.is_day[index]
        }));
    }, [weather]);

    // Memoize the active day index - null if nothing selected/hovered
    const activeDayIndex = useMemo(() => {
        return hoveredDay ?? selectedDay ?? null;
    }, [hoveredDay, selectedDay]);

    // Memoize the hourly data to prevent recalculation on every render
    const activeHourlyData = useMemo(() => {
        if (activeDayIndex === null) return [];
        return getHourlyDataForDay(activeDayIndex);
    }, [activeDayIndex, getHourlyDataForDay]);

    const activeDate = activeDayIndex !== null ? weather.daily.time[activeDayIndex] : null;

    return (
        <div className="glass-card glass-card--light p-8 w-full flex flex-col min-h-[600px]">
            {activeDayIndex !== null ? (
                <>
                    <div className="mb-6 flex items-end justify-between">
                        <h3 className="text-2xl font-semibold text-white">
                            {activeDayIndex === 0 ? 'Today' : format(new Date(activeDate!), 'EEEE, MMM d')}
                        </h3>
                        <span className="text-sm font-medium uppercase tracking-wider text-slate-400">24-hour forecast</span>
                    </div>

                    {activeHourlyData.length > 0 ? (
                        <div className="grid grid-cols-4 grid-rows-6 gap-4 flex-1">
                            {activeHourlyData.map((hour) => (
                                <div
                                    key={hour.time}
                                    className="flex flex-col items-center justify-center gap-2 rounded-2xl border border-white/5 bg-white/5 p-3 transition hover:bg-white/10"
                                >
                                    <span className="text-xs text-slate-400 font-medium uppercase">
                                        {(() => {
                                            const hourNum = parseInt(hour.time.split('T')[1].split(':')[0]);
                                            const period = hourNum >= 12 ? 'PM' : 'AM';
                                            const displayHour = hourNum === 0 ? 12 : hourNum > 12 ? hourNum - 12 : hourNum;
                                            return `${displayHour}${period}`;
                                        })()}
                                    </span>
                                    {getWeatherIcon(hour.code, hour.isDay, 'h-8 w-8')}
                                    <span className="text-lg font-bold text-white">{Math.round(hour.temp)}°</span>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="flex h-full items-center justify-center text-slate-400">
                            No hourly data available
                        </div>
                    )}
                </>
            ) : (
                <div className="flex h-full flex-col items-center justify-center gap-4 text-center">
                    <svg className="h-16 w-16 text-slate-400/50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    <div>
                        <h3 className="text-xl font-semibold text-white mb-2">24-Hour Forecast</h3>
                        <p className="text-sm text-slate-400 max-w-xs">
                            Hover over or click a day in the 7-day outlook to see its hourly forecast
                        </p>
                    </div>
                </div>
            )}
        </div>
    );
};
