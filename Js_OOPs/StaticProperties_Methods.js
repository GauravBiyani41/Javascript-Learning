//Static Keyword
//What is the static keyword?
//The static keyword is used to declare properties and methods that belong to the 
// class itself rather than individual objects of the class.

//We can access static members directly using the class name without creating an
//object.
//Static members belong to the class and are not available directly through ordinary
// class instances.


class Employee{
    static companyName="ABC Technologies";

    constructor(name)
    {
        this.name = name;
    }

    static displaycompanyname()
    {
        console.log("My company name is ABC Technologies");
    }

    displayName()
    {
        console.log("My name is ",this.name);
    }
}

const obj = new Employee("Gaurav");
Employee.displaycompanyname();
console.log(Employee.companyName);
obj.displayName();
