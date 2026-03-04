# MyCLI Tool

A fully functional Command Line Interface (CLI) tool built using Node.js and TypeScript.

## Setup

```bash
npm install
npm run build
npm link
```

## Commands

```
greet <name>       greet a user
weather <city>     show weather
quote              random quote
github <username>  Fetch GitHub user profile
time               Display current local time
joke               Fetch a random joke
calculator <num1> <operation> <num2> Evaluate simple math
random             Generate random number
systeminfo         Output OS and memory info
fileinfo <filename> Read file stats
```

## Examples

```bash
mycli greet Yashpreet
mycli weather Pune
mycli quote
mycli github torvalds
mycli calculator 5 + 3
mycli --help
mycli --version
```
