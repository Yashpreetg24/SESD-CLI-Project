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
exports.QuoteCommand = void 0;
const chalk_1 = __importDefault(require("chalk"));
const ApiService_1 = require("../services/ApiService");
class QuoteCommand {
    execute() {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                const response = yield ApiService_1.ApiService.get('https://dummyjson.com/quotes/random');
                console.log(chalk_1.default.green('\n--- Random Quote ---'));
                console.log(chalk_1.default.italic(`"${response.quote}"`));
                console.log(chalk_1.default.bold(`— ${response.author}`));
                console.log(chalk_1.default.green('--------------------\n'));
            }
            catch (e) {
                console.error(chalk_1.default.red(`Failed to fetch quote: ${e.message}`));
            }
        });
    }
}
exports.QuoteCommand = QuoteCommand;
