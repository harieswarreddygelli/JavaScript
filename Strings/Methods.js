// In js Strings are immutable, so we cannot change the characters of a string once it is created. However, we can create a new string based on the existing string.
// There are several methods available in JavaScript to manipulate strings. Here are some commonly used string methods:

// ==========================================
// 1. String length (property, not a method)
// ==========================================
let text = "Hello, World!";
console.log("1. length:", text.length);
// Output: 1. length: 13 (counts every character, including spaces and punctuation)

// ==========================================
// 2. String charAt()
// ==========================================
// Returns the character at a given index (starts at 0). Returns "" if out of range.
console.log("2. charAt(0):", text.charAt(0));
// Output: 2. charAt(0): H

// ==========================================
// 3. String charCodeAt()
// ==========================================
// Returns the UTF-16 code unit (a number from 0 to 65535) at a given index.
console.log("3. charCodeAt(0):", text.charCodeAt(0));
// Output: 3. charCodeAt(0): 72 (UTF-16 code for 'H')

// ==========================================
// 4. String codePointAt()
// ==========================================
// Returns the full Unicode code point at a given index (great for emojis like 😀).
let emojiText = "Hi 😀";
console.log("4. codePointAt(3):", emojiText.codePointAt(3));
// Output: 4. codePointAt(3): 128512

// ==========================================
// 5. String concat()
// ==========================================
// Joins two or more strings into a new string without changing the originals.
let first = "Hello";
let second = "JavaScript";
console.log("5. concat():", first.concat(", ", second, "!"));
// Output: 5. concat(): Hello, JavaScript!

// ==========================================
// 6. String at()
// ==========================================
// Returns the character at an index; supports negative indexes to count from the end.
console.log("6. at(1):", text.at(1));
// Output: 6. at(1): e
console.log("6. at(-1):", text.at(-1));
// Output: 6. at(-1): !

// ==========================================
// 7. String [ ] (bracket notation)
// ==========================================
// Reads a character by index, like an array, but does NOT support negative indexes.
console.log("7. [1]:", text[1]);
// Output: 7. [1]: e
console.log("7. [-1]:", text[-1]);
// Output: 7. [-1]: undefined

// ==========================================
// 8. String slice()
// ==========================================
// Extracts part of a string from start index up to (not including) end index.
console.log("8. slice(0, 5):", text.slice(0, 5));
// Output: 8. slice(0, 5): Hello
console.log("8. slice(-6):", text.slice(-6));
// Output: 8. slice(-6): World!

// ==========================================
// 9. String substring()
// ==========================================
// Similar to slice(start, end), but treats negative numbers as 0 and swaps start/end if start > end.
console.log("9. substring(0, 5):", text.substring(0, 5));
// Output: 9. substring(0, 5): Hello
console.log("9. substring(5, 0):", text.substring(5, 0));
// Output: 9. substring(5, 0): Hello

// ==========================================
// 10. String substr() (legacy / older method)
// ==========================================
// Extracts starting at start index for a given length (avoid in new code if possible).
console.log("10. substr(7, 5):", text.substr(7, 5));
// Output: 10. substr(7, 5): World

// ==========================================
// 11. String toUpperCase()
// ==========================================
// Converts all letters in the string to UPPERCASE.
console.log("11. toUpperCase():", text.toUpperCase());
// Output: 11. toUpperCase(): HELLO, WORLD!

// ==========================================
// 12. String toLowerCase()
// ==========================================
// Converts all letters in the string to lowercase.
console.log("12. toLowerCase():", text.toLowerCase());
// Output: 12. toLowerCase(): hello, world!

// ==========================================
// 13. String isWellFormed()
// ==========================================
// Returns true if the string has no lone UTF-16 surrogates, or false if it does.
let loneSurrogate = "Bad string \uD800";
console.log("13. isWellFormed() on normal text:", text.isWellFormed());
// Output: 13. isWellFormed() on normal text: true
console.log("13. isWellFormed() on lone surrogate:", loneSurrogate.isWellFormed());
// Output: 13. isWellFormed() on lone surrogate: false

// ==========================================
// 14. String toWellFormed()
// ==========================================
// Replaces any lone surrogates with the Unicode replacement character ().
console.log("14. toWellFormed():", loneSurrogate.toWellFormed());
// Output: 14. toWellFormed(): Bad string 

