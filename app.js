console.log("Here comes trouble");
alert("uh-no!");

const currentTime = new Date().toLocaleTimeString();
console.log(`App started at: ${currentTime}`)

function sayHello() {
    console.log("Hello from the rebase!");
}
sayHello();

// FEATURE BRANCH CHANGES:
const FEATURE_NAME = "awesome-feature";
let counter = 0;

function incrementCounter() {
    counter++;
    console.log(`Counter: ${counter}`);
}