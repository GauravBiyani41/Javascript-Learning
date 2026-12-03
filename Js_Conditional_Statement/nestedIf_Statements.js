let stockInventory = 5;
let requestInventory = 3;
let paymentMethod = false;

if(stockInventory>=requestInventory)
{
    if(paymentMethod)
    {
        console.log("Order placed successfully");

    }

    else
    {
        console.log("order payment method failed");
    }
}

else
{
    console.log("Requested stock is not availabled");
}