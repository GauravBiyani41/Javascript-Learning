// //String localeCompare()
// //The localeCompare() method compares two strings and tells us which string should
// //  come first according to language-sensitive sorting rules.

// //syntax
// //string1.localeCompare(string2);
// Return value	Meaning
// Negative number	string1 comes before string2
// Zero	Both strings are equivalent for sorting
// Positive number	string1 comes after string2

const a="Apple";
const b="Banana";
console.log(a.localeCompare(b));
console.log(b.localeCompare(a));

const a1 = "Apple";
const b1 = "Apple";

console.log(a1.localeCompare(b1));

console.log("A".localeCompare("B"));//-1 A will come first than B
console.log("B".localeCompare("A"));//1 B will come after A
console.log("Selenium".localeCompare("Playwright"));//1

console.log('a'.localeCompare("A"));
console.log("a".localeCompare("A"));

console.log("apple"<"Banana");
console.log("apple"<"Apple");

console.log("apple".localeCompare("Apple"));
console.log("apple".localeCompare("Banana"));
console.log("character to numeric value of a is","a".charCodeAt());
console.log("Numeric value of A is ","A".charCodeAt());

//< compares the numeric code of each character (its UTF-16 code value), 
// one position at a time. localeCompare() does not use raw codes. It follows 
// dictionary (alphabetical) rules for a language, comparing the letters first 
// and using upper or lower case only as a tie-breaker.

//So yes, < is a numeric check on character codes, and localeCompare is not.

