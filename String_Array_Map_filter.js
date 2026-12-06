let array = ["Mango","Oragen","Apple"];
let result = array.map((str) => str.toUpperCase());
console.log('result is ',result);

let filter = array.filter((str)=> str==="Oragen");
console.log("result is ",filter);