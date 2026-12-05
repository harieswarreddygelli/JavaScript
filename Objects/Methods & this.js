// The 'this' keyword refers to the object that is currently executing the code. In the context of an object method, 'this' refers to the object itself.

// Example of using 'this' in an object method:

const Student = {
    name: "John",
    age: 20,
    city: "New York",
    function() {
        console.log("Hello, my name is " + this.name);
    }
};

Student.function() // Hello, my name is John

const Details = {
    name: "Alice",
    age: 25,
    city: "Los Angeles",
    greet: function() {
        console.log("Hello, my name is " + this.name+ " and I am " + this.age + " years old.");
    }
};

Details.greet(); // Hello, my name is Alice and I am 25 years old.