import chalk from 'chalk';

export class GreetCommand {
    execute(name: string, options?: any) {
        try {
            if (!name || name.trim() === '') throw new Error('Name cannot be empty.');

            let msg = `Hello ${name} 👋`;
            if (options && options.loud) {
                msg = msg.toUpperCase();
            }
            console.log(chalk.green(msg));
        } catch (e: any) {
            console.error(chalk.red(e.message));
        }
    }
}
