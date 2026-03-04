"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CalculatorCommand = void 0;
const chalk_1 = __importDefault(require("chalk"));
class CalculatorCommand {
    execute(num1Str, operation, num2Str) {
        try {
            const num1 = parseFloat(num1Str);
            const num2 = parseFloat(num2Str);
            if (isNaN(num1) || isNaN(num2)) {
                throw new Error('Both arguments must be valid numbers.');
            }
            let result = 0;
            let symbol = '';
            switch (operation) {
                case '+':
                case 'add':
                    result = num1 + num2;
                    symbol = '+';
                    break;
                case '-':
                case 'sub':
                    result = num1 - num2;
                    symbol = '-';
                    break;
                case '*':
                case 'x':
                case 'mul':
                    result = num1 * num2;
                    symbol = '*';
                    break;
                case '/':
                case 'div':
                    if (num2 === 0)
                        throw new Error('Cannot divide by zero');
                    result = num1 / num2;
                    symbol = '/';
                    break;
                default:
                    throw new Error('Invalid operation. Use +, -, *, or /');
            }
            console.log(chalk_1.default.green(`Result: ${num1} ${symbol} ${num2} = ${chalk_1.default.bold(result)}`));
        }
        catch (e) {
            console.error(chalk_1.default.red(`Calculator Error: ${e.message}`));
        }
    }
}
exports.CalculatorCommand = CalculatorCommand;
