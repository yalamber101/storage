// let firstName = "tom holand";
// let age = 20;
// // no return and no parameter
// function display() {
//   console.log("yalamber");
// }
// display();
// // no return but parameter
// function display2(name, age) {
//   console.log(`my name is ${name} and my age is ${age}`);
// }
// display2(firstName, age);
// // no parmeter but return type
// function display3() {
//   let firstName = "tom";
//   let lastName = "holand";
//   return firstName + " " + lastName;
// }
// let fullName = display3() + " " + firstName;

// console.log(fullName);
// // parmeter with return
// function display4(name, dob) {
//   return `i am ${name} and i am born in ${dob} `;
// }
// let bio1 = display4("krishna chaudhary", 2055);
// let bio2 = display4("paulo pikashow", 2055);
// console.log(bio2);
// console.log(bio1);

// Question:
// Write a named function called `multiply` that takes two parameters and returns their product.
// Call the function with values 6 and 7.
function muntiply(a, b) {
  let multi = a * b;
  console.log(`the multipication of ${a} and ${b} = ${multi}`);
}
muntiply(20, 30);

// Question:
// Create an anonymous function that calculates the square of a number and assign it to a variable called `square`.
// // Use it to find the square of 9.
let num = 40;
function square() {
  let squa = num * num;
  console.log(`The square of ${num} = ${squa}`);
}
square();

// // Question:
// Write an arrow function `greet` that takes a name and returns `"Hello, [name]!"`.
// Use it to greet a user named "Sita".
function greet(name) {
  console.log(`hello ${name}`);
}
greet("dimond kc");
// Question:
// Write a function `processUserInput` that takes a callback function.
// // Inside it, ask for a name (use prompt or just define a name), and then pass the name to the callback.

// function processUserInput(callback) {
//   let name = "Ram"; // simulate user input
//   callback(name);
// }

// Use it with a callback that logs: "Welcome, [name]!"
