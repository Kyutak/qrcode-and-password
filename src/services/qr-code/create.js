
import prompt from "prompt"
import promptSchemaQRCode from "../../prompts-schema/prompt-Scmema-qrcode.js";
import handle from "./handler.js";

async function creatQRCode() {
    prompt.get(promptSchemaQRCode, handle);

    prompt.start();
}

export default creatQRCode;