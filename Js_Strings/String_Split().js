//split(), is the method of the string that is been used to divide the string into the
//multiple section based on the separator provided and return it based on creation of 
// new array 
//syntax of the split() method is 
//string.split(separator, limit);
//separator :==> Specifies where to divide the string
//limit:==> Optional maximum number of elements to return

let str = "I am learning Javascript";
let arr = str.split;//[Function: split]
console.log("arr is ",arr);
let array = str.split();
console.log("array created is ",array);//return [ 'I am learning Javascript' ]

let array2 = str.split("");
console.log("new array created is ",array2);//return 
// //new array created is  [
//   'I', ' ', 'a', 'm', ' ',
//   'l', 'e', 'a', 'r', 'n',
//   'i', 'n', 'g', ' ', 'J',
//   'a', 'v', 'a', 's', 'c',
//   'r', 'i', 'p', 't']
let str1 = "I am learning Javascript";
let array3 = str1.split(" ");
console.log("array3 is ",array3);
console.log("type of the result is ",typeof array3);
console.log("length of an array3 is ",array3.length);

let array4 = str.split(",");
console.log("array4 is ",array4);

//If you call split() with no separator, or with a separator that doesn't appear in 
// the string, the result is an array with one element: the whole original string.

let date = "12-6-2026";
console.log(date.split("-"));

const url = "https://example.com/products/cart";

console.log(url.split("/"));//that the consecutive slashes in the URL produce an empty
//  string element.
//The two slashes after https: sit right next to each other, so there is nothing 
// between them. split still creates a piece for that gap, and the piece is an empty 
// string ''. It does appear in the array as its own element.
const browsers = "chrome,,edge,,,safari";
console.log(browsers.split(','));



//Yes, spaces that sit next to each other produce empty strings in the array. The 
// count is one less than the number of spaces in the row: 3 spaces give 2 empty 
// strings, and 2 spaces give 1 empty string.

//Your string actually has 3 spaces between the words (the code prints 3 when I 
// count them), so you get two empty strings.
const text = "JavaScript   Automation";
//console.log(text.split(" "));
console.log(text.split(/\s+/));
//based on the limit 

const text1 = "I am learning Javascript";
let result = text1.split(" ",1);
console.log("result is ",result);

//empty space 
console.log("".split(" "));
console.log("".split(""));

