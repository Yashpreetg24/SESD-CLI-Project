"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.FileInfoCommand = void 0;
const Command_1 = require("../core/Command");
const fs_1 = __importDefault(require("fs"));
const path_1 = __importDefault(require("path"));
const chalk_1 = __importDefault(require("chalk"));
const validation_1 = require("../utils/validation");
class FileInfoCommand extends Command_1.Command {
    constructor() {
        super(...arguments);
        this.name = 'fileinfo';
        this.description = 'Read and display file stats in the current directory';
    }
    register(program) {
        program
            .command(this.name)
            .description(this.description)
            .argument('<filename>', 'Name of the file to check')
            .action((filename) => {
            this.execute(filename);
        });
    }
    execute(filename) {
        try {
            (0, validation_1.validateNotEmpty)(filename, 'Filename');
            const filePath = path_1.default.resolve(process.cwd(), filename);
            if (!fs_1.default.existsSync(filePath)) {
                throw new Error(`File does not exist: ${filePath}`);
            }
            const stats = fs_1.default.statSync(filePath);
            console.log(chalk_1.default.green('\n--- File Information ---'));
            console.log(`${chalk_1.default.bold('Name:')} ${path_1.default.basename(filePath)}`);
            console.log(`${chalk_1.default.bold('Path:')} ${filePath}`);
            console.log(`${chalk_1.default.bold('Size:')} ${(stats.size / 1024).toFixed(2)} KB`);
            console.log(`${chalk_1.default.bold('Created:')} ${stats.birthtime.toLocaleString()}`);
            console.log(`${chalk_1.default.bold('Modified:')} ${stats.mtime.toLocaleString()}`);
            console.log(`${chalk_1.default.bold('Is Directory:')} ${stats.isDirectory() ? 'Yes' : 'No'}`);
            console.log(chalk_1.default.green('------------------------\n'));
        }
        catch (e) {
            console.error(chalk_1.default.red(`FileInfo Error: ${e.message}`));
        }
    }
}
exports.FileInfoCommand = FileInfoCommand;
