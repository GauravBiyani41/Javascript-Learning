//OOPs basics
//meaning of the Oops
//Object-Oriented Programming is a programming approach in which we organize our 
// code using objects that contain data and behavior.
// - Data: Properties or variables.
// - Behavior: Methods or functions.

//What is a Class?
//A class is a blueprint or template used to create objects with common 
// properties and methods.
//Class is nothing but a blueprint which has common properties and actions.
// A class act as a template for creating objects.
// It represents common properties and actions(functions) of the object
class Employee
{
    name = "Gaurav";
    display()
    {
        console.log("Name of the employee is", this.name);
    }


}
const employee = new Employee()
employee.display();

//What is an Object?
//An object is an instance of a class when created using that class.
//Object in java is real thing that has properties and actions
// It has Identity, state and behavior.
// Identity represent unique name, State represent  by variable while behavior is 
// represent by method


//What is a constructor?
//A constructor is a special method inside a class that is automatically called when
// a new object is created using the new keyword.
//It is mainly used to initialize object properties.

//Pillar	Meaning in simple wording	Automation example
// Encapsulation	Combining related data and methods and controlling access	
// Keeping login locators and methods inside LoginPage

// Abstraction	Hiding unnecessary implementation details	
// Calling login() without knowing every internal action

// Inheritance	Reusing functionality from a parent class	
// LoginPage extending BasePage

// Polymorphism	Same method interface with different implementations	
// Different pages implementing their own validation method


// An easy way to remember them:

// Encapsulation → Protect and organize

// Abstraction → Hide complexity

// Inheritance → Reuse functionality

// Polymorphism → Different behavior through a common interface