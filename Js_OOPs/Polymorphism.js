//Polymorphism
//meaning
//Polymorphism means many forms.
//In programming, it allows us to use a common operation or interface with different 
//objects, where each object provides its own behavior.

//11.2 Types of Polymorphism
// Type	                           Meaning	                                                 JavaScript support
// Compile-time polymorphism	  Traditional signature-based method overloading	          Not directly supported
// Runtime polymorphism	          Selecting behavior based on the actual object at runtime	  Supported

class Payment {

    pay() {

        console.log("Processing payment");
    }
}

class CreditCard extends Payment {

    pay() {

        console.log("Processing credit card payment");
    }
}

class UPI extends Payment {

    pay() {

        console.log("Processing UPI payment");
    }
}

class Cash extends Payment {

    pay() {

        console.log("Processing cash payment");
    }
}

const payments = [

    new CreditCard(),

    new UPI(),

    new Cash()
];

for (const payment of payments) {

    payment.pay();
}