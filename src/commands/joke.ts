import chalk from 'chalk';
import { ApiService } from '../services/ApiService';

export class JokeCommand {
    async execute() {
        try {
            const response = await ApiService.get<any>('https://official-joke-api.appspot.com/random_joke');
            console.log(chalk.green('\n--- Random Joke ---'));
            console.log(chalk.bold(`${response.setup}`));
            console.log(chalk.italic(`${response.punchline}`));
            console.log(chalk.green('-------------------\n'));
        } catch (e: any) {
            console.error(chalk.red(`Failed to fetch joke: ${e.message}`));
        }
    }
}
