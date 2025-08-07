// 1. check if a number is positive or negative

let num = -10;
if (num > 0) {
  console.log("Positive");
} else if (num < 0) {
  console.log("Negative");
} else {
  console.log("Zero");
}


// 2. check if a number is even or odd

let number = 7;

if (number % 2 === 0) {
  console.log("Even");
} else {
  console.log("Odd");
}


// 3. check if a perrson iseligible to vote

let age = 15;

if (age >= 18) {
  console.log("Eligible to vote");
} else {
  console.log("Not eligible to vote");
}


// 4. find the greatest of two numbers

let a = 10;
let b = 20;

if (a > b) {
  console.log("a is greater");
} else if (b > a) {
  console.log("b is greater");
} else {
  console.log("Both are equal");
}


// 5. find the greatest of three numbers

let x = 12;
let y = 25;
let z = 18;

if (x > y && x > z) {
  console.log("x is greatest");
} else if (y > x && y > z) {
  console.log("y is greatest");
} else {
  console.log("z is greatest");
}


// 7. check whether the charachter is vowel or consonent

let char = 'A';
char = char.toLowerCase();

if (char === 'a' || char === 'e' || char === 'i' || char === 'o' || char === 'u') {
  console.log("Vowel");
} else {
  console.log("Consonant");
}



// 8. assign grades based on marks

let marks = 79;

if (marks >= 80) {
  console.log("Grade A");
} else if (marks >= 60) {
  console.log("Grade B");
} else if (marks >= 40) {
  console.log("Grade C");
} else {
  console.log("Grade F");
}


// 9. check if a number is divisible by 5 and 11

let numCheck = 55;

if (numCheck % 5 === 0 && numCheck % 11 === 0) {
  console.log("Divisible by both 5 and 11");
} else {
  console.log("Not divisible by both 5 and 11");
}


// 10. use ternary operator to check if a number is even or odd

let ternaryNum = 8;

let result = (ternaryNum % 2 === 0) ? "Even" : "Odd";
console.log(result);
