import { useWeather } from '../context/WeatherContext';

interface TempProps {
    value: number;
    className?: string;
    showUnit?: boolean;
}

export const Temp = ({ value, className = '', showUnit = true }: TempProps) => {
    const { convertTemp, temperatureUnit } = useWeather();
    const converted = Math.round(convertTemp(value));

    return (
        <span className={className}>
            {converted}{showUnit ? `°${temperatureUnit}` : ''}
        </span>
    );
};
