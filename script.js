//Find the sum of numbers from 1 to 5.
let sum = 0;
for (let i = 1; i <= 5; i++) {
    sum += i;}
    alert("The sum of numbers from 1 to 5 is: " + sum);

    // Find the product of numbers from 1 to 5.
let product = 0;
for (let i = 1; i <= 5; i++) {
    product *= i;}
    alert("The product of numbers from 1 to 5 is: " + product); 


//Add all the values of an array:
//[2, 5, 8, 3] → should be 18.
let array = [2, 5, 8, 3];
arraySum = 0;
for (let x of array) {
    arraySum += x;
}
alert("The sum of the array values is: " + arraySum);