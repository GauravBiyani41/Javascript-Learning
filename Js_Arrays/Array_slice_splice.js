//slice 
/*const a = [10,20,30,40,50];
let numbers = a.slice();
let exctracted = a.slice(1,3);
console.log("original array is ",a);
console.log("array that is been provided when no paramemters are there in slice",numbers);
console.log("extracted array is ",exctracted);

//let backward = a.slice(-3,-1);
console.log("backward extracted array is ",a.slice(-3,-1) );

let backwardnew = a.slice(-1);
console.log(a.slice(-1));

let c=a.slice(-4,-1);
console.log(c);
console.log(a.slice(-4,-1));

console.log(a.slice(4,1));
*/

//splice:===>

let d = [10,20,30,40,50];
//let e = d.splice(2,3);
//console.log(e);
console.log(d);
let f = d.splice(1,2,"Gaurav","Saurav",true);
console.log("updated one ",f);
console.log(d);
let g=d.splice(2,2);
console.log("values of g",g,"data type of g is ", typeof g);

console.log(d);
const h = d.splice(0)
console.log("updated h is ",h);
console.log("updated d is ",d);

const i = h.splice(1,0,"new",30,40,true);
console.log("value of i is ",i);

console.log("h is ",h);

let j = h.splice(-2,3);
console.log("value of j for negative elements removal is ",j);
console.log("value of h is ",h);