//Object.keys()
//Returns an array containing the property names of an object.
//Object.keys(objectName);

const employee = {
    name: "Gaurav",
    experience: 5,
    department: "QA"
};

const keys = Object.keys(employee);
console.log("Keys are ",keys);
console.log("Keys length is ",keys.length);
console.log(Array.isArray(keys));

// //Object.values()
// Returns an array containing property values.

const employee1 = {
    name: "Gaurav",
    experience: 5,
    department: "QA"
};

let values = Object.values(employee1);
console.log("values containing the employee1 ",values);

//simple application of the object.values
const marks = {
    mathematics: 80,
    science: 90,
    english: 70
};
//calulcate the total marks of the subjects

let result = Object.values(marks).reduce((acc,currentvalue)=>acc+currentvalue,0);
console.log("total marks of all subjects is ",result);

//calculate the failed test cases
const testResults = {
    loginTest: "PASS",
    searchTest: "PASS",
    paymentTest: "FAIL",
    checkoutTest: "FAIL"
};

let result1 = Object.values(testResults)
            .filter(statuss => statuss==="FAIL")
            .length;
console.log(result1);

//Object.entries()
//return array containing the key and values
//Each individual key-value pair is itself an array containing two elements.

const employee2 = {
    name: "Gaurav",
    experience: 5,
    department: "QA"
};
const entries =Object.entries(employee2);
console.log(entries);

console.log(entries[0]);
console.log(entries[0][1]);

//Object.fromEntries()
//This performs the reverse operation of Object.entries().
//It converts key-value pairs into an object.

let object = Object.fromEntries(entries);
console.log(object);

// Using for...in
// The for...in loop iterates over enumerable string property names, including
// inherited enumerable properties.

const employee4 = {
    name: "Gaurav",
    experience: 5,
    department: "QA"
};

for(const keys in employee4)
{
    console.log(keys);
}

for(const key in employee4)
{
    console.log(key , "its values is ",employee4[key]);
}

Object.keys(employee4).forEach( (key)=>
{
    console.log("for each method result ",key,employee4[key]);
}
);

for (const [key, value] of Object.entries(employee4)) {
    console.log(key, value);
}