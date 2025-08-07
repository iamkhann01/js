// 1. Print numbers from 1 to 10

console.log("1. Numbers from 1 to 10:");
for (let i = 1; i <= 10; i++) {
  console.log(i);
}


// 2. Print the sum of numbers from 1 to 100

console.log("\n2. Sum from 1 to 100:");
let sum = 0;
for (let i = 1; i <= 100; i++) {
  sum += i;
}
console.log("Sum:", sum);

// 3. Print even numbers between 1 and 50
console.log("\n3. Even numbers between 1 and 50:");
for (let i = 1; i <= 50; i++) {
  if (i % 2 === 0) {
    console.log(i);
  }
}

// 4. Print the multiplication table of a number (e.g., 7)
console.log("\n4. Multiplication table of 7:");
let num = 7;
for (let i = 1; i <= 10; i++) {
  console.log(`${num} x ${i} = ${num * i}`);
}

// 5. Print reverse numbers from 10 to 1
console.log("\n5. Numbers from 10 to 1:");
for (let i = 10; i >= 1; i--) {
  console.log(i);
}

// 6. Find the factorial of a number
console.log("\n6. Factorial of a number (e.g., 5):");
let n = 5;
let factorial = 1;
for (let i = 1; i <= n; i++) {
  factorial *= i;
}
console.log(`Factorial of ${n} is:`, factorial);

// 7. Reverse a given number
console.log("\n7. Reverse a given number (e.g., 12345):");
let numToReverse = 12345;
let reversed = 0;
let temp = numToReverse;
while (temp > 0) {
  let digit = temp % 10;
  reversed = reversed * 10 + digit;
  temp = Math.floor(temp / 10);
}
console.log("Reversed number:", reversed);

// 8. Check if a number is a palindrome
console.log("\n8. Check if a number is a palindrome (e.g., 121):");
let original = 121;
let check = original;
let reversedNum = 0;
while (check > 0) {
  let digit = check % 10;
  reversedNum = reversedNum * 10 + digit;
  check = Math.floor(check / 10);
}
if (original === reversedNum) {
  console.log(`${original} is a palindrome`);
} else {
  console.log(`${original} is not a palindrome`);
}

// 9. Find the sum of digits of a number
console.log("\n9. Sum of digits (e.g., 1234):");
let digitNum = 1234;
let sumDigits = 0;
let copy = digitNum;
while (copy > 0) {
  sumDigits += copy % 10;
  copy = Math.floor(copy / 10);
}
console.log("Sum of digits:", sumDigits);

// 10. Print Fibonacci series up to N terms
console.log("\n10. Fibonacci series up to 10 terms:");
let N = 10;
let a = 0, b = 1;
for (let i = 1; i <= N; i++) {
  console.log(a);
  let next = a + b;
  a = b;
  b = next;
}
