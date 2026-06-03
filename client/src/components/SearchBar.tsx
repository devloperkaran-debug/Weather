import React, { useState, useEffect, useRef } from 'react';
import { Search, MapPin } from 'lucide-react';
import { searchCities } from '../services/api';
import { useWeather } from '../context/WeatherContext';
import type { SearchResult } from '../types/weather';

export const SearchBar = () => {
    const [query, setQuery] = useState('');
    const [results, setResults] = useState<SearchResult[]>([]);
    const [isOpen, setIsOpen] = useState(false);
    const { fetchWeather, temperatureUnit, setTemperatureUnit } = useWeather();
    const wrapperRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const delayDebounceFn = setTimeout(async () => {
            if (query.length > 2) {
                try {
                    const data = await searchCities(query);
                    setResults(data);
                    setIsOpen(true);
                } catch (e) {
                    console.error(e);
                }
            } else {
                setResults([]);
                setIsOpen(false);
            }
        }, 500);

        return () => clearTimeout(delayDebounceFn);
    }, [query]);

    const handleSelect = (city: SearchResult) => {
        fetchWeather(city.latitude, city.longitude, city.name);
        setQuery('');
        setIsOpen(false);
    };

    return (
        <div className="flex gap-3 items-center w-full">
            <div className="relative flex-1" ref={wrapperRef}>
                <div className="relative">
                    <Search className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 h-5 w-5" />
                    <input
                        type="text"
                        className="w-full rounded-2xl border border-white/30 bg-white/80 px-11 py-3 text-base text-slate-800 shadow-xl placeholder:text-slate-400 focus:border-transparent focus:outline-none focus:ring-2 focus:ring-sky-400"
                        placeholder="Search a city or region..."
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                    />
                </div>
                {isOpen && (
                    <div className="absolute z-10 mt-2 w-full max-h-64 overflow-auto rounded-2xl border border-white/40 bg-white/95 p-1 shadow-2xl">
                        {results.length > 0 ? (
                            results.map((city) => (
                                <button
                                    key={city.id}
                                    className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left text-slate-700 transition hover:bg-slate-100"
                                    onClick={() => handleSelect(city)}
                                >
                                    <MapPin className="h-4 w-4 text-slate-400" />
                                    <div>
                                        <div className="font-medium">{city.name}</div>
                                        <div className="text-xs text-slate-500">
                                            {[city.admin1, city.country].filter(Boolean).join(', ')}
                                        </div>
                                    </div>
                                </button>
                            ))
                        ) : (
                            <div className="p-4 text-center text-slate-500 text-sm">
                                No results found
                            </div>
                        )}
                    </div>
                )}
            </div>

            {/* Temperature Unit Selector */}
            <div className="flex rounded-2xl border border-white/30 bg-white/80 shadow-xl overflow-hidden">
                <button
                    onClick={() => setTemperatureUnit('C')}
                    className={`px-4 py-3 text-base font-semibold transition-all ${temperatureUnit === 'C'
                        ? 'bg-sky-500 text-white'
                        : 'text-slate-600 hover:bg-white/50'
                        }`}
                >
                    °C
                </button>
                <button
                    onClick={() => setTemperatureUnit('F')}
                    className={`px-4 py-3 text-base font-semibold transition-all ${temperatureUnit === 'F'
                        ? 'bg-sky-500 text-white'
                        : 'text-slate-600 hover:bg-white/50'
                        }`}
                >
                    °F
                </button>
            </div>
        </div>
    );
};
