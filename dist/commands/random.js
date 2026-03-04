"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.RandomCommand = void 0;
const chalk_1 = __importDefault(require("chalk"));
class RandomCommand {
    execute(minStr = "1", maxStr = "100") {
        try {
            const min = parseInt(minStr, 10);
            const max = parseInt(maxStr, 10);
            if (isNaN(min) || isNaN(max))
                throw new Error('Arguments must be valid integers.');
            if (min > max)
                throw new Error('Minimum cannot be greater than maximum.');
            const result = Math.floor(Math.random() * (max - min + 1)) + min;
            console.log(chalk_1.default.green(`Random number (${min}-${max}): ${chalk_1.default.bold(result)}`));
        }
        catch (e) {
            console.error(chalk_1.default.red(`Random Error: ${e.message}`));
        }
    }
}
exports.RandomCommand = RandomCommand;
