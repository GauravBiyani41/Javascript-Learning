let array = [10,20];
array.push("Gaurav");
array.push("Saurav","Krishna");
console.log("updated array is",array);
let updated = array.push(true);
console.log("updated is having value as ",updated);
console.log("data type of the updated is ",typeof updated);
console.log("data type of the push is ",typeof(array.push(false)));

let pop = array.pop();
console.log("pop value is ",pop);
console.log("array updated one is ",array);
console.log("data type of the pop is ",typeof pop);

let shift = array.shift();
console.log("shift value is ",shift);
console.log("array updated one is ",array);
console.log("data type of the shift is ",typeof shift);

let unshift = array.unshift(5.2 , "str");
console.log("unshift value is ",unshift);
console.log("array updated one is ",array);
console.log("data type of the unshift is ",typeof unshift);