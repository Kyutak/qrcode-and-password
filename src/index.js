import prompt from "prompt";
import mainSchemaPrompts from "./prompts-schema/prompt-schema-main.js";
import creatQRCode from "./services/qr-code/create.js";
import creatPassword from "./services/password/create.js";

async function main() {
    prompt.get(mainSchemaPrompts, async (err, choose) => {

        if (err) console.log(err);

        if(choose.select == 1) await creatQRCode();
        if(choose.select == 2) await creatPassword();
    })

    prompt.start();
}

main();