const person ={name:"Gaurav",age:30};
const person1=person;
person1.name="John";
console.log("value of the person1 is ",person1);
console.log("value of the person is ",person);
console.log(person1==person);

let a=100;
let b="100";

console.log("value of the a is ",a,"type of the a is",typeof a);
console.log("value of the b is ",b,"type of the b is",typeof b);
console.log("value of the a==b is ",a==b);// it will check only the value of the variable not the datatype
console.log("value of the a===b is ",a===b);// it will check the value and the datatype of the variable


let c;
console.log("performing operation on c ",c+10);

let text="Hello World";
console.log("performing operation on text ",text/100);
console.log("checking the datatype of the operation on text",typeof(text/100));

let d=Number(text);
console.log("performing operation on d ",d);

//checking isNaN and Number.isNaN
let e=" ";
console.log("checking the isNan for e is ",isNaN(e));// it will return false because the value of e is empty string and it will be converted to 0 which is a number

let f="Hello";
console.log("checking the isNan for f is ",isNaN(f));

let textnew="Hello World";
console.log("checking the isNan for textnew is ",Number.isNaN(textnew));

let g=NaN;
console.log("checking the isNan for g is ",Number.isNaN(g));

console.log(isNaN(undefined));

let value=Infinity;
console.log("checking the type of the value is", typeof value);

let value1=-1/0;
console.log("checking the value of the value1 is", value1);
console.log("checking the type of the value1 is", typeof value1);

let value2=0/0;
console.log("checking the value of the value2 is", value2);
console.log("checking the type of the value2 is", typeof value2);

let value3=Number.POSITIVE_INFINITY;
console.log("checking the value of the value3 is", value3);
console.log("checking the type of the value3 is", typeof value3);

let value4 =10/0;
console.log("checking the value of the value4 is", value4);
console.log("checking the type of the value4 is", typeof value4);

let a1;

console.log(typeof a1);
console.log(typeof b1);

//null datatype 

let paymentMode = null;
console.log("checking the value of the paymentMode is",paymentMode);
console.log("checking the type of the paymentMode is", typeof paymentMode);

let paymentMode1;
console.log("checking loose equality result ",paymentMode==paymentMode1);// it will return true because both are null and undefined

console.log("checking null with 0 with loose equality result ",null==0);// it will return false because null is not equal to 0
console.log("checking null with 1 with loose equality result ",null==1);// it will return false because null is not equal to 0
console.log("checking null with null with loose equality result ",null==null);// it will return false because null is not equal to 0

console.log("conversion of null to number is ",Number(null));// it will return 0 because null is converted to 0

console.log("cchecking comparison for the string and number with loose equality result ", "100"==100);// it will return true because the string is converted to number and then compared

console.log(undefined==null);// it is true as it is rule of the loose equality that undefined is equal to null

console.log("using strict equality for nan nan comparison ",NaN===NaN);// it will return false because NaN is not equal to NaN
console.log("using strict equality for undefined undefined comparison ",undefined===undefined);// it will return true because undefined is equal to undefined

console.log("Max safe interger in JS is",Number.MAX_SAFE_INTEGER);
console.log("Min safe interger in JS is",Number.MIN_SAFE_INTEGER);

let num1=Number.MAX_SAFE_INTEGER+1;
let num2=Number.MAX_SAFE_INTEGER+2;

console.log(num1==num2);
console.log(num1===num2);

let bigInt1=100n;
let bigInt2=200n;

console.log("checking the type of the bigInt1 is", typeof bigInt1);
console.log("checking the type of the bigInt2 is", typeof bigInt2);

console.log(bigInt1==bigInt2);
console.log(bigInt1===bigInt2);

let bigInt3=100n;
console.log(bigInt1==bigInt3);
console.log(bigInt1===bigInt3);

//let value5 = Number(10.5n);
//console.log("checking the value of the value5 is", value5);

let value6=3n;
let value7=2n;
console.log("division of bigInt6 and bigInt7 is",value6/value7);

let bigValue=BigInt(Number.MAX_SAFE_INTEGER)+100n;
console.log("checking the value of the bigValue is", bigValue);
console.log("checking the type of the bigValue is", typeof bigValue);

console.log(BigInt(9007199254740993));

console.log(BigInt("9007199254740993"));

//Symbol Datatype 

let sym1=Symbol("id");
let sym2=Symbol("id");

console.log("value of the sym1 is",sym1);
console.log("value of the sym2 is",sym2);
console.log("checking the type of the sym1 is", typeof sym1);
console.log("checking the type of the sym2 is", typeof sym2);

console.log("checking the equality of the sym1 and sym2 is",sym1==sym2);
console.log("checking the strict equality of the sym1 and sym2 is",sym1===sym2);

let sym3=Symbol.for("id");
let sym4=Symbol.for("id");

console.log("value of the sym3 is",sym3);
console.log("value of the sym4 is",sym4);
console.log("checking the type of the sym3 is", typeof sym3);
console.log("checking the type of the sym4 is", typeof sym4);

console.log("checking the equality of the sym3 and sym4 is",sym3==sym4);
console.log("checking the strict equality of the sym3 and sym4 is",sym3===sym4);

console.log("checking the equality of the sym1 and sym3 is",sym1==sym3);
console.log("checking the strict equality of the sym1 and sym3 is",sym1===sym3);

console.log("converting the symbol to string using toString method",sym1.toString());   
console.log("converting the symbol to string using String method",String(sym1));
let str =String(sym1);
console.log("type of the symbol after converting to string using toString method",typeof str);  