/*let a=10;
let b=++a;
console.log(b);
console.log(a);

let c =20;
let d =c++;
console.log(c);
console.log(d);

let e=30;
let f=--e;

console.log("Value of f ",f);
console.log("value of e ",e);

let g=40;
let h=g--;
console.log("value of g",g);
console.log("value of h",h);
*/
let value=20;
console.log("Value of the value is",value++);
console.log("Value of the value is",value);
console.log("Value of the value is",++value);
console.log("Value of the value is",value--);
console.log("Value of the value is",--value);
console.log("Value of the value is",value);

//with multiple tricky examples 
//postfix and prefix together

let a=5;
console.log(a++ + ++a);
let b=5;
let result = b++ + ++b;
console.log("result of the b is",result);

let c =10;
let answer = c++ + ++c + c++ + ++c;
console.log("answer of the c is ",c);
console.log("answer of the c is ",answer);

//postfix increment , prefix increment , prefix decrement , postfix decrement

let d =30;
let newResult = d++ + ++d - d-- + --d;
console.log("new result of the d is ",newResult);
console.log("new result of the d itself will be ",d);

let e ="100";
let f=e++;
let g = e+1;

console.log("value of f is ",f);
console.log("value of the g is",g);

let h="100";
h+=1;
console.log("value of h is ",h);

let x=true;
x+=1;
console.log("value of x is ",x);
console.log(++x);