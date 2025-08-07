// 1. Convert string to uppercase
let str1 = prompt("1. Enter a string to convert to UPPERCASE:");
console.log("Uppercase:", str1.toUpperCase());

// 2. Convert string to lowercase
let str2 = prompt("2. Enter a string to convert to lowercase:");
console.log("Lowercase:", str2.toLowerCase());

// 3. Print length of a string
let str3 = prompt("3. Enter a string to find its length:");
console.log("Length of the string:", str3.length);

// 4. Count how many times 'the' appears
let sentence = prompt("4. Enter a sentence:");
let count = sentence.toLowerCase().split(" ").filter(word => word === "the").length;
console.log("Number of times 'the' appears:", count);

// 5. Check if string ends with a specific word
let str5 = prompt("5. Enter a string:");
let wordToEnd = prompt("Enter a word to check if string ends with it:");
console.log(`Ends with '${wordToEnd}':`, str5.endsWith(wordToEnd));

// 6. Check if string starts with a specific word
let str6 = prompt("6. Enter a string:");
let wordToStart = prompt("Enter a word to check if string starts with it:");
console.log(`Starts with '${wordToStart}':`, str6.startsWith(wordToStart));

// 7. Remove leading and trailing spaces
let str7 = prompt("7. Enter a string with spaces at start and end:");
console.log("Trimmed string:", str7.trim());

// 8. Replace all spaces with hyphens
let str8 = prompt("8. Enter a string to replace spaces with hyphens:");
console.log("Replaced string:", str8.replaceAll(" ", "-"));

// 9. Print each character of name on a new line
let name = prompt("9. Enter your name:");
console.log("Each character on a new line:");
for (let char of name) {
  console.log(char);
}

// 10. Split a string into a list of words
let str10 = prompt("10. Enter a sentence to split into words:");
let words = str10.split(" ");
console.log("Words list:", words);
