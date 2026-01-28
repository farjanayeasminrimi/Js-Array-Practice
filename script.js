/* 
1. Declare an array
Declare an array with 5 elements containing fruits
console log the 3rd index element
change the value of the 2nd index element to jambura
console log the final array
*/

let fruits = ['Apple', 'Orange', 'Mango', 'Jackfruit', 'Banana'];
console.log(fruits);
console.log(fruits[3]);
fruits[2] = 'Jambura';
console.log(fruits);


/*
2. Add or remove elements
Declare an array of 3 tourist destinations
Add a new tourist destination to your tourist array
Add two more to your array
Remove the last tourist destination you have added
display the final array as output
*/

let destinations = ['Singapore', 'Maldives', 'Rome'];
destinations.push('Norway');
destinations.push('France', 'USA');
console.log(destinations);
destinations.pop();
console.log(destinations);


/*
3. Checking Array Membership with ‘includes’
Instructions:
Create an array of books containing different book.
Use the includes method to check if the array contains a javascript book.
Print a message to the console indicating whether the element is present in the array or not.
*/

let books = ['Boosters', 'Hablu', 'Royal', 'Lecture'];
if(books.includes('Royal')){
  console.log('It is included here');
}
else{
  console.log('It is not included');
}

books.includes('Royals') ? console.log('It is included here') : console.log('It is not included');

/*
4. Checking if it's an Array
Instructions:
Create different variables, each containing either an array or a non-array value.
Now use isArray to check if each variable is an array.
Print a message to the console indicating whether each variable is an array or not.
*/


let fruitsName = ['Jambura', 'Apple'];
let number = 23;
Array.isArray(fruits) ? console.log('Yes, It is an Array'): console.log('It is not an Array');
Array.isArray(number) ? console.log('Yes, It is an Array'): console.log('It is not an Array');



/*
5. Combining Arrays
Instructions:
Create two arrays of your choice.
Use the concat method to combine the two arrays into a new array.
Print both the original arrays and the combined array using console.log().
*/

let firstArray = ['Fabiha', 20, 'Habib Nagar'];
console.log(firstArray);
let secondArray = ['Rasel', 15, 'Mujahid Nagar'];
console.log(secondArray);
let newArray = firstArray.concat(secondArray);
console.log(newArray);