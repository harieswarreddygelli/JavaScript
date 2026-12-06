function car() {
    const carModel = "Thar";
    let year = "2023";
    var carColor = "Red";
}

console.log(carModel); // This will throw a ReferenceError because 'carModel' is not defined in the global scope

console.log(carColor); // This will log "Red" to the console as var Escapes a Block Scope and is function scoped, so it is accessible outside the block but within the function. However, since we are trying to access it outside the function, it will throw a ReferenceError.