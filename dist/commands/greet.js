"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.GreetCommand = void 0;
const chalk_1 = __importDefault(require("chalk"));
class GreetCommand {
    execute(name, options) {
        try {
            if (!name || name.trim() === '')
                throw new Error('Name cannot be empty.');
            let msg = `Hello ${name} 👋`;
            if (options && options.loud) {
                msg = msg.toUpperCase();
            }
            console.log(chalk_1.default.green(msg));
        }
        catch (e) {
            console.error(chalk_1.default.red(e.message));
        }
    }
}
exports.GreetCommand = GreetCommand;