// ==========================================
// 15. String trim()
// ==========================================
// Removes whitespace (spaces, tabs, newlines) from both the start and end.
let spaced = "   hello world   ";
console.log("15. trim():", `"${spaced.trim()}"`);
// Output: 15. trim(): "hello world"

// ==========================================
// 16. String trimStart()
// ==========================================
// Removes whitespace only from the beginning (left side) of the string.
console.log("16. trimStart():", `"${spaced.trimStart()}"`);
// Output: 16. trimStart(): "hello world   "

// ==========================================
// 17. String trimEnd()
// ==========================================
// Removes whitespace only from the end (right side) of the string.
console.log("17. trimEnd():", `"${spaced.trimEnd()}"`);
// Output: 17. trimEnd(): "   hello world"

// ==========================================
// 18. String padStart()
// ==========================================
// Pads the beginning with another string until the total length is reached.
let numStr = "5";
console.log("18. padStart(3, '0'):", numStr.padStart(3, "0"));
// Output: 18. padStart(3, '0'): 005

// ==========================================
// 19. String padEnd()
// ==========================================
// Pads the end with another string until the total length is reached.
console.log("19. padEnd(4, '.'):", "Hi".padEnd(4, "."));
// Output: 19. padEnd(4, '.'): Hi..

// ==========================================
// 20. String repeat()
// ==========================================
// Returns a new string made by repeating the original string a given number of times.
console.log("20. repeat(3):", "Ha".repeat(3));
// Output: 20. repeat(3): HaHaHa

// ==========================================
// 21. String replace()
// ==========================================
// Replaces the FIRST match of a search value (string or regex) with a new value.
let fruitText = "apple, banana, apple";
console.log("21. replace():", fruitText.replace("apple", "mango"));
// Output: 21. replace(): mango, banana, apple

// ==========================================
// 22. String replaceAll()
// ==========================================
// Replaces ALL matches of a search value with a new value.
console.log("22. replaceAll():", fruitText.replaceAll("apple", "mango"));
// Output: 22. replaceAll(): mango, banana, mango

// ==========================================
// 23. String split()
// ==========================================
// Splits a string into an array of substrings using a separator.
let csv = "red,green,blue";
console.log("23. split(','):", csv.split(","));
// Output: 23. split(','): [ 'red', 'green', 'blue' ]

// ==========================================
// 24. String includes()
// ==========================================
// Checks if a string contains a specified substring. Returns true or false.
console.log("24. includes('World'):", text.includes("World"));
// Output: 24. includes('World'): true

// ==========================================
// 25. String startsWith()
// ==========================================
// Checks if a string starts with a specified substring. Returns true or false.
console.log("25. startsWith('Hello'):", text.startsWith("Hello"));
// Output: 25. startsWith('Hello'): true

// ==========================================
// 26. String endsWith()
// ==========================================
// Checks if a string ends with a specified substring. Returns true or false.
console.log("26. endsWith('world'):", text.endsWith("world"));
// Output: 26. endsWith('world'): true

// ==========================================
// 27. String indexOf()
// ==========================================
// Returns the index of the first occurrence of a specified substring, or -1 if not found.
console.log("27. indexOf('World'):", text.indexOf("World"));
// Output: 27. indexOf('World'): 7

// ==========================================
// 28. String lastIndexOf()
// ==========================================
// Returns the index of the last occurrence of a specified substring, or -1 if not found.
console.log("28. lastIndexOf('o'):", text.lastIndexOf("o"));
// Output: 28. lastIndexOf('o'): 8

// ==========================================
// 29. String search()
// ==========================================
// Searches for a match using a regular expression and returns the index of the match, or -1 if not found.
console.log("29. search(/World/):", text.search(/World/));
// Output: 29. search(/World/): 7

// ==========================================
// 30. String match()
// ==========================================
// Returns an array of matches for a regular expression, or null if no match is found.
let regex = /o/g;
console.log("30. match(/o/g):", text.match(regex));
// Output: 30. match(/o/g): [ 'o', 'o' ]
 
// These are some of the most commonly used string methods in JavaScript. Each method serves a specific purpose and can be very useful for manipulating and working with strings in your code.