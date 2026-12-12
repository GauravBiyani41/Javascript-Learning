//Abstraction
//Meaning
//Abstraction is the process of exposing essential functionality while hiding 
// unnecessary implementation details from the user.

//Consider an ATM. We select the withdrawal option, enter the amount and receive 
// the money. We do not need to understand every internal banking operation to perform 
// the withdrawal.

//Does JavaScript support abstract classes?
//JavaScript does not provide a native abstract class or abstract method keyword.

//Does JavaScript support interfaces?
//Plain JavaScript does not have a native interface keyword.

//We can achieve interface-like behavior using duck typing, runtime validation 
// and agreed method contracts.

class Payment
{
    #validatingPayment()
    {
        console.log("Payment is getting validated ");
    }

    #validatingPaymentGateway()
    {
        console.log("Validating the payment gateway methods");
    }
    #processingPayment()
    {
        console.log("Payment is getting processed");
    }

    makingPayment()
    {
        this.#validatingPayment();
        this.#processingPayment();
        this.#validatingPaymentGateway();
        console.log("Successful payment");
    }
}

const pay = new Payment();
pay.makingPayment();