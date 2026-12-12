//Date.now() returns the current timestamp in milliseconds, 
// we can use its remainder to generate a number within a 
// specific range.

let number = Date.now()%100
console.log(number);

//Generation of random number between two number 
let max=50;
let min=10;
let number1 = (Date.now()%(max-min))+min;
console.log(number1);

console.log(Date.now()%9000);//four digit 
console.log(Date.now()%900000);