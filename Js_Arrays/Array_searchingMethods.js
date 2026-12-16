//includes,indexOf , lastIndexOf , find , findIndexOf

let a =[10,20,30,40,50];
console.log(a.includes(30));
console.log(a.includes(20,2));//2 is starting from index position specified one

//indexOf

let b = [1,2,3,4,5,6,7,6,8,9,10];

console.log(b.indexOf(6));
console.log(b.indexOf(7,2));

//lastIndexOf

console.log("Last Index of ",b.lastIndexOf(6));

//find and findIndexOf

let result = a.find(n => n>20);
console.log("result is ",result);
console.log("index is ",a.findIndex(n => n>30));