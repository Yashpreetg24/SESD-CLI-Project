import chalk from 'chalk';

export class TimeCommand {
    execute() {
        try {
            const now = new Date();
            console.log(chalk.green(`\nCurrent Time: ${chalk.bold(now.toLocaleString())}\n`));
        } catch (e: any) {
            console.error(chalk.red(`Failed to get time: ${e.message}`));
        }
    }
}
