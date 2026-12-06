const fruits = [
    "banana",
    "Apple",
    "cherry",
    "Mango",
    "apple",
    "Banana"
];

console.log("Sorting with localeCompare",[...fruits].sort());//based on numeric value

console.log("sorting based on the locale Compare ",fruits.sort((a,b)=>a.localeCompare(b,"en")));

// string1.localeCompare(string2, locales, options);


// Parameter	Purpose
// string2	String to compare against
// locales	Optional language or regional sorting rules
// options	Optional comparison settings

//A locale identifies a language and optionally a regional preference.

// Different languages may follow different alphabetical sorting rules.
// Locale	Language or region
// "en"	English
// "en-US"	English — United States
// "en-IN"	English — India
// "hi-IN"	Hindi — India
// "de"	German
// "sv"	Swedish
// "fr"	French