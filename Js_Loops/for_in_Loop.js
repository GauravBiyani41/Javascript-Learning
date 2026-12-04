let studentList = {
    name:"Gaurav",
    age:15,
    Roll_No:11,
    class:2,
    key : "++1"
};

/*for(const id in studentList)
{
    console.log(id,"==>",studentList[id]);
}*/
for (const key in studentList)
{
    console.log(studentList.key);
}

let browsers = ["chrome","edge","safari","firefox"];

for(const name in browsers)
{
    console.log(browsers[name]);
}

const numbers=[10,20,30,40,50]

for(const key in numbers)
{
    console.log(numbers[key],"datatype of the key is",typeof key,"datatype of the content is", typeof (numbers[key]));
}

let person = 
{
    name: "Gaurav",
    age : 10,
    isStudent: true,
    class : 5
}

for(const index in person)
{
    console.log(index,"datatype of the index is ",typeof index,"data type of the content is ",typeof(person[index]));
}

let str = "Hello"

for(const value in str)
{
    console.log(value);
}

let create ={a:10,2:"x",b:"c",1:10}
for(const i in create)
{
    console.log(i)
}