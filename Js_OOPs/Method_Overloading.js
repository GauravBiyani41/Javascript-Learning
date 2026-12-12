//Method Overloading
//Meaning
//What is Method Overloading?
// Method overloading means defining multiple methods with the same name but 
// different parameter lists.
// Traditional languages such as Java and C# support method overloading based on 
// parameter signatures.
// JavaScript does not support traditional signature-based method overloading.

class Operation
{
    // add(...numbers)
    // {
    //     let sum=0;
    //     for(let number of numbers)
    //     {
    //          sum+=number;
    //     }
    //     return sum;
    // }

    add(a,b,c=0)
    {
        return a+b+c;
    }

    // add(a,b,c)
    // {
    //     let z = a+b+c;
    //     return z;
    // }

    // add(a,b,c,d)
    // {
    //     return a+b+c+d;
    // }
}

const obj = new Operation();
console.log(obj.add(10,20));
console.log(obj.add(10,20,30));


//Feature	       Overloading                            	Overriding
// Meaning	       Same method name with        	Child provides a different implementation of a parent method
//                 different parameter signatures	

// Inheritance required   	No	                         Yes, in classical class-based overriding
// Traditional JavaScript support	No	                 Yes
// Alternative in JavaScript	Default/rest parameters 
//                             and conditional logic	Define the same method in a child class
// Purpose	Support different inputs	Provide specialized behavior
// Example	add(10,20) and add(10,20,30)	Dog.sound() overrides Animal.sound()