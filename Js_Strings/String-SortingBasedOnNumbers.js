const values = ["Item10", "Item2", "Item1"];

let result =[...values].sort((a,b)=>
a.localeCompare(b,"en",
    {
        numeric:true
    }
));

console.log(result);