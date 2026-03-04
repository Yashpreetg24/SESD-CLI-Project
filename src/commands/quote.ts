import chalk from 'chalk';
import { ApiService } from '../services/ApiService';

export class QuoteCommand {
    async execute() {
        try {
            const response = await ApiService.get<any>('https://dummyjson.com/quotes/random');
            console.log(chalk.green('\n--- Random Quote ---'));
            console.log(chalk.italic(`"${response.quote}"`));
            console.log(chalk.bold(`— ${response.author}`));
            console.log(chalk.green('--------------------\n'));
        } catch (e: any) {
            console.error(chalk.red(`Failed to fetch quote: ${e.message}`));
        }
    }
}
