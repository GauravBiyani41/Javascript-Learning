//Inheritance
//Meaning

//What is Inheritance?
// Inheritance is an OOP concept that allows one class to inherit properties and
// methods from another class.

// It helps us reuse existing functionality instead of repeatedly implementing the 
// same code.

// Terminology	Meaning
// Parent class	Class from which functionality is inherited
// Child class	Class that inherits functionality
// Base class	Another name for parent class
// Derived class	Another name for child class
// extends	Keyword used to establish inheritance

class Animal
{
    bark()
    {
        console.log("Animals do bark");
    }
}

class Dog extends Animal
{
    eat()
    {
        console.log("Dogs are eating their food");
    }
}

const dog = new Dog();
dog.eat();
dog.bark();

//Inheritance with constructors

class Employee{
    constructor(name)
    {
        this.name=name;
    }

    display()
    {
        console.log("Name of the employee is",this.name);
    }
}

class Tester extends Employee
{
    constructor(name,tool)
    {
        super(name);
        this.tool=tool;
    }

    displayTool()
    {
        console.log("Tool is the ",this.tool);
    }
}

const tester = new Tester("Gaurav","PlayWright");
tester.display();
tester.displayTool();

//extends
//The extends keyword establishes the inheritance relationship between a parent 
//class and a child class.

//Super
//super()
//The super() expression invokes the parent class constructor.
class Parent
{
    constructor()
    {
        console.log('Invoke Parent class constructor');
    }
}

class Child extends Parent
{
    constructor()
    {
        super();
        console.log("Invoke child class construtor");
    }
}

const child = new Child();


//

class Parent {

    constructor(name) {

        this.name = name;
    }
}

class Child extends Parent {

    display() {

        console.log(this.name);
    }
}

const obj = new Child("Gaurav");

obj.display();

//Using super to access parent methods

class Parent1{
    display()
    {
        console.log("Parent class method");
    }
}

class deri extends Parent1
{
    display()
    {
        super.display();
        console.log("Child class method");
    }
}

let obj1 = new deri();
obj1.display();

//Types of Inheritance in JavaScript
// Single Inheritance
// One child class inherits from one parent class.
// Employee
//     |
//   Tester
//class Employee {}

//class Tester extends Employee {}

// Multilevel Inheritance
// A class inherits from another derived class.
// Employee
//     |
//   Tester
//     |
// AutomationTester

//Hierarchical Inheritance
// Multiple child classes inherit from the same parent class.
//        BasePage
//        /      \
//   LoginPage  CartPage

//class BasePage {}

// class LoginPage extends BasePage {}

// class CartPage extends BasePage {}

//Multiple Inheritance
// One child class inherits directly from multiple parent classes.
// ParentA    ParentB
//       \    /
//        Child

// JavaScript classes do not directly support multiple inheritance.
// class Child extends ParentA, ParentB {

// }

// This is invalid syntax.

class BasePage
{
    #salary =50000;

    get salary()
    {
        console.log(this.#salary);
    }
}

class loginPage extends BasePage
{
    display()
    {
        this.salary();
        //console.log(this.#salary); //not able to access the private field from 
        //parent class into the child class
    }
}

const obj11 = new loginPage();
obj11.display();