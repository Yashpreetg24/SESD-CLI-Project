import os from 'os';
import chalk from 'chalk';

export class SystemInfoCommand {
    execute() {
        try {
            console.log(chalk.green('\n--- System Info ---'));
            console.log(`OS Platform: ${os.platform()}`);
            console.log(`OS Architecture: ${os.arch()}`);
            console.log(`Total Memory: ${(os.totalmem() / 1024 / 1024 / 1024).toFixed(2)} GB`);
            console.log(`Free Memory: ${(os.freemem() / 1024 / 1024 / 1024).toFixed(2)} GB`);
            console.log(`CPUs: ${os.cpus().length}`);
            console.log(chalk.green('-------------------\n'));
        } catch (e: any) {
            console.error(chalk.red(`System Error: ${e.message}`));
        }
    }
}
