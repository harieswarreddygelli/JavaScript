function Car(){
    const car = "Thar";
    console.log(car); // This will log "Thar" to the console
}

Car(); // This will call the Car function and log "Thar" to the console

console.log(car); // This will throw a ReferenceError because 'car' is not defined in the global scope