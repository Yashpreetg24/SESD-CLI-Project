"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.GreetCommand = void 0;
const Command_1 = require("../core/Command");
const chalk_1 = __importDefault(require("chalk"));
const validation_1 = require("../utils/validation");
class GreetCommand extends Command_1.Command {
    constructor() {
        super(...arguments);
        this.name = 'greet';
        this.description = 'Greets a given person with optional loudness';
    }
    register(program) {
        program
            .command(this.name)
            .description(this.description)
            .argument('<name>', 'Name of the person to greet')
            .option('-l, --loud', 'Output the greeting in uppercase')
            .action((name, options) => {
            this.execute(name, options);
        });
    }
    execute(name, options) {
        try {
            (0, validation_1.validateNotEmpty)(name, 'Name');
            let msg = `Hello, ${name}!`;
            if (options.loud) {
                msg = msg.toUpperCase();
            }
            console.log(chalk_1.default.green.bold(msg));
        }
        catch (e) {
            console.error(chalk_1.default.red(e.message));
        }
    }
}
exports.GreetCommand = GreetCommand;
