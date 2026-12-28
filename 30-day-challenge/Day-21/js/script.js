// Arithmetic operators

console.log("Welcome to Day 21!");

console.log(10 + 5);
console.log(10 - 5);
console.log(10 * 5);
console.log(10 / 5);
console.log(10 % 3);
console.log(2 ** 3);

console.log(10 > 5);
console.log(10 < 5);
console.log(10 >= 10);
console.log(5 <= 10);

console.log(10 == 10);
console.log(10 === 10);
console.log(10 !== 10);

let age = 20;

console.log(age >= 18 && age <= 60);

let personAge = 16;

console.log(personAge >= 18 || age === 16);

let isRaining = true;
console.log(!isRaining);

// If Statement

let votingAge = 20;

if (votingAge >= 18) {
    console.log("You are eligible to vote.");
}

//If Else statement

let studentAge = 16;

if (studentAge >= 18) {
    console.log("You are an adult."); 
} else {
    console.log("You are a minor");
}


//If Else If Else statement

let score = 75;
if (score >= 70) {
    console.log("Grade A");
} else if (score >= 60) {
    console.log("Grade B");
} else if (score >= 50) {
    console.log("Grade C");
} else {
    console.log(Failed);
}

//Switch Statement

let day = 3;

switch (day) {
    case 1:
        console.log("Monday");
        break;

    case 2:
        console.log("Tuesday");
        break;    

    case 3:
        console.log("Wednesday");
        break;
        
    case 4:
        console.log("Thursday");
        break;
        
    case 5:
        console.log("Friday");
        break;  

    default:
        console.log("Invalid day");
}


//Ternary Operators

let Adultage = 20;

let message = Adultage >= 18 ? "You are an Adult" : " You are a minor";
console.log(message);



