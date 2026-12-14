//unary Operator :==>
let a=20;
console.log("value of the a in negative",-a);
console.log(++a);
console.log(a++);
console.log(!a);
console.log(a);

//Binary Operators
let b=10;
console.log(a+b);
console.log(a>b);

//ternary operators
a>b ? console.log(a) :console.log( b);
a>b ? console.log(b) : console.log(a)

let c =0.1
let d =0.2
console.log(c+d);
let result = c+d ;
console.log(result.toFixed(1));
console.log(Number(result.toFixed(1))===0.3);
//"In JavaScript, 0.1 + 0.2 === 0.3 returns false because JavaScript stores numbers in binary 
//floating point (IEEE 754). Some decimal numbers like 0.1 and 0.2 can't be stored 
//exactly in binary, so they are stored as very close approximations. When we add them,
// the result is 0.30000000000000004, not exactly 0.3. So the comparison fails. This is
// not a JavaScript bug. Most languages like Java, Python and C# behave the same way."