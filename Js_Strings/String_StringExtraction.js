//String extraction contains slice , substring , substr
//All three methods are used to extract a portion of a string and return a new 
// string without modifying the original string.
//string.slice(startIndex, endIndex);

let str = "Javascript"
console.log(str.slice(0,7));
console.log(str.slice(5));
console.log(str.slice(-1));
console.log(str.slice(-7,-1));
console.log(str.slice(0,-1));
console.log(str.slice(3,-1));

let strnew = str.slice(0,7);
console.log('new string is ',strnew);

//substring
//string.substring(startIndex, endIndex);
//substring does not supportnegative indexing 

let newstr = "Learning";
console.log(newstr.substring(0,5));
console.log(newstr.substring(4));
console.log("negative indexing for the substring is ",newstr.substring(-4,-1));
console.log("negative indexing for the slice is ",newstr.slice(-4,-1));
console.log("negative indexing for the substring is ",newstr.substring(-1));
console.log("with inital index is higher for the substring is ",newstr.substring(4,1));
console.log("with inital index is higher for the slice is ",newstr.slice(4,1));

//substr() Method
// The substr() method is slightly different because its second parameter
// represents the number of characters to extract instead of the ending index.
// Syntax
// string.substr(startIndex, length);

let str1="Javascript"
console.log(str1.substr(1,4));
console.log(str1.slice(1,4));
console.log(str1.substring(1,4));
console.log(str1.substr(-7,3));