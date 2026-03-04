"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.FileInfoCommand = void 0;
const fs_1 = __importDefault(require("fs"));
const path_1 = __importDefault(require("path"));
const chalk_1 = __importDefault(require("chalk"));
class FileInfoCommand {
    execute(filename) {
        try {
            if (!filename || filename.trim() === '')
                throw new Error('Filename cannot be empty.');
            const filePath = path_1.default.resolve(process.cwd(), filename);
            if (!fs_1.default.existsSync(filePath))
                throw new Error(`File does not exist: ${filePath}`);
            const stats = fs_1.default.statSync(filePath);
            console.log(chalk_1.default.green('\n--- File Information ---'));
            console.log(`Name: ${path_1.default.basename(filePath)}`);
            console.log(`Path: ${filePath}`);
            console.log(`Size: ${(stats.size / 1024).toFixed(2)} KB`);
            console.log(`Created: ${stats.birthtime.toLocaleString()}`);
            console.log(chalk_1.default.green('------------------------\n'));
        }
        catch (e) {
            console.error(chalk_1.default.red(`Fileinfo Error: ${e.message}`));
        }
    }
}
exports.FileInfoCommand = FileInfoCommand;
