//trim(),trimStart(),trimEnd();
//These methods are useful for removing unwanted whitespace from strings, 
// particularly when validating text retrieved from web applications.
//trim() Method
//Removes whitespace from both the beginning and the end of a string.
//Does trim() remove spaces between words?
//No.
//trimStart(),trimEnd()from both the beginning and the end of a string respectively

let str = "  Javascript Learning  ";
console.log(str.trim());
console.log("String str is ",JSON.stringify(str));

console.log("String str with trimStart()",JSON.stringify(str.trimStart()));
console.log("String str with trimEnd()",JSON.stringify(str.trimEnd()));
console.log("String str is ",JSON.stringify(str));