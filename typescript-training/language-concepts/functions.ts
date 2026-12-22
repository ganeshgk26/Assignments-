//functions in TypeScript

// JavaScript or TypeScript supports three commonly used function styles: 

// 1. Named functions
// 2. Arrow functions/Lambda functions
// 3. Anonymous functions

// 1. Named functions: 
// Named functions are nothing but the functions that are declared explicitly with some name. 

//Syntax:

// function functionName(parameters):returnType {
//   // function body
// }

function greetThePerson(name:string):string{
    return "Hello, "+ name +"!Good Morning.";
}

function printTheGreeting(name:string):void{
    console.log("Hello, "+ name +"! Good Morning.");
}

let greeting = greetThePerson("Ganesh");
console.log(greeting);
printTheGreeting("Kumar");

// 2. Arrow functions/Lambda functions
// Arrow functions are a more concise syntax for writing function expressions. They are often used for short functions or as callbacks.

// Syntax:
// let functionName = (parameters):returnType => {
//   // function body
// }

// Calculate the sum of two numbers and return the output in the form of a number. 

//regular function
function sum(a:number, b:number):number{
    let c:number = a+b;
    return c;
}

//arrow function
let sumOfNumbers = (a:number, b:number):number => a+b;

// Calculate the square of  numbers and return the output in the form of a number. 
function square(a:number):number{
    let b:number = a*a;
    return b;
}

//arrow function
let squareOfNumbers = (a:number):number => a*a;

console.log(sum(5,10));
console.log(sumOfNumbers(5,10));
console.log(square(5));
console.log(squareOfNumbers(5));

// 3. Anonymous functions:
// Anonymous functions are functions that are defined without a name. They are often used as arguments to other functions or assigned to variables.
// Syntax:
// let functionName = function(parameters):returnType {
//   // function body
// }

//Syntax : function as parameter of another function
// function outerFunction(paramFunction: functionType): returnType {
//   // function body
// }

// Example: Using an anonymous function as parameter of another function
function run(greet:(name:string) => void):void{
    greet("Ganesh");
}

function printName(name:string):void{
    console.log("Hello"+ name+ "Good Morning");
}

//calling the function
run (
    function (name:string):void{
        console.log("Hello, "+ name+"Good Morning.");
    }
)
printName("Ganesh");
