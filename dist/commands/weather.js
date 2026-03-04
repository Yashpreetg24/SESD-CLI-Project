"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.WeatherCommand = void 0;
const chalk_1 = __importDefault(require("chalk"));
const ApiService_1 = require("../services/ApiService");
class WeatherCommand {
    execute(city, options) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                if (!city || city.trim() === '')
                    throw new Error('City cannot be empty.');
                // Step 1: Geocode city to get lat/lon using free API (no api key required)
                const geoUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en&format=json`;
                const geoData = yield ApiService_1.ApiService.get(geoUrl);
                if (!geoData.results || geoData.results.length === 0) {
                    throw new Error(`Could not find location for city: ${city}`);
                }
                const { latitude, longitude, name } = geoData.results[0];
                // Step 2: Get weather
                const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`;
                const weatherData = yield ApiService_1.ApiService.get(weatherUrl);
                const temp = Math.round(weatherData.current_weather.temperature);
                const code = weatherData.current_weather.weathercode;
                // WMO Weather interpretation codes
                let emoji = '☀️';
                if (code >= 1 && code <= 3)
                    emoji = '☁️';
                else if (code >= 45 && code <= 48)
                    emoji = '🌫️';
                else if (code >= 51 && code <= 67)
                    emoji = '🌧️';
                else if (code >= 71 && code <= 77)
                    emoji = '❄️';
                else if (code >= 80 && code <= 82)
                    emoji = '🌧️';
                else if (code >= 85 && code <= 86)
                    emoji = '❄️';
                else if (code >= 95 && code <= 99)
                    emoji = '⛈️';
                console.log(chalk_1.default.green(`\nWeather in ${name}: ${temp}°C ${emoji}\n`));
            }
            catch (e) {
                console.error(chalk_1.default.red(`Failed to fetch weather: ${e.message}`));
            }
        });
    }
}
exports.WeatherCommand = WeatherCommand;
