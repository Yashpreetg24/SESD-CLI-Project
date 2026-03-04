import fs from 'fs';
import path from 'path';
import chalk from 'chalk';

export class FileInfoCommand {
    execute(filename: string) {
        try {
            if (!filename || filename.trim() === '') throw new Error('Filename cannot be empty.');

            const filePath = path.resolve(process.cwd(), filename);
            if (!fs.existsSync(filePath)) throw new Error(`File does not exist: ${filePath}`);

            const stats = fs.statSync(filePath);
            console.log(chalk.green('\n--- File Information ---'));
            console.log(`Name: ${path.basename(filePath)}`);
            console.log(`Path: ${filePath}`);
            console.log(`Size: ${(stats.size / 1024).toFixed(2)} KB`);
            console.log(`Created: ${stats.birthtime.toLocaleString()}`);
            console.log(chalk.green('------------------------\n'));
        } catch (e: any) {
            console.error(chalk.red(`Fileinfo Error: ${e.message}`));
        }
    }
}
