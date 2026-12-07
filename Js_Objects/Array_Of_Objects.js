// //An array of objects is an array in which individual elements are objects.

// This is extremely common when working with API responses.

const products = [

    {
        id: 101,
        name: "Spectacles",
        price: 1500
    },

    {
        id: 102,
        name: "Contact Lens",
        price: 2500
    },

    {
        id: 103,
        name: "Sunglasses",
        price: 3000
    }
];

console.log(products[0]);

console.log(products[0].name);

console.log(products[1].price);

console.log(products[2]["name"]);