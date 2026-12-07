let input="niteen";
input=input.toLowerCase();
console.log("lower case of the input string is ",input);
let reverse="";

let array=input.split("");

for(let i=array.length-1;i>=0;i--)
{
    reverse+=array[i];
}
console.log("reversed string is",reverse);
if(reverse===input)
{
    console.log("string is palindrome");
}
else
{
    console.log("string is not palindrome");
}