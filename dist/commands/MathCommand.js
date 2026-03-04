"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.MathCommand = void 0;
const Command_1 = require("../core/Command");
const chalk_1 = __importDefault(require("chalk"));
const validation_1 = require("../utils/validation");
class MathCommand extends Command_1.Command {
    constructor() {
        super(...arguments);
        this.name = 'math';
        this.description = 'Evaluate a simple math expression';
    }
    register(program) {
        program
            .command(this.name)
            .description(this.description)
            .argument('<num1>', 'First number')
            .argument('<num2>', 'Second number')
            .argument('<operation>', 'Operation: add, sub, mul, div')
            .action((num1, num2, operation) => {
            this.execute(num1, num2, operation);
        });
    }
    execute(num1Str, num2Str, operation) {
        try {
            const num1 = (0, validation_1.validateNumber)(num1Str, 'First number');
            const num2 = (0, validation_1.validateNumber)(num2Str, 'Second number');
            let result = 0;
            let symbol = '';
            switch (operation.toLowerCase()) {
                case 'add':
                    result = num1 + num2;
                    symbol = '+';
                    break;
                case 'sub':
                    result = num1 - num2;
                    symbol = '-';
                    break;
                case 'mul':
                    result = num1 * num2;
                    symbol = '*';
                    break;
                case 'div':
                    if (num2 === 0)
                        throw new Error('Cannot divide by zero');
                    result = num1 / num2;
                    symbol = '/';
                    break;
                default:
                    throw new Error('Invalid operation. Use add, sub, mul, or div.');
            }
            console.log(chalk_1.default.green(`Result: ${num1} ${symbol} ${num2} = ${chalk_1.default.bold(result)}`));
        }
        catch (e) {
            console.error(chalk_1.default.red(`Math Error: ${e.message}`));
        }
    }
}
exports.MathCommand = MathCommand;
