let age=20;

switch (age) {
    case age < 18:
        console.log("You are a minor");
        break;
    case age > 18:
        console.log("You are an adult");
        break;
    case age>  60:
        console.log("You are a senior citizen");
        break;
    default:
        console.log("Invalid age");
}