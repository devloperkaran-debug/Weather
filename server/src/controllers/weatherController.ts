import { Request, Response } from 'express';
import axios from 'axios';

const OPEN_METEO_URL = 'https://api.open-meteo.com/v1/forecast';
const GEOCODING_URL = 'https://geocoding-api.open-meteo.com/v1/search';

export const getWeather = async (req: Request, res: Response) => {
    const { lat, lon } = req.query;

    if (!lat || !lon) {
        return res.status(400).json({ message: 'Latitude and Longitude are required' });
    }

    try {
        // Fetch weather data
        const weatherResponse = await axios.get(OPEN_METEO_URL, {
            params: {
                latitude: lat,
                longitude: lon,
                current: 'temperature_2m,relative_humidity_2m,apparent_temperature,is_day,weather_code,wind_speed_10m,wind_direction_10m,pressure_msl,surface_pressure,cloud_cover,uv_index',
                hourly: 'temperature_2m,weather_code,is_day,uv_index',
                daily: 'weather_code,temperature_2m_max,temperature_2m_min,sunrise,sunset,uv_index_max,precipitation_sum,rain_sum',
                timezone: 'auto',
                forecast_days: 8
            }
        });

        // Fetch air quality data
        let aqiData = null;
        try {
            const aqiResponse = await axios.get('https://air-quality-api.open-meteo.com/v1/air-quality', {
                params: {
                    latitude: lat,
                    longitude: lon,
                    current: 'us_aqi,pm10,pm2_5',
                    timezone: 'auto'
                }
            });
            aqiData = aqiResponse.data.current;
        } catch (aqiError) {
            console.log('AQI data not available for this location');
        }

        // Combine both responses
        const combinedData = {
            ...weatherResponse.data,
            air_quality: aqiData
        };

        res.json(combinedData);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Error fetching weather data' });
    }
};

export const searchCity = async (req: Request, res: Response) => {
    const { query } = req.query;

    if (!query) {
        return res.status(400).json({ message: 'Query is required' });
    }

    try {
        const response = await axios.get(GEOCODING_URL, {
            params: {
                name: query,
                count: 100,
                language: 'en',
                format: 'json'
            }
        });

        console.log(`Search query: "${query}", Results found: ${response.data.results?.length || 0}`);
        res.json(response.data.results || []);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Error searching city' });
    }
};
