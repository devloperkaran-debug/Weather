import React from 'react';
import { useWeather } from '../context/WeatherContext';
import { MapPin, Trash2, Sparkles } from 'lucide-react';

export const FavoritesList = () => {
    const { favorites, fetchWeather, toggleFavorite } = useWeather();

    return (
        <div className="glass-card glass-card--light p-6">
            <div className="mb-4 flex items-center justify-between">
                <h2 className="text-xl font-semibold text-white">Saved locations</h2>
                <Sparkles className="h-5 w-5 text-slate-300" />
            </div>

            {favorites.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-white/20 px-4 py-6 text-center text-sm text-slate-300">
                    Pin your go-to cities for one-tap access.
                </div>
            ) : (
                <div className="flex flex-col gap-3">
                    {favorites.map((city) => (
                        <div
                            key={city._id}
                            className="group flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-slate-100"
                        >
                            <button
                                className="flex flex-1 items-center gap-3 text-left"
                                onClick={() => fetchWeather(city.lat, city.lon, city.name)}
                            >
                                <MapPin className="h-4 w-4 text-sky-300" />
                                <div>
                                    <span className="block text-sm font-medium text-white">{city.name}</span>
                                    {city.country && <span className="text-xs text-slate-300">{city.country}</span>}
                                </div>
                            </button>
                            <button
                                onClick={(e) => {
                                    e.stopPropagation();
                                    toggleFavorite(city);
                                }}
                                className="rounded-full p-2 text-slate-400 transition hover:text-rose-300"
                                aria-label={`Remove ${city.name}`}
                            >
                                <Trash2 className="h-4 w-4" />
                            </button>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};
