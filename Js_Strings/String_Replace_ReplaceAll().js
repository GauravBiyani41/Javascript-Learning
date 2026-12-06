//replace(),replaceAll()
//The replace() method replaces a matching portion of a string with another value 
// and returns the resulting string.
//string.replace(searchValue, replacementValue);
let str = "I am learning Java";
let result = str.replace("Java","Javascript");
console.log("Original string is ",str);
console.log("Updated string is ",result);


//Multiple occurences 
//When a string is supplied as the search value, replace() replaces only the 
// first matching occurrence.
const text = "java Java Java";

console.log(text.replace("Java", "Python"));

//ReplaceAll
//The replaceAll() method replaces every matching occurrence.

const str1 ="java java JAVA";
console.log(str1.replace("java","Javascript"));
console.log(str1.replaceAll("java","Javascript"));

//Removing the characters
//We can use an empty string as the replacement value to remove matching characters.
const text1 = "JavaScript Automation Testing";
console.log(text1.replace(" ",""));
console.log(text1.replaceAll(" ",""));

//replace and replaceAll() both methods are replacing based on case sensitivity

const text2 ="Java java JAVA";
console.log(text2.replaceAll(/Java/g,"Javascript"));
console.log(text2.replaceAll(/Java/gi,"Python"));

//Flag	Meaning
//g	Global — replace all matches
//i	Case-insensitive matching