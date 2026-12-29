function greet(name) {
    console.log("Hello," + name);
}
 greet("Winifred");
 greet("Ada");

 function addNumbers(a, b) {
    console.log(a + b);
 }

 addNumbers(10, 20);
 addNumbers(5, 15);
 addNumbers(100, 50);

 // Function with Return Values

 function multiplyNumbers(a, b) {
    return a * b;
 }

 let result = multiplyNumbers(5, 4);
 console.log(result);
 

 const greetUser = (name) => {
    console.log("Welcome," + name);  
 };

 greetUser("Winifred");
 greetUser("Ada");

 function welcome(name = "Guest") {
    console.log("Welcome, " + name);
 }

 welcome("Winifred");
 welcome();

 //Function Scope

 let school = "Ts Academy";

 function showSchool() {
    let student = "Winifred";

    console.log(school);
    console.log(student);
 }

 showSchool();

 console.log(school);
 
//Function Expressions

const subtractNumbers = 
function (a, b) {
    return a - b;
};

let answer = subtractNumbers(50, 20);

console.log(answer);


function calculateArea(length, width) {
    return length * width;
}

let area = calculateArea(10, 5);

console.log("The area of the rectangle is: " + area);
