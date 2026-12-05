const user={
    name:"John",        // key = name : value = "John"
    age:30,
    city:"New York",
    "Blood Group":"O+" // quotes needed for keys with hyphens or spaces
};

// Object literal syntax to create an object
 
const person = {};

// Adding properties to the object
person.name = "Alice";
person.age = 25;
person.city = "Los Angeles";

// Dynamically adding properties to the object
const Name="Bob";
const Age=35;
const Person = {
    [Name]:Name,
    [Age]:Age
};
