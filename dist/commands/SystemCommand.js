"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.SystemCommand = void 0;
const Command_1 = require("../core/Command");
const os_1 = __importDefault(require("os"));
const chalk_1 = __importDefault(require("chalk"));
class SystemCommand extends Command_1.Command {
    constructor() {
        super(...arguments);
        this.name = 'system';
        this.description = 'Output OS and memory information';
    }
    register(program) {
        program
            .command(this.name)
            .description(this.description)
            .action(() => {
            this.execute();
        });
    }
    execute() {
        try {
            console.log(chalk_1.default.blue('Fetching System Information...'));
            console.log(chalk_1.default.green('\n--- System Info ---'));
            console.log(`${chalk_1.default.bold('OS Platform:')} ${os_1.default.platform()}`);
            console.log(`${chalk_1.default.bold('OS Architecture:')} ${os_1.default.arch()}`);
            console.log(`${chalk_1.default.bold('OS Release:')} ${os_1.default.release()}`);
            console.log(`${chalk_1.default.bold('Total Memory:')} ${(os_1.default.totalmem() / 1024 / 1024 / 1024).toFixed(2)} GB`);
            console.log(`${chalk_1.default.bold('Free Memory:')} ${(os_1.default.freemem() / 1024 / 1024 / 1024).toFixed(2)} GB`);
            console.log(`${chalk_1.default.bold('CPUs:')} ${os_1.default.cpus().length}`);
            console.log(chalk_1.default.green('-------------------\n'));
        }
        catch (e) {
            console.error(chalk_1.default.red(`System Error: ${e.message}`));
        }
    }
}
exports.SystemCommand = SystemCommand;
