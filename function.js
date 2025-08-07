// 1. Create a function to print 'Hello, World!'
function sayHello() {
  console.log("Hello, World!");
}
sayHello();

// 2. Create a function that takes two numbers and returns their sum
function add(a, b) {
  return a + b;
}
console.log("\nSum of 5 and 3:", add(5, 3));

// 3. Create a function that checks if a number is even or odd
function checkEvenOdd(num) {
  if (num % 2 === 0) {
    console.log(`${num} is Even`);
  } else {
    console.log(`${num} is Odd`);
  }
}
checkEvenOdd(7);
checkEvenOdd(10);

// 4. Create a function that returns the square of a number
function square(n) {
  return n * n;
}
console.log("\nSquare of 4:", square(4));

// 5. Create a function that takes a name as input and prints a greeting message
function greet(name) {
  console.log(`Hello, ${name}! Welcome!`);
}
greet("Aman");
