// Back-Ticks Syntax
// Template Strings use back-ticks (``) rather than the quotes ("") to define a string:

// Example
let text = `Hello World!`;
console.log(text); // Output: Hello World!

// Quotes Inside Strings
// Template Strings allow both single and double quotes inside a string:

// Example
let text2 = `He's often called "Johnny"`;
console.log(text2); // Output: He's often called "Johnny"
// Multi-line Strings
// Template Strings can contain multiple lines: 

// Example
let text3 = `This is a string
that spans multiple
lines.`;
console.log(text3); // Output: This is a string
                    //         that spans multiple
                    //         lines.

// String Interpolation
// Template Strings allow embedded expressions, which can be used for string interpolation:

// Example
let name = "John";
let age = 30;
let text4 = `My name is ${name} and I am ${age} years old.`;
console.log(text4); // Output: My name is John and I am 30 years old.   

// Expression Evaluation
// Template Strings can evaluate expressions inside the placeholders:

// Example
let a = 5;
let b = 10;
let text5 = `The sum of ${a} and ${b} is ${a + b}.`;
console.log(text5); // Output: The sum of 5 and 10 is 15.

//HTML Templates
// Template Strings can be used to create HTML templates:

// Example
let name2 = "Alice";
let htmlTemplate = `<div><h1>Hello, ${name2}!</h1>
<p>Welcome to our website.</p>
</div>`;

console.log(htmlTemplate);