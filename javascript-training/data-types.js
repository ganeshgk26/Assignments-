//1. number => represents numbers with decimals and without decimals
let numb = 123;
num=10;
console.log(num);
let floatnum = 12.34;
console.log(typeof numb);
console.log(typeof floatnum);

//2. string => represents test sequence of characters wrapped inside single or double quotes.
let str1 = "Hello Ganesh";
let str2 = "Hi Good Mornign!";
console.log(typeof str1);
console.log(typeof str2);

//3. boolen=> result of a condition true or false
let javaScriptEasy = true;
console.log(typeof javaScriptEasy);

//4. undefine => it is declared but not assigned a value
let undefine;
console.log(typeof undefine);

//5. null=> null represents intentional absence of any object value
let nullVal= null;
console.log(typeof nullVal);

//6. symbol==> symbol represents a unique identifier
let countryOfOrigin= Symbol();
let productInfo = {
    productName:"one plus",
    productPrice:"10000",
    [countryOfOrigin]:"china"
};
console.log(productInfo);

/*====================
non primitive data type
=================*/

//1. Object => represents collection of key and value pairs
let empDetails = {
    empId: 423,
    empName: "Ganesh",
    havingVisa: true,
    address:{
        city:"New york",
        zipcode: 78595,
        state: "NY",
        country: "USA"
    }
};

console.log(empDetails.address.country);

//2. array => ordered collection of items
let fruits = ["apple", "banana", "mango", "orange"];
let fruitsAndPrices = ["apple", 120, "banana", 150, "mango", 789, "orange", 256];

console.log(fruits[2]);

//3. fucntion => It is a block of code designed to perform a particular task.

function launchTheApplication(browserName, url){
    console.log("Launch the browser:"+ browserName);
    console.log("Navigate to Url:"+ url);
    console.log("Application launched successfully");

}

//call the function
launchTheApplication("chrome", "https://www.exapmle.com");


//4. Date ==> date represents date and time in javascript
let currentDate = new Date();
console.log(currentDate.getFullYear());
console.log(currentDate.getMonth()+1);
console.log(currentDate.getDate());
console.log(currentDate.getHours());
console.log(currentDate.getMinutes());
console.log(currentDate.getSeconds());
console.log(currentDate.getMilliseconds());

//5. Map ==> Map represents a collection of key-value pairs when keys can be of any data type.
let employeeMap = new Map();
employeeMap.set("empId", 100);
employeeMap.set("empName", "Ganesh");
employeeMap.set("havigVisa", true);
employeeMap.set("empName", "Kumar");

console.log(employeeMap.get('empName'));
console.log(employeeMap);

//6. set=> set represnts a collection of unique values of any data type

let uniqueNumbers= new Set();
uniqueNumbers.add(10);
uniqueNumbers.add(20);
uniqueNumbers.add(30);
uniqueNumbers.add(20);
console.log(uniqueNumbers);









