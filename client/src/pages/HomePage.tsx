
import { SearchBar } from '../components/SearchBar';
import { CurrentWeather } from '../components/CurrentWeather';
import { HourlyForecast } from '../components/HourlyForecast';
import { DailyForecast } from '../components/DailyForecast';
import { WeatherDetails } from '../components/WeatherDetails';
import { FavoritesList } from '../components/FavoritesList';
import { useWeather } from '../context/WeatherContext';

export const HomePage = () => {
    const { loading, error, weather } = useWeather();

    return (
        <div className="min-h-screen bg-[#f0f2f5] p-4 md:p-8">
            <div className="max-w-6xl mx-auto">
                <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
                    <div className="flex items-center gap-2">
                        <img src="https://www.gstatic.com/images/branding/product/1x/weather_48dp.png" alt="Logo" className="h-8 w-8" />
                        <span className="text-xl font-medium text-gray-600">Weather</span>
                    </div>
                    <SearchBar />
                    <div className="w-8 hidden md:block"></div> {/* Spacer */}
                </div>

                {loading && !weather && (
                    <div className="flex justify-center items-center h-96">
                        <div className="animate-spin rounded-full h-12 w-12 border-4 border-blue-500 border-t-transparent"></div>
                    </div>
                )}

                {error && (
                    <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-xl mb-6 text-center">
                        {error}
                    </div>
                )}

                {!loading && !weather && !error && (
                    <div className="flex flex-col justify-center items-center h-96 text-center">
                        <div className="mb-4">
                            <svg className="w-24 h-24 mx-auto text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" />
                            </svg>
                        </div>
                        <h2 className="text-2xl font-medium text-gray-700 mb-2">Welcome to Weather</h2>
                        <p className="text-gray-500 max-w-md">
                            Search for a city above to get started, or allow location access to see weather for your current location.
                        </p>
                    </div>
                )}

                {weather && (
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                        <div className="lg:col-span-2 space-y-6">
                            <CurrentWeather />
                            <HourlyForecast />
                            <DailyForecast />
                        </div>
                        <div className="lg:col-span-1 space-y-6">
                            <WeatherDetails />
                            <FavoritesList />
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};
