import chalk from 'chalk';

export class RandomCommand {
    execute(minStr: string = "1", maxStr: string = "100") {
        try {
            const min = parseInt(minStr, 10);
            const max = parseInt(maxStr, 10);

            if (isNaN(min) || isNaN(max)) throw new Error('Arguments must be valid integers.');
            if (min > max) throw new Error('Minimum cannot be greater than maximum.');

            const result = Math.floor(Math.random() * (max - min + 1)) + min;
            console.log(chalk.green(`Random number (${min}-${max}): ${chalk.bold(result)}`));
        } catch (e: any) {
            console.error(chalk.red(`Random Error: ${e.message}`));
        }
    }
}
