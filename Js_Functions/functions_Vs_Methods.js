function addNumbers(a,b)//function declaration
{
    console.log("Additions of the numbers given are ",a+b);
}

addNumbers(10,20);//function calling 

const person = {
    details : function() {
        console.log("details of the person is Name , age , role , salary");
    }
}

person.details();//function inside an objects are called as method and been able to access through the object

function display()
{
    console.log("display information of the function here");
}

console.log(display);
console.log(typeof display);
display();
let message = display();
let viewDisplay= display;
console.log("function assigned to the variableis having content as ",message);
console.log("function assigned to the variableis having content as ",viewDisplay());
viewDisplay();