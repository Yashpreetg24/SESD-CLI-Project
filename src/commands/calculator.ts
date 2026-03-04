import chalk from 'chalk';

export class CalculatorCommand {
    execute(num1Str: string, operation: string, num2Str: string) {
        try {
            const num1 = parseFloat(num1Str);
            const num2 = parseFloat(num2Str);

            if (isNaN(num1) || isNaN(num2)) {
                throw new Error('Both arguments must be valid numbers.');
            }

            let result = 0;
            let symbol = '';

            switch (operation) {
                case '+':
                case 'add':
                    result = num1 + num2; symbol = '+'; break;
                case '-':
                case 'sub':
                    result = num1 - num2; symbol = '-'; break;
                case '*':
                case 'x':
                case 'mul':
                    result = num1 * num2; symbol = '*'; break;
                case '/':
                case 'div':
                    if (num2 === 0) throw new Error('Cannot divide by zero');
                    result = num1 / num2; symbol = '/'; break;
                default:
                    throw new Error('Invalid operation. Use +, -, *, or /');
            }

            console.log(chalk.green(`Result: ${num1} ${symbol} ${num2} = ${chalk.bold(result)}`));
        } catch (e: any) {
            console.error(chalk.red(`Calculator Error: ${e.message}`));
        }
    }
}
