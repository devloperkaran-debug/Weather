import React, { useState, useEffect, useRef } from 'react';
import { Search, MapPin } from 'lucide-react';
import { searchCities } from '../services/api';
import { useWeather } from '../context/WeatherContext';
import { SearchResult } from '../types/weather';

export const SearchBar = () => {
    const [query, setQuery] = useState('');
    const [results, setResults] = useState<SearchResult[]>([]);
    const [isOpen, setIsOpen] = useState(false);
    const { fetchWeather } = useWeather();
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
        <div className="relative w-full max-w-md" ref={wrapperRef}>
            <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                <input
                    type="text"
                    className="w-full pl-10 pr-4 py-2 rounded-full bg-white shadow-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-800"
                    placeholder="Search city..."
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                />
            </div>
            {isOpen && results.length > 0 && (
                <div className="absolute z-10 w-full mt-1 bg-white rounded-lg shadow-lg max-h-60 overflow-auto">
                    {results.map((city) => (
                        <button
                            key={city.id}
                            className="w-full text-left px-4 py-2 hover:bg-gray-100 flex items-center gap-2"
                            onClick={() => handleSelect(city)}
                        >
                            <MapPin className="h-4 w-4 text-gray-400" />
                            <div>
                                <div className="font-medium text-gray-800">{city.name}</div>
                                <div className="text-xs text-gray-500">{city.admin1}, {city.country}</div>
                            </div>
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
};
