//data types in javascript 
//it tells the js what type of data does our varaible Stores.
let name = "Ab";
let age = 20;
let city = "hyderabad";

//primitive data types
//string : it is used to store text data.
 let name2 ="ab";
 console.log(name2);

 // number: it is used to store numeric data.
let age1 = 22;
let salary = 25000;
let price = 99.50;

console.log(age);
console.log(salary);
console.log(price);


//boolean : it stores true or false values.
let isLoggedIn = true;
let isPaid = false ;


// undefined :Undefined means a variable has been declared but value is not defined to it
let a;
console.log(a);

//null : a variable has been declared and assigned a null value.
let instructor = null;
console.log(instructor);

// bigInt:BigInt is used to store integers larger than the safe limit value.
let largeNumber = 1234567890123456789734891234567890n;
console.log(largeNumber);

// symbol : it is used to store unique values
let id1 = Symbol("id");
let id2 = Symbol("id");
console.log(id1 == id2);

// non-primitive data types
// objects and arrays
// object : it is collectionn of k ey value pairs
let employee = {
    name:"ab",
    age:22
};

// array : it is used to store multiple values in a sinle variable.
let fruits = ["kiwi","strawberry","apple"];
console.log(fruits);

//acccessing in array
let fruits1 = ["kiwi","strawberry","apple"];
console.log(fruits.length);

//pushing a value
let students = ["Abhi", "ab"];

students.push("cd");

console.log(students);

// type conversion : changing the data from one type to another type
let agE = "22";
console.log(typeof agE);

let a1= "10";
let b = "20";

console.log(Number(a) + Number(b));

//parseInt()
//parseInt() converts a value into an integer.

//Number() 
// converts a value into a number.

//parseInt() converts a value into an integer.
let price1 = "25.75";
console.log(parseInt(price));

//parsefloat() converts a value into a floating point nnumber.
let price11 = "25.75";

console.log(parseFloat(price));

//Operators are symbols used to perform operations on values and variables.
let a11= 10;
let b1= 5;

console.log(a11 + b1);


//Arithmetic operators perform mathematical calculations.
let a2 = 10;
let b22 = 20;

console.log(a2 + b22);

//Assignment operators assign or update values in variables.
let total = 10;


//Comparison operators compare two values.
console.log(10 == "10");

console.log(10 > 5);   // true
console.log(10 < 5);   // false
console.log(10 >= 10); // true
console.log(10 <= 5);  // false
console.log(10 != 5);  // true
console.log(10 !== "10"); // true


//Conditional statements are used to make decisions in a program.

//The if statement executes a block of code when a condition is true.
//The else statement executes when the condition is false.

let Age= 22;

if (Age >= 18) {
    console.log("Eligible to vote");
} else {
    console.log("Not eligible");
}

//else if:used when we have multiple conditions to check

let marks = 75;

if (marks >= 90) {
    console.log("Grade A");
} else if (marks >= 70) {
    console.log("Grade B");
} else if (marks >= 40) {
    console.log("Grade C");
} else {
    console.log("Fail");
}

// A switch statement is used when we want to execute different code blocks based on a particular value.
let role = "student";

switch (role) {

    case "admin":
        console.log("Admin dashboard");
        break;

    case "student":
        console.log("Student dashboard");
        break;

    case "mentor":
        console.log("Mentor dashboard");
        break;

    default:
        console.log("Invalid role");
}

//foreach : Executes a function once for every element in an array.
let numbers = [10, 20, 30, 40];

numbers.forEach(function(num) {
    console.log(num);
});

//map() :Creates a new array by transforming every element of the original array.
let numbers1 = [2, 4, 6];

let result = numbers1.map((num) => {
    return num * 3;
});

console.log(result);

//filter() :Creates a new array containing only the elements that satisfy a condition.
let marks2 = [30, 50, 75, 40, 90];

let passed = marks2.filter((mark) => {
    return mark >= 50;
});

console.log(passed);

// functions: it  is a block of code that performs a specific task,instead of writing the same code many times we create a function and call it  whenever we need it.

function add() {
    console.log(10 + 20);
}

add();
add();
add();

//function with parameters
function greet(name) {
    console.log("Hello " + name);
}

greet("Abhishek");

//Functions with multiple parameters
function add(a, b) {
    console.log(a + b);
}

add(10, 20);
add(50, 30);

//return sends a value back from the function to the place where it was called.
function add(a, b) {
    return a + b;
}
let result1 = add(10, 20);
console.log(result1);

//Arrow functions provide a shorter syntax for writing functions.
const add = (a, b) => {
    return a + b;
}
console.log(add(10, 20));