/*//Creation of the Array through 1st approach
const numbers =[10,20,"Gaurav",40,50];
console.log(numbers);
console.log(typeof numbers);

// Creation of Array through 2nd Approach through constructor 

const array1 = new Array(10,20,30,40,50);
console.log("Array1 element are ",array1);
console.log("length of an array is ",array1.length);

const array2 = new Array(3);
console.log("Length of an array2 is",array2.length);
console.log("array2 is ",array2);
array2.push(1,2,3,4,5);//push always at the element after the length 
console.log("array2 is ",array2);
console.log("size of an array is ",array2.length);

/*const array3 = new Array(-1);//invalid array length
console.log("Size of an array3 is ",array3);
console.log("Array3 is now ",array3);*/

//Approach 3 using Array.of()
/*const array4 = Array.of(5,10,15,20);
console.log("Length of an array is ",array4.length);
console.log("Array4 is ",array4);

const array5 = Array.of(10);
console.log("Array5 is ",array5);
console.log("Array5 length is",array5.length);
const array6=Array(10,20);
console.log(array6);
/*const array6 = new Array[(2,3,4)];//it will throw the type error 
console.log("Array 6 is ",array6);
console.log("Length of the array6 is ",array6.length);*/

/*let array7 = Array.of[11,12,13,14,15];//not trowing error with [] 
console.log("Array 7 is ",array7.length);//but displaying the result as undefined and with length throwing type error
*/
//array can store different data type in it 

/*const array8 = [10,
    true,
    "Gaurav",
    obj = {
        name:"Saurav",
        age : 25,
        isStudent: true
    },
    Symbol("id"),
    undefined,
    null,
    10n,]

    console.log("Array 8 is ",array8);
    console.log("Object element from array 8 is",array8[3]);

    //Modifying existing element from an array

    array8[5]="str added";
    array8[6]="20";

    console.log("Array 8 modified one is now ",array8);

let  variable = [10,20,30,40];
variable = [20,40,50];
console.log("array named variable is now ",variable);//throw type error for const variable assignment 
*/
//operations on const array 

const newArray = [1,2,3,4,5];
newArray.push(30);
newArray.push(11);
console.log("newArray after pushing 2 values are ",newArray);
newArray.pop();
console.log("New Array after removing an element is ",newArray);
newArray.length=6;
console.log("New Array elements after limiting the length is",newArray);
console.log("Accessing an element at 8th position in an array ",newArray[7]);

console.log("Accessing last element from an array is ",newArray[newArray.length-1]);

//at method in array for accessing an element and support backward compatibility
console.log("accessing an element through at method ",newArray.at(-1));
console.log("accessing an element through at method ",newArray.at(-2));
console.log("accessing an element through at method ",newArray.at(-3));
console.log("accessing an element through at method ",newArray.at(-5));
console.log("accessing an element through at method ",newArray.at(-7));
console.log("accessing without an at method then ",newArray[-1]);