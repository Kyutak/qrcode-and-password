import chalk from "chalk";
import qr from "qrcode-terminal";

async function handle(err, result) {
    if ( err ){
        console.log("erro na aplicação");
        return;
    }


    const isSmall = result.type == 2;
    qr.generate(result.link, {small: isSmall}, (qrcode)=>{
        console.log(chalk.green("QR code gerado!\n"))
        console.log(qrcode);
    });
}

export default handle;