

import { SearchBar } from '../components/SearchBar';
import { CurrentWeather } from '../components/CurrentWeather';
import { HourlyForecast } from '../components/HourlyForecast';
import { DailyForecast, DailyForecastGrid } from '../components/DailyForecast';
import { WeatherDetails } from '../components/WeatherDetails';
import { FavoritesList } from '../components/FavoritesList';
import { useWeather } from '../context/WeatherContext';

export const HomePage = () => {
    const { loading, error, weather } = useWeather();

    const quickStats = [
        { label: 'Coverage', value: '185k+', helper: 'Searchable places' },
        { label: 'Updates', value: 'Hourly', helper: 'Fresh Open-Meteo data' },
        { label: 'Forecasts', value: '24h', helper: 'Minute-level detail' },
        { label: 'Favorites', value: 'Sync', helper: 'Cloud backed storage' },
    ];

    return (
        <div className="relative min-h-screen overflow-hidden bg-transparent px-4 py-8 text-slate-50 md:px-8">
            <div className="pointer-events-none absolute inset-0">
                <div className="absolute -top-32 -right-10 h-72 w-72 rounded-full bg-sky-500/30 blur-[160px]" />
                <div className="absolute top-1/3 -left-16 h-80 w-80 rounded-full bg-indigo-600/20 blur-[160px]" />
                <div className="absolute bottom-0 right-1/4 h-64 w-64 rounded-full bg-purple-500/20 blur-[140px]" />
            </div>

            <div className="relative z-10 mx-auto max-w-6xl space-y-10">
                <div className="glass-card relative overflow-hidden px-6 py-8 md:px-10">
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-sky-500/15 via-transparent to-fuchsia-500/10" />
                    <div className="relative z-10 grid gap-8 lg:grid-cols-[1.3fr,1fr]">
                        <div className="space-y-6">
                            <div className="flex items-center gap-4 text-sm font-semibold uppercase tracking-[0.5em] text-slate-200">
                                <img
                                    src="https://www.gstatic.com/images/branding/product/1x/weather_48dp.png"
                                    alt=""
                                    className="h-12 w-12 rounded-2xl bg-white/90 p-2 shadow-[0_12px_30px_rgba(15,23,42,0.55)]"
                                />
                                <span className="text-2xl tracking-[0.35em]">Weather</span>
                            </div>
                            <div className="space-y-3">
                                <h1 className="text-3xl font-semibold leading-tight text-white md:text-4xl">
                                    Plan your day with confident, hyperlocal forecasts.
                                </h1>
                                <p className="text-base text-slate-200 md:text-lg">
                                    Search any city worldwide, monitor hourly changes, and pin go-to locations with a polished Google Weather–inspired view.
                                </p>
                            </div>
                            <div className="max-w-xl">
                                <SearchBar />
                            </div>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            {quickStats.map((stat) => (
                                <div key={stat.label} className="rounded-2xl border border-white/10 bg-white/5 p-4 text-slate-100 backdrop-blur">
                                    <p className="text-xs uppercase tracking-wider text-slate-300">{stat.label}</p>
                                    <p className="mt-2 text-2xl font-semibold">{stat.value}</p>
                                    <p className="text-xs text-slate-400">{stat.helper}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {loading && !weather && (
                    <div className="glass-card flex h-72 items-center justify-center">
                        <div className="h-12 w-12 animate-spin rounded-full border-4 border-sky-400 border-t-transparent" aria-label="Loading" />
                    </div>
                )}

                {error && (
                    <div className="glass-card border border-red-400/30 bg-red-500/10 px-6 py-4 text-center text-sm font-medium text-red-100">
                        {error}
                    </div>
                )}

                {!loading && !weather && !error && (
                    <div className="glass-card flex flex-col items-center justify-center gap-4 px-8 py-16 text-center">
                        <svg className="h-20 w-20 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" />
                        </svg>
                        <div>
                            <h2 className="text-2xl font-semibold text-white">Welcome back 👋</h2>
                            <p className="mt-2 text-slate-300">
                                Start typing a city above to see real-time conditions, or allow location access for instant local weather.
                            </p>
                        </div>
                    </div>
                )}


                {loading && weather && (
                    <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
                        <div className="space-y-8 lg:col-span-2">
                            {/* Loading skeleton for CurrentWeather */}
                            <div className="glass-card relative overflow-hidden p-8 animate-pulse">
                                <div className="h-6 w-32 bg-slate-700/50 rounded mb-4" />
                                <div className="h-10 w-48 bg-slate-700/50 rounded mb-6" />
                                <div className="h-32 w-full bg-slate-700/30 rounded-2xl" />
                            </div>
                            {/* Loading skeleton for HourlyForecast */}
                            <div className="glass-card glass-card--light p-6 animate-pulse">
                                <div className="h-6 w-40 bg-slate-700/50 rounded mb-4" />
                                <div className="h-24 w-full bg-slate-700/30 rounded-2xl" />
                            </div>
                            {/* Loading skeleton for DailyForecast */}
                            <div className="glass-card glass-card--light p-6 animate-pulse">
                                <div className="h-6 w-36 bg-slate-700/50 rounded mb-4" />
                                <div className="space-y-3">
                                    {[...Array(7)].map((_, i) => (
                                        <div key={i} className="h-12 w-full bg-slate-700/30 rounded-xl" />
                                    ))}
                                </div>
                            </div>
                        </div>
                        <div className="space-y-8">
                            {/* Loading skeleton for WeatherDetails */}
                            <div className="glass-card glass-card--light p-6 animate-pulse">
                                <div className="h-6 w-32 bg-slate-700/50 rounded mb-4" />
                                <div className="grid grid-cols-2 gap-4">
                                    {[...Array(8)].map((_, i) => (
                                        <div key={i} className="h-20 bg-slate-700/30 rounded-2xl" />
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {weather && !loading && (
                    <div className="grid grid-cols-1 gap-8 lg:grid-cols-3 animate-in fade-in duration-300">
                        <div className="space-y-8 lg:col-span-2">
                            <CurrentWeather />
                            <HourlyForecast />
                            <DailyForecast />
                        </div>
                        <div className="space-y-8">
                            <WeatherDetails />
                            <FavoritesList />
                            <DailyForecastGrid />
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};
