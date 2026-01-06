// 1.Task: Array Filtering and Mapping
// - Create an array of objects, each representing a person with properties like name, age, and gender.Write a function to filter out all females and then map the remaining people to an array of names.Print the final result.

const people = [
  { name: "Rahim", age: 25, gender: "male" },
  { name: "Karim", age: 30, gender: "male" },
  { name: "Ayesha", age: 22, gender: "female" }
];

function getMaleNames(arr) {
  return arr
    .filter(person => person.gender !== "female")
    .map(person => person.name);
}

console.log(getMaleNames(people));



// 2.Task: Object Manipulation
// -Create an array of objects representing books with properties like title, author, and year. Write a function that takes the array and returns a new array with only the book titles. Print the result.

const books = [
  { title: "Clean Code", author: "Robert Martin", year: 2008 },
  { title: "You Don't Know JS", author: "Kyle Simpson", year: 2015 }
];

function getBookTitles(arr) {
  return arr.map(book => book.title);
}

console.log(getBookTitles(books));


// 3.Task: Function Composition
// -Write three functions: one to square a number, one to double a number, and one to add 5 to a number. Compose these functions to create a new function that squares a number, doubles the result, and then adds 5.

const square = n => n * n;
const double = n => n * 2;
const addFive = n => n + 5;

function composedFunction(n) {
  return addFive(double(square(n)));
}

console.log(composedFunction(3));


// 4.Task: Sorting Objects
// -Create an array of objects representing cars with properties like make, model, and year. Write a function to sort the array of cars by the year of manufacture in ascending order. Print the sorted array.

const cars = [
  { make: "Toyota", model: "Corolla", year: 2018 },
  { make: "BMW", model: "X5", year: 2015 },
  { make: "Honda", model: "Civic", year: 2020 }
];

function sortByYear(arr) {
  return arr.sort((a, b) => a.year - b.year);
}

console.log(sortByYear(cars));


// 5.Task: Find and Modify
// -Write a function that searches an array of objects for a specific person by name. If found, modify their age property. Print the updated array.

const peopleList = [
  { name: "Rahim", age: 25 },
  { name: "Karim", age: 30 }
];

function updateAge(arr, personName, newAge) {
  arr.forEach(person => {
    if (person.name === personName) {
      person.age = newAge;
    }
  });
  return arr;
}

console.log(updateAge(peopleList, "Rahim", 28));


// 6.Task: Array Reduction
// -Create an array of numbers. Write a function that uses the reduce method to calculate the sum of all even numbers in the array.

const numbers = [1, 2, 3, 4, 6, 7, 8];

function sumEvenNumbers(arr) {
  return arr.reduce((sum, num) => {
    return num % 2 === 0 ? sum + num : sum;
  }, 0);
}

console.log(sumEvenNumbers(numbers));


// 7. Task: Leap Year Checker
// -Write a function that determines whether a given year is a leap year.

function isLeapYear(year) {
  return (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
}

console.log(isLeapYear(2024)); // true
console.log(isLeapYear(2023)); // false
