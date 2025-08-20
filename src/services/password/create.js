import chalk from "chalk";
import handler from "./handler.js";

async function creatPassword() {
    console.log(chalk.blue("password"));
    const password = await handler();
    console.log(password);
}

export default creatPassword;