//What is the Date Object in JavaScript?
//JavaScript provides a built-in Date object that allows us to create, retrieve, 
// modify, compare and format dates and times.

const date = new Date();
console.log(date);
console.log(date.toDateString());
//3.2 Using a date string
const date1 = new Date("2026-12-10");
console.log(date1);

//Using individual date parameters
//Parameter sequence is new Date(year, month, day, hours, minutes, seconds, milliseconds);
const date2 = new Date(2026,11,12,20,5,10);
console.log(date2.toString());

const date3 = new Date(2026, 11, 12, 10, 30, 45);
console.log(date3.getFullYear());
console.log(date3.getDate());//Returns the day of the month
console.log(date3.getDay());//Returns the day of the week
console.log(date3.getMonth()+1);
console.log(date3.getHours());
console.log(date3.getMinutes());

//Date Setter Methods
//Setter methods are used to modify an existing Date object.

const date4 = new Date(2026, 11, 18);
date4.setFullYear(2027);
date4.setDate(13);
date4.setMonth(0);
console.log(date4);
console.log(date4.toDateString());

console.log(Date.now());//returns the current timestamp in milliseconds as a number.

//Formatting a date in DD/MM/YYYY format
const date5 = new Date(2026,11,12);
console.log(date5.toDateString());
const day = String(date5.getDate())
console.log(day);
let month = String(date5.getMonth()+1);
//month=Number(month)+1;
console.log(month);
const fullYear = String(date5.getFullYear());
console.log(fullYear);
const date6=`${day}/${month}/${fullYear}`;
console.log(date6);

const date7 = new Date();
console.log(date7.toDateString());
console.log(date7.toString());

//Date arithmetic 
//Adding the date
const date8 = new Date(2026,11,12);
date8.setDate(date8.getDate()+7);
console.log(date8.toDateString());

//subtracting the date
//Subtracting days from a date
const date9 = new Date(2026, 11, 12);

date9.setDate(date9.getDate() - 5);

console.log(date9.toDateString());

//Calculating the difference between two dates
const startDate = new Date("2026-12-12");

const endDate = new Date("2026-12-18");

const difference = endDate - startDate;

console.log(difference);//The difference is returned in milliseconds.
const days = difference/(1000*60*60*24);
console.log(days);

console.log(typeof Date.now());
console.log(typeof new Date());

//Date.now() ==>returns the current timestamp in milliseconds as a number.