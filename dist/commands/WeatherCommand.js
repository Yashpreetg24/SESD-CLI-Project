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
const Command_1 = require("../core/Command");
const ApiService_1 = require("../services/ApiService");
const chalk_1 = __importDefault(require("chalk"));
const validation_1 = require("../utils/validation");
class WeatherCommand extends Command_1.Command {
    constructor() {
        super(...arguments);
        this.name = 'weather';
        this.description = 'Fetch current weather for a city';
    }
    register(program) {
        program
            .command(this.name)
            .description(this.description)
            .argument('<city>', 'City name to get weather for')
            .action((city) => __awaiter(this, void 0, void 0, function* () {
            yield this.execute(city);
        }));
    }
    execute(city) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                (0, validation_1.validateNotEmpty)(city, 'City');
                console.log(chalk_1.default.blue(`Fetching weather for ${city}...`));
                // wttr.in format=3 gives a nice short text string
                const data = yield ApiService_1.ApiService.get(`https://wttr.in/${encodeURIComponent(city)}?format=3`);
                console.log(chalk_1.default.green('\n--- Weather Info ---'));
                console.log(data.trim());
                console.log(chalk_1.default.green('--------------------\n'));
            }
            catch (e) {
                console.error(chalk_1.default.red(`Failed to fetch weather: ${e.message}`));
            }
        });
    }
}
exports.WeatherCommand = WeatherCommand;
