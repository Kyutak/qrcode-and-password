async function canCharacters() {
    
    let can = [];
    if(process.env.UPPERCASE_LETTERS === "true") 
        can.push(..."ABCDEFGHIJKLMNOPQRSTUVWXYZ");
    

    if(process.env.LOWERCASE_LETTERS === "true")
        can.push(... "abcdefghijklmnopqrstuvwxyz");
    

    if(process.env.NUMBERS === "true")
        can.push(... "0123456789");


     if(process.env.SPECIAL_CHARACTERS === "true")
        can.push(... "!@#$%&*()-^");

     return can;
    
}

export default canCharacters;