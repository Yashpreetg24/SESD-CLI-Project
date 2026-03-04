"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.GithubCommand = void 0;
const Command_1 = require("../core/Command");
const ApiService_1 = require("../services/ApiService");
const chalk_1 = __importDefault(require("chalk"));
const validation_1 = require("../utils/validation");
class GithubCommand extends Command_1.Command {
    constructor() {
        super(...arguments);
        this.name = 'github';
        this.description = 'Fetch GitHub user profile details';
    }
    register(program) {
        program
            .command(this.name)
            .description(this.description)
            .argument('<username>', 'GitHub username to search for')
            .action((username) => __awaiter(this, void 0, void 0, function* () {
            yield this.execute(username);
        }));
    }
    execute(username) {
        return __awaiter(this, void 0, void 0, function* () {
            try {
                (0, validation_1.validateNotEmpty)(username, 'Username');
                console.log(chalk_1.default.blue(`Fetching data for GitHub user: ${username}...`));
                const data = yield ApiService_1.ApiService.get(`https://api.github.com/users/${username}`);
                console.log(chalk_1.default.green('\n--- GitHub User Info ---'));
                console.log(`${chalk_1.default.bold('Name:')} ${data.name || 'N/A'}`);
                console.log(`${chalk_1.default.bold('Bio:')} ${data.bio || 'N/A'}`);
                console.log(`${chalk_1.default.bold('Public Repos:')} ${data.public_repos}`);
                console.log(`${chalk_1.default.bold('Followers:')} ${data.followers}`);
                console.log(`${chalk_1.default.bold('URL:')} ${data.html_url}`);
                console.log(chalk_1.default.green('------------------------\n'));
            }
            catch (e) {
                console.error(chalk_1.default.red(`Failed to fetch GitHub user: ${e.message}`));
            }
        });
    }
}
exports.GithubCommand = GithubCommand;
