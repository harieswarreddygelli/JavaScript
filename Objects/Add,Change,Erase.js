const Student = {
    name: "John",
    age: 20,
    city: "New York"
};

// Adding a new property to the object
Student.grade = "A"; // Adding a new property using dot notation    

Student["blood-group"] = "O+"; // Adding a new property using bracket notation

Student.age = 21; // Changing the value of an existing property

delete Student.city; // Deleting a property from the object