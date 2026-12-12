import readline from "node:readline"

const r1 = readline.createInterface({
    input:process.stdin,
    output:process.stdout
})

r1.question("What is your name ",(name)=>
{
    console.log("welcome",name);
    r1.close();
})