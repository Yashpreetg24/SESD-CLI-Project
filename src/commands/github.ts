import chalk from 'chalk';
import { ApiService } from '../services/ApiService';

export class GithubCommand {
    async execute(username: string) {
        try {
            if (!username || username.trim() === '') throw new Error('Username cannot be empty.');

            const data = await ApiService.get<any>(`https://api.github.com/users/${username}`);

            console.log(chalk.green('\n--- GitHub User Info ---'));
            console.log(`Username: ${data.login || data.name || username}`);
            console.log(`Followers: ${data.followers}`);
            console.log(`Public Repos: ${data.public_repos}`);
            console.log(chalk.green('------------------------\n'));
        } catch (e: any) {
            console.error(chalk.red(`Failed to fetch GitHub user: ${e.message}`));
        }
    }
}
