//Jumping Statements in TypeScript

// 1.break
// 2.continue
// 3.return
// 4.throw

//break statement: It is used to terminate the loop when condition is met.

//normal for loop to print numbers from 1 to 5
for (let i:number = 1; i<=5; i++){
    console.log(i)
}

// for loop with break stataement to terminate the loop when i equals 3
console.log("Using break statement");
for (let i:number =1; i<=5; i++){
if(i===3){
    break;
}
console.log(i);
}

//continue statement: It is used to skip the current iteration of the loop when condition is met.
// for loop with continue statement to skip the iteration when i equals 3
console.log("Using continue statement:");
for ( let i:number=1; i<=5; i++){
    if (i===3){
        continue;
    }
    console.log(i);
}

//return statement: It is used to exit from the function and optionally return a value.
function addNumbers(a:number, b:number):number{
    return a+b;
}

let sum:number = addNumbers(5,10);
console.log("sum", sum);

//throw statement: It is used to throw an exception when an error occurs.
function withdrawAmount(amount:number){
    if(amount<=0){
        throw new Error("Invalid amount. Amount should be greater than zero.");
    }
    console.log("Amount withdrawn:", amount);
}
withdrawAmount(100); //Amount withdrawn: 100
withdrawAmount(-50); //Uncaught Error: Invalid amount. Amount should be greater than zero.    