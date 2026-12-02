// ==========================================
// 1. String indexOf()
// ==========================================
// Returns the index of the FIRST occurrence of a substring, or -1 if not found.
let sentence = "JavaScript is fun and JavaScript is powerful.";
console.log("1. indexOf('JavaScript'):", sentence.indexOf("JavaScript"));
// Output: 1. indexOf('JavaScript'): 0
console.log("1. indexOf('JavaScript', 5):", sentence.indexOf("JavaScript", 5));
// Output: 1. indexOf('JavaScript', 5): 22 (starts searching at index 5)
console.log("1. indexOf('Python'):", sentence.indexOf("Python"));
// Output: 1. indexOf('Python'): -1

// ==========================================
// 2. String lastIndexOf()
// ==========================================
// Returns the index of the LAST occurrence of a substring, or -1 if not found.
console.log("2. lastIndexOf('JavaScript'):", sentence.lastIndexOf("JavaScript"));
// Output: 2. lastIndexOf('JavaScript'): 22
console.log("2. lastIndexOf('is', 15):", sentence.lastIndexOf("is", 15));
// Output: 2. lastIndexOf('is', 15): 11 (searches backward from index 15)

// ==========================================
// 3. String search()
// ==========================================
// Searches a string for a string or regular expression (regex) and returns the first match index, or -1.
let mixed = "Order #409 received today.";
console.log("3. search(/#\\d+/):", mixed.search(/#\d+/));
// Output: 3. search(/#\d+/): 6 (finds '#409' starting at index 6)
console.log("3. search('cancelled'):", mixed.search("cancelled"));
// Output: 3. search('cancelled'): -1

// ==========================================
// 4. String match()
// ==========================================
// Returns an array of matches (with details if no 'g' flag, or all matches if 'g' flag is used), or null.
let text = "The rain in SPAIN stays mainly in the plain";
console.log("4. match(/ain/):", text.match(/ain/));
// Output: 4. match(/ain/): [ 'ain', index: 5, input: 'The rain in SPAIN stays mainly in the plain', groups: undefined ]
console.log("4. match(/ain/g):", text.match(/ain/g));
// Output: 4. match(/ain/g): [ 'ain', 'ain', 'ain' ] (case-sensitive 'g' global match)

// ==========================================
// 5. String matchAll()
// ==========================================
// Returns an iterator of all regex matches (requires the 'g' flag); convert to an array with Array.from().
let matches = Array.from(text.matchAll(/ain/gi));
console.log("5. matchAll(/ain/gi) count:", matches.length);
// Output: 5. matchAll(/ain/gi) count: 4 (matches 'ain' in rain, 'AIN' in SPAIN, 'ain' in mainly, 'ain' in plain)
console.log("5. matchAll() first match:", matches[0][0], "at index", matches[0].index);
// Output: 5. matchAll() first match: ain at index 5

// ==========================================
// 6. String includes()
// ==========================================
// Returns true if the substring is found (case-sensitive), otherwise false.
let greeting = "Welcome to learning JavaScript!";
console.log("6. includes('JavaScript'):", greeting.includes("JavaScript"));
// Output: 6. includes('JavaScript'): true
console.log("6. includes('javascript'):", greeting.includes("javascript"));
// Output: 6. includes('javascript'): false
console.log("6. includes('Welcome', 1):", greeting.includes("Welcome", 1));
// Output: 6. includes('Welcome', 1): false (starts checking from index 1)

// ==========================================
// 7. String startsWith()
// ==========================================
// Returns true if the string begins with the specified substring (case-sensitive).
console.log("7. startsWith('Welcome'):", greeting.startsWith("Welcome"));
// Output: 7. startsWith('Welcome'): true
console.log("7. startsWith('learning', 11):", greeting.startsWith("learning", 11));
// Output: 7. startsWith('learning', 11): true (checks starting at index 11)

// ==========================================
// 8. String endsWith()
// ==========================================
// Returns true if the string ends with the specified substring (case-sensitive).
console.log("8. endsWith('JavaScript!'):", greeting.endsWith("JavaScript!"));
// Output: 8. endsWith('JavaScript!'): true
console.log("8. endsWith('to', 10):", greeting.endsWith("to", 10));
// Output: 8. endsWith('to', 10): true (treats the first 10 characters 'Welcome to' as the string end)