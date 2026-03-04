"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Base64Command = void 0;
const Command_1 = require("../core/Command");
const chalk_1 = __importDefault(require("chalk"));
const validation_1 = require("../utils/validation");
class Base64Command extends Command_1.Command {
    constructor() {
        super(...arguments);
        this.name = 'base64';
        this.description = 'Encode or decode a text string to/from Base64';
    }
    register(program) {
        program
            .command(this.name)
            .description(this.description)
            .argument('<action>', 'Action: encode or decode')
            .argument('<text>', 'Text to process')
            .action((action, text) => {
            this.execute(action, text);
        });
    }
    execute(action, text) {
        try {
            (0, validation_1.validateNotEmpty)(action, 'Action');
            (0, validation_1.validateNotEmpty)(text, 'Text');
            if (action.toLowerCase() === 'encode') {
                const encoded = Buffer.from(text).toString('base64');
                console.log(chalk_1.default.green(`Encoded text: ${chalk_1.default.bold(encoded)}`));
            }
            else if (action.toLowerCase() === 'decode') {
                const decoded = Buffer.from(text, 'base64').toString('utf8');
                console.log(chalk_1.default.green(`Decoded text: ${chalk_1.default.bold(decoded)}`));
            }
            else {
                throw new Error('Invalid action. Use "encode" or "decode".');
            }
        }
        catch (e) {
            console.error(chalk_1.default.red(`Base64 Error: ${e.message}`));
        }
    }
}
exports.Base64Command = Base64Command;
