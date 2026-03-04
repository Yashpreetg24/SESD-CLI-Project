#!/usr/bin/env node

import { Command } from 'commander';
import { GreetCommand } from './commands/greet';
import { WeatherCommand } from './commands/weather';
import { GithubCommand } from './commands/github';
import { QuoteCommand } from './commands/quote';
import { TimeCommand } from './commands/time';
import { JokeCommand } from './commands/joke';
import { CalculatorCommand } from './commands/calculator';
import { RandomCommand } from './commands/random';
import { SystemInfoCommand } from './commands/systeminfo';
import { FileInfoCommand } from './commands/fileinfo';

const program = new Command();

program
    .name('mycli')
    .description('A simple CLI tool with various utilities')
    .version('1.0.0');

program
    .command('greet <name>')
    .description('greet a user')
    .option('-l, --loud', 'Output the greeting in uppercase')
    .action((name, options) => {
        new GreetCommand().execute(name, options);
    });

program
    .command('weather <city>')
    .description('show weather')
    .action((city) => {
        new WeatherCommand().execute(city);
    });

program
    .command('github <username>')
    .description('Fetch GitHub user profile')
    .action((username) => {
        new GithubCommand().execute(username);
    });

program
    .command('quote')
    .description('random quote')
    .action(() => {
        new QuoteCommand().execute();
    });

program
    .command('fileinfo <filename>')
    .description('Read file stats')
    .action((filename) => {
        new FileInfoCommand().execute(filename);
    });

program
    .command('time')
    .description('Display current local time')
    .action(() => {
        new TimeCommand().execute();
    });

program
    .command('joke')
    .description('Fetch a random joke')
    .action(() => {
        new JokeCommand().execute();
    });

program
    .command('calculator <num1> <operation> <num2>')
    .description('Evaluate simple math (e.g. 5 + 3)')
    .action((num1, operation, num2) => {
        new CalculatorCommand().execute(num1, operation, num2);
    });

program
    .command('random')
    .description('Generate random number')
    .action(() => {
        new RandomCommand().execute();
    });

program
    .command('systeminfo')
    .description('Output OS and memory info')
    .action(() => {
        new SystemInfoCommand().execute();
    });

program.parse();
