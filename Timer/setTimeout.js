// setTimeout is a function that allows you to execute a function after a specified delay in milliseconds. It takes two arguments: the function to be executed and the delay time in milliseconds.
// The function will be executed once after the specified delay. If you want to execute a function repeatedly at a specified interval, you can use setInterval instead.

// Example usage of setTimeout:
function greet() {
    console.log("Hello, world!");
}   

// Set a timeout to call the greet function after 2000 milliseconds (2 seconds)
setTimeout(greet, 2000);

// Calling setTimeout() does not pause JavaScript.

// JavaScript immediately continues with the next statement.

// Example
myDisplayer("Start");

setTimeout(function() {myDisplayer("Timer")}, 3000);

myDisplayer("End");
// Output:
// Start
// End
// Timer (after 3 seconds)