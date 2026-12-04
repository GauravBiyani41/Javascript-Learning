let fruits = ["Mango","Orange","Banana","Apple"]

for(let fruit of fruits)
{
    console.log(fruit);
}

for(const value in fruits)
{
    console.log(value,"==>",fruits[value]);
}

let person = {
    name : "Gaurav",
    employeeId:101
}

for(const key of Object.keys(person))//way 1 to iterate on object by for..of loop
{
    console.log(key);
}

for(const value of Object.values(person))//way 2 to iterate on object by for..of loop
{
    console.log(value)
}

for(const entry of Object.entries(person))// way 3 for printing key value pair 
{
    console.log(entry);
}


let subject =[10,,30,40,50,60]
console.log("for of loop")
for(const name  of subject)
{
    console.log(subject);

}
console.log("for in loop")
for(const name in subject)
{
    console.log(subject);
}