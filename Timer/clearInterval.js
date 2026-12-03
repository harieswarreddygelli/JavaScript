// clearInterval prevents a function from being executed repeatedly at specified intervals. It takes one argument: the interval ID returned by setInterval(). When clearInterval() is called with the interval ID, it stops the repeated execution of the function.

// Example usage of clearInterval:

function greet() {
  console.log("Hello, world!");
}

// Store the interval ID in a variable
const intervalId = setInterval(greet, 2000);

// After 10 seconds, clear the interval to stop the repeated execution
setTimeout(function() {
  clearInterval(intervalId);
  console.log("Interval cleared, no more greetings.");
}, 10000);
