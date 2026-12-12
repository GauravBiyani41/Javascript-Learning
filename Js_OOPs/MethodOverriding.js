//Method Overriding 
//Meaning
//Method overriding occurs when a child class provides its own implementation of a
//method that already exists in the parent class.

//Example 1

class Animal
{

    bark()
    {
        console.log("Parent class method bark");
    }

}

class Dog extends Animal

{
    bark()
    {
        console.log("Child calss method bark");
    }
}

const obj = new Dog();
obj.bark();
const obj2 = new Animal();
obj2.bark();


//Example 2

class BasePage {

    validatePage() {

        console.log("Validating base page");
    }
}

class LoginPage extends BasePage {

    validatePage() {

        console.log("Validating username and password fields");
    }
}

class CartPage extends BasePage {

    validatePage() {

        console.log("Validating cart items and total");
    }
}

const loginPage = new LoginPage();

const cartPage = new CartPage();

loginPage.validatePage();

cartPage.validatePage();