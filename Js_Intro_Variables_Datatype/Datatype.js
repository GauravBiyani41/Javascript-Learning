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