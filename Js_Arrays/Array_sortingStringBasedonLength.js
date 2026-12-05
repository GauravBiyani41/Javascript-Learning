let string = "My name is Gauri Biyani";

let words=string.split(" ");
console.log("String to array",words);

let sorted =words.sort((a,b)=>a.length-b.length);
console.log("sorted string is now",sorted);

let backToString =sorted.join(" ");
console.log("sorted string is now ",backToString);

//also through chainging we can able to achieve it 
const sentence = "My name is Gauri Biyani";

const result = sentence
    .split(" ")
    .sort((a, b) => a.length - b.length)
    .join(" ");

console.log(result);