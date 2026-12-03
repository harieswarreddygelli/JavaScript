// setInterval helps you execute a function repeatedly at specified intervals (in milliseconds). It takes two arguments: the function to be executed and the interval time in milliseconds. The function will continue to execute until clearInterval() is called.

// Example usage of setInterval:
function greet() {
    console.log("Hello, world!");
}

// Set an interval to call the greet function every 2000 milliseconds (2 seconds)
let intervalId = setInterval(greet, 2000);  

// it will keep printing "Hello, world!" every 2 seconds until clearInterval is called.