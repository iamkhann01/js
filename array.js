// 1. Create an array and print all elements
console.log("1. Array elements:");
let fruits = ["Apple", "Banana", "Mango", "Orange"];
console.log(fruits);

// 2. Find the length of an array
console.log("\n2. Length of the array:");
console.log("Length:", fruits.length);

// 3. Access the first and last element of an array
console.log("\n3. First and Last Element:");
console.log("First Element:", fruits[0]);
console.log("Last Element:", fruits[fruits.length - 1]);

// 4. Add a new element to the end of the array
console.log("\n4. Add new element to end (Papaya):");
fruits.push("Papaya");
console.log(fruits);

// 5. Remove the last element from the array
console.log("\n5. Remove last element:");
fruits.pop();
console.log(fruits);
