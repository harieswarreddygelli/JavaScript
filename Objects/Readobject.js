const Details ={
    name:"John",
    age:30,
    city:"New York"
};

console.log(Details.name); // Accessing property using dot notation // John

console.log(Details["blood-group"]); // undefined (not set yet)

const cit="city";
console.log(Details[cit]); // Accessing property using bracket notation // New York

console.log(Details["age"]); // Accessing property using bracket notation // 30
