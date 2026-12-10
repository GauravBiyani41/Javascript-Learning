//WAP to print number from 1 to 10 without using any loop
function display(number)
{
    if(number<=10)
    {
        console.log(number);
        number++;
        display(number);
    }

}
display(1);