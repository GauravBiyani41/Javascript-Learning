//Using the Number Method :==>
//Number is method which converts the supplied value into the Number data type

const a ="100";
const b="10";
let result =Number(a)+ Number(b);
console.log("result is",result);
console.log("without conversion is ",a+b);

console.log("NaN to number is ",Number(NaN));
console.log("undefined to number is ",Number(undefined));

console.log("null to number is ",Number(null));

console.log("decimal string to number is ",Number("100.234"));

console.log("true to number is ",Number(true));
console.log("false to number is ",Number(false));
console.log("bigInt to number is ",Number(12345n));


console.log("Incorrect string ",Number("1234Px"));//NaN
console.log("string with spaces "+Number(" 200 "));

console.log("with empty string to number",Number(""));
console.log("withe the blank string ",Number(" "));


//With ParseInt Method 
//The parseInt() function parses a string and returns an integer
//it can read a valid integer prefix from the beginning of a string and stop when
//it encounters an invalid character.

//syntax of the ParseInt is 
//parseInt(string,radix);
//parseInt(string, radix);

console.log("String to integer ",parseInt("100",10));
console.log("boolean string to integer ",parseInt("true",10));//NaN
console.log("boolean to integer ",parseInt(true,10));//NaN
console.log("String to integer ",parseInt("0n",10));
console.log("String to integer ",parseInt("100dsffkdsks",10));//reads the prefix till it encounters the invalid characters
console.log("Reading the suffix or not",parseInt("dsfksfks2132vfs",10));

console.log("Decimal to the Number conversion",parseInt("100.4332",10));
console.log("Decimal to number conversion",parseInt("100.999999",10));

//Radix is basically number system like binary , octal , hexadecimal , decimal 
//decimal 10 from 0 to 9
//octal 8 from 0 to 7
//binary 2 from 0 to 1
//hexadecimal 16 from 0 to 9 and then from a to f 

console.log(parseInt("100",10))//from 100 it reads 1 * 10^2 + 0* 10^1 +0*10^0 =100
console.log(parseInt("101",2))//from 101 it reads 1*2^2 + 0*2^1+1*2^0=5
console.log(parseInt("101",8))//from 101 it reads 1*8^2 + 0*8^1+1*8^0=65
console.log(parseInt("ff",16));//255 as f=15

//parseFloat()==>
//The parseFloat() function parses a string and returns a floating-point number, 
// preserving its decimal portion when present.

console.log(parseFloat("10.75"));
console.log(parseFloat("100.99"));
console.log(parseFloat("-50.25"));

console.log(parseFloat("100.75px"));//100.75
console.log(parseFloat("50.25kg"));//50.25
console.log(parseFloat("12.50USD"));//12.50
console.log(parseFloat("USD12.50"));//NaN

//comparing Number ,ParseInt ParseFloat

console.log("Result of the Number function",Number("100Px"));
console.log("Result of the parseInt function",parseInt("100.11Px"));
console.log("Result of the parseFloat function",parseFloat("100.67Px"));

//comparing parseInt and ParseFloat

const price = "199.99USD";

console.log(parseInt(price, 10));
console.log(parseFloat(price));
console.log(Number(price));

//Unary Plus Operator (+)
//it is also converting string to the number 

const text ="100";
const result1=+text;
console.log("result is ",result1);
console.log("data type of the result1",typeof result1);
console.log("data type fo the text is ",typeof text);

console.log(+true);
console.log(+null);
console.log(+"10.32");
console.log(+" 100  ");

console.log(+"100px");
console.log(+"");

console.log(Number("10e2"));//10 *10^2 =10*100=1000
console.log(parseInt("10e2",10));//10
console.log(parseFloat("10e2",10));//10 *10^2 =10*100=1000


console.log(isNaN("Hello"));
console.log(Number.isNaN("Hello"));
console.log(Number("Hello"))
console.log(Number.isNaN(Number("Hello")));