//String length 
//The length property returns the length of a string, measured in UTF-16 code units. 
// For ordinary English text, this generally corresponds to the number of characters.

let str = "Javascript";
console.log("length of the str is ",str.length);

console.log("Java".length);
console.log("".length);
console.log(" ".length);
console.log("[]".length);

//charAt():
//The charAt() method returns the character at a specified index for ordinary text.

console.log("character at 7 position is ",str.charAt(6));
console.log("character at any out of the scopr position is ",str.charAt(-1))//returns empty string
console.log("character at out of the scope position is ",str.charAt(100))

console.log("character basedon character provided position is ",str.charAt('r'));//
//it tries to convert the character into the number and returns the NaN and it result 
//into the 0 and returns the J 

console.log(str[20]);//returns undefined
console.log("based on charAt ",str.charAt(20));//returns empty character

console.log(str[5]);//returns c
console.log("based on charAt ",str.charAt(5));//returns c

//at() ==> it used to return the character based on the index and also supports the negative indexing 
//The at() method also retrieves a value at a specified index, but it supports negative indexes.

console.log("character at 9 index",str.at(9));
console.log("returns the character at -1 index",str.at(-1));

const text = "JavaScript";

console.log(text[text.length - 1]);
console.log(text.charAt(text.length - 1));
console.log(text.at(text.length-1));

console.log(text.at(-1));

//character code at :===>
//The charCodeAt() method returns the numeric UTF-16 code unit at a specified index.

console.log("A".charCodeAt(0));
console.log('Z'.charCodeAt(0));

console.log("a".charCodeAt(0));

let str1="AaBbCc";
console.log(str1.charCodeAt(0,1,2,3,4,5,6));//neglecting other indexes
console.log(str1.toLowerCase());
console.log(str1.toUpperCase());
for(let i=0;i<str1.length;i++)
{
    console.log("String containing the character at index",i,"character is ",str1.charAt(i),"its numeric value is ",str1.charCodeAt(i));
}



