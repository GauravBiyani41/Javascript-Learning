const a = [10,20,30];
const b = [40,50,60];
let result = a.concat(b);
console.log(result);
console.log("array a is",a);
console.log('array b is ',b);

const c =[70,80];
const d = [90,100];
console.log(a.concat(b,c,d));

const push = a.push(b);
console.log(a);
console.log(push)//it provide the length of an array

//join
const browser = ["chrome","edge","safari","opera","firefox"];
const result1 = browser.join("-");
console.log(result1);
console.log(typeof result1);

const values = [10,null,20,30,NaN,50,60,undefined];
const result2 =values.join("-");//default separator is comma and it ignores null and undefined as empty string 
console.log(result2);

//toString();

const numbers = [10,20,30,40];
console.log(numbers.toString());
console.log(typeof numbers);
console.log(typeof(numbers.toString()));

console.log([].join("-"));
console.log([].toString());