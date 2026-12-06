/*let add = (a,b,c,d,e) =>
{
    let sum=0;
    sum=a+b+c+d+e;

    return sum;
}

const numbers =[10,20,30,40,50];

console.log("addition of the numbers is without spread operator",add(numbers));
console.log('addition of the numbers with spread operator is ',add(...numbers));

//using for....of loop to add the numbers 

let addnew = (...values) =>//rest is used 
{
    let sum=0;
    for(value of values)
    {
        sum+=value
    }

    return sum;

}
const a=[10,20,30,40]
console.log("Addition of the required numbers without spread operator ",addnew(a));
console.log("Addition of the required numbers is ",addnew(...a));*/ //spread is been used 

//merging of two arrays 

let c = [10,20];
let d =[30,40];
let result =[c,d];
console.log("merging of the c and d array is ",result);
console.log("length of the result is",result.length);
let newresult = [...c,...d];
console.log("merging of the two arrays using the spread operator is ",newresult);
console.log("length of the newresult array is ",newresult.length);

//copying one array into another one 
let e = newresult;
e[0]=1000;
console.log("e array is ",e);
console.log("newresult arrays is",newresult);

//for creating an independent array spread operator is again useful 

let f = [...newresult];
f[0]=10000;

console.log("f array is ",f);
console.log("newresult arrays is",newresult);

//also usefult in push and unshift operation as well 

let x =[10,20];
let y =[30,40];
//let pushed = x.push(y);
//console.log("pushed arrays is ",pushed ,"array element is ",x);
//console.log("length of the pushed array is ",pushed.length);
x.push(...y);
console.log(x);

x.unshift(...y);
console.log(x);

//Math operation when passing parameters 

let numbers = [10,20,30,40,50];
console.log("Max number is ",Math.max(numbers));
console.log("Min number is ",Math.min(10,20,30,40,50,60));
console.log("Max numbers using the spread operator ",Math.max(...numbers));
//spread operator on string 
let str = "Test"
console.log(str.length);
console.log([...str]);
console.log("length using spread operator is ",[...str].length);
console.log([str].length)