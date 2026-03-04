import chalk from 'chalk';
import { ApiService } from '../services/ApiService';

export class WeatherCommand {
    async execute(city: string, options?: any) {
        try {
            if (!city || city.trim() === '') throw new Error('City cannot be empty.');

            // Step 1: Geocode city to get lat/lon using free API (no api key required)
            const geoUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en&format=json`;
            const geoData = await ApiService.get<any>(geoUrl);

            if (!geoData.results || geoData.results.length === 0) {
                throw new Error(`Could not find location for city: ${city}`);
            }
            const { latitude, longitude, name } = geoData.results[0];

            // Step 2: Get weather
            const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`;
            const weatherData = await ApiService.get<any>(weatherUrl);

            const temp = Math.round(weatherData.current_weather.temperature);
            const code = weatherData.current_weather.weathercode;

            // WMO Weather interpretation codes
            let emoji = '☀️';
            if (code >= 1 && code <= 3) emoji = '☁️';
            else if (code >= 45 && code <= 48) emoji = '🌫️';
            else if (code >= 51 && code <= 67) emoji = '🌧️';
            else if (code >= 71 && code <= 77) emoji = '❄️';
            else if (code >= 80 && code <= 82) emoji = '🌧️';
            else if (code >= 85 && code <= 86) emoji = '❄️';
            else if (code >= 95 && code <= 99) emoji = '⛈️';

            console.log(chalk.green(`\nWeather in ${name}: ${temp}°C ${emoji}\n`));
        } catch (e: any) {
            console.error(chalk.red(`Failed to fetch weather: ${e.message}`));
        }
    }
}
