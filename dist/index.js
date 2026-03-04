#!/usr/bin/env node
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const commander_1 = require("commander");
const greet_1 = require("./commands/greet");
const weather_1 = require("./commands/weather");
const github_1 = require("./commands/github");
const quote_1 = require("./commands/quote");
const time_1 = require("./commands/time");
const joke_1 = require("./commands/joke");
const calculator_1 = require("./commands/calculator");
const random_1 = require("./commands/random");
const systeminfo_1 = require("./commands/systeminfo");
const fileinfo_1 = require("./commands/fileinfo");
const program = new commander_1.Command();
program
    .name('mycli')
    .description('A simple CLI tool with various utilities')
    .version('1.0.0');
program
    .command('greet <name>')
    .description('greet a user')
    .option('-l, --loud', 'Output the greeting in uppercase')
    .action((name, options) => {
    new greet_1.GreetCommand().execute(name, options);
});
program
    .command('weather <city>')
    .description('show weather')
    .action((city) => {
    new weather_1.WeatherCommand().execute(city);
});
program
    .command('github <username>')
    .description('Fetch GitHub user profile')
    .action((username) => {
    new github_1.GithubCommand().execute(username);
});
program
    .command('quote')
    .description('random quote')
    .action(() => {
    new quote_1.QuoteCommand().execute();
});
program
    .command('fileinfo <filename>')
    .description('Read file stats')
    .action((filename) => {
    new fileinfo_1.FileInfoCommand().execute(filename);
});
program
    .command('time')
    .description('Display current local time')
    .action(() => {
    new time_1.TimeCommand().execute();
});
program
    .command('joke')
    .description('Fetch a random joke')
    .action(() => {
    new joke_1.JokeCommand().execute();
});
program
    .command('calculator <num1> <operation> <num2>')
    .description('Evaluate simple math (e.g. 5 + 3)')
    .action((num1, operation, num2) => {
    new calculator_1.CalculatorCommand().execute(num1, operation, num2);
});
program
    .command('random')
    .description('Generate random number')
    .action(() => {
    new random_1.RandomCommand().execute();
});
program
    .command('systeminfo')
    .description('Output OS and memory info')
    .action(() => {
    new systeminfo_1.SystemInfoCommand().execute();
});
program.parse();
