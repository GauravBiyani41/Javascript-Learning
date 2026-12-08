const str = "My name is Gaurav";
const array=str.split(" ");
const revStr =[];

for(let i=array.length-1;i>=0;i--)
{
    //let reverseWord = array[i];
     revStr.push(array[i]);
}

let reverseStr=revStr.join(" ");

console.log(reverseStr);
