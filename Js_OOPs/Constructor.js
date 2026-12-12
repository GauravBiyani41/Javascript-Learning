//Types of the constructor
//1 Constructor without parameters
class Employee
{
    constructor()
    {
        console.log("Constructor executed");
    }
}

const obj = new Employee();
const obj2 = new Employee();

//Whenever a new object is created, the constructor is automatically executed.

//We don't need to explicitly call it.

//2 constructor with parameters

class Employee1
{

    constructor(name ,salary)
    {
        this.name = name;
        this.salary=salary;
    }

    display()
    {
        console.log("Name of the employee ",this.name);
        console.log("Salary of the employee is ",this.salary);
    }
}

const emp1 = new Employee1("Gaurav",100000);
const emp2 = new Employee1("Rahul",70000);

emp1.display();
emp2.display();

//Example 3: Constructor with default parameters

class Browser
{

    constructor(browserName="Chrome",headless=true)
    {
        this.browserName=browserName;
        this.headless=headless;
    }

    displayBrowserConfigurarion()
    {
        console.log(this.browserName);
        console.log(this.headless);
    }
}

const obj3 = new Browser();
const obj4= new Browser("Edge",false);

obj3.displayBrowserConfigurarion();
obj4.displayBrowserConfigurarion();

//7. Important Constructor Rules
// Rule 1: Can a class have multiple constructors?
// No. JavaScript allows only one constructor definition per class.

//Rule 2: Is a constructor mandatory?
//No.

//Rule 3: Can we create a class object without new?
//No ,JavaScript classes must be invoked with new to create instances directly.



