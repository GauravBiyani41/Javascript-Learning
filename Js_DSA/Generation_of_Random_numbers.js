console.log(Math.random());

let number = Math.random()*10+1;
console.log(number);
//Math.floor() return down to its nearest integer
let wholeNumber = Math.floor(Math.random()*100);//
console.log(wholeNumber);

//Generate random number between two number 
let max=50;
let min=10;
let number1 = Math.floor(Math.random()*(max-min)) + min;
console.log(number1);