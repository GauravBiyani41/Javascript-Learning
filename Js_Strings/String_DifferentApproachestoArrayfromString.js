//using split method 
let str = "My name is Gaurav Biyani";
console.log(str.split(" "));


//using the spread operator or syntax
let text = "javascript";
let result =[...text];
console.log("result is ",result);

//using Array.from() method 

let str1 = "Biyani";
let result1 = Array.from(str1);
console.log(result1);

// //split()	                   join()
// String method	               Array method
// String to Array	               Array to String
// Divides using a separator	   Combines using a separator
// Returns an array	               Returns a string


let browsers ="chrome,edge,safari,opera";
let array = browsers.split(",");
console.log(array);

let str2 = array.join("-");
console.log(str2);