//Encapsulations
//Meaning
//Encapsulation is the process of combining related data and methods into a single 
// unit and controlling how that data can be accessed or modified.

//In JavaScript, we can achieve encapsulation using classes, private fields, 
//private methods, getters, setters and closures.

//Instead, JavaScript provides native private members using the # prefix.
//Public Members
//By default, class properties and methods are public unless explicitly declared private.

//Setter
//A setter allows us to control and validate a value before assigning it.

//getter
//A getter allows a method to be accessed like a property.

//Example 1
class Employee{
    #salary=0; //# is been used to declare private variable

    set salary(amount)
    {
        if(Number.isFinite(amount) && amount>0)
        {
            this.#salary+=amount;
        }
        else{
            console.log("Invalid salary");
        }
    }

    get salary()
    {
        return this.#salary;
    }

}

const obj = new Employee()
obj.salary=50000;
console.log(obj.salary);
obj.salary=10000;
console.log(obj.salary);
obj.salary=-100;
console.log(obj.salary);

//Example 2

class EmployeeName
{
    constructor(firstName,lastName)
    {
        this.firstName=firstName;
        this.lastName=lastName;
    }

    get fullName()
    {
        return `first name is ${this.firstName} and last name is ${this.lastName}`;
    }

}

const obj2 = new EmployeeName("Gaurav","Biyani");
console.log(obj2.fullName);

//Private 
//Private Properties
//Private properties must be declared using #.

class Person
{
    #salary=50000;

    display()
    {
        console.log("salary is ",this.#salary);
    }
}

const person= new Person();
person.display();
console.log(Person.salary);//Undefined

//Example 4

class Employee {

    #calculateBonus(salary) {
        return salary * 0.10;
    }

    displayBonus(salary) {

        console.log(this.#calculateBonus(salary));
    }
}

const emp = new Employee();

emp.displayBonus(50000);

//Protected Members
//JavaScript does not provide a native protected access modifier.

//However, developers sometimes use an underscore _ as a naming convention to 
//indicate that a member is intended for internal or subclass use.

class Employee {

    constructor(name) {
        this._name = name;
    }
}

class Manager extends Employee {

    display() {
        console.log(this._name);
    }
}

const manager = new Manager("Gaurav");

manager.display();

console.log(manager._name);

//Getter and Setter rules
// Getter	                                 Setter
// Uses get keyword	                         Uses set keyword
// Accepts no parameters	                 Must declare exactly one parameter
// Used to retrieve or calculate a value	 Used to assign or validate a value
// Accessed like a property	                 Invoked through property assignment

// //Advantages of Encapsulation
// - Protects internal object state.
// - Prevents invalid modifications.
// - Provides controlled access to data.
// - Combines related properties and methods.
// - Improves code maintainability.
// - Reduces dependencies on internal implementation.