const str = "ABCD1234%$#@efGH";

const alphabets= str.replace(/[^A-Za-z]/g,"");
const number = str.replace(/[^0-9]/g,"");
console.log(number);
console.log(alphabets);