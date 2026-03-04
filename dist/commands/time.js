"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.TimeCommand = void 0;
const chalk_1 = __importDefault(require("chalk"));
class TimeCommand {
    execute() {
        try {
            const now = new Date();
            console.log(chalk_1.default.green(`\nCurrent Time: ${chalk_1.default.bold(now.toLocaleString())}\n`));
        }
        catch (e) {
            console.error(chalk_1.default.red(`Failed to get time: ${e.message}`));
        }
    }
}
exports.TimeCommand = TimeCommand;
