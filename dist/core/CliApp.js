"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CliApp = void 0;
const commander_1 = require("commander");
class CliApp {
    constructor() {
        this.commands = [];
        this.program = new commander_1.Command();
        this.program
            .name('ezcli')
            .description('A simple CLI tool with various utilities')
            .version('1.0.0');
    }
    /**
     * Register a new command to the CLI.
     */
    registerCommand(command) {
        this.commands.push(command);
        command.register(this.program);
    }
    /**
     * Parse the command line arguments and execute the corresponding command.
     */
    start(argv) {
        this.program.parse(argv);
    }
}
exports.CliApp = CliApp;
