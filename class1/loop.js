// // 👉 Write a for loop to print numbers from 1 to 10.
// for (let i = 0; i <= 10; i++) {
//   console.log(i);
// }
// // 👉 Write a for loop to print even numbers from 2 to 20.
// // let nub = 10;
// // for (let i = 0; i < 20; i++) {
// //   if (nub % 2 === 0) {
// //     console.log(`${nub} is a even number`);
// //   } else {
// //     console.log(`${nub} is not a even number`);
// //   }
// // }
// let num = [5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55, 60];
// for (let i = 0; i < num.length; i++) {
//   //   console.log(num[i]);
//   if (num[i] % 2 === 0) {
//     console.log(`${num[i]} is a even number`);
//   } else {
//     console.log(`${num[i]} is a odd number`);
//   }
// }
// //  Write a for loop to find the sum of numbers from 1 to 100.
// let car = {
//   brand: "Toyota",
//   model: "Corolla",
//   year: 2020,
// };
// let bio = Object.keys(car);
// console.log(bio);

// let i = 0;
// do {
//   let key = bio[i];
//   console.log(car[key]);

//   i++;
// } while (i < bio.length);
// let num = [];
// let i = 1;
// do {
//   console.log(i);
//   num.push(i);
//   if (i % 3 === 0) {
//     console.log(`${i} is divide by 3`);
//   } else if (i % 5 === 0 && i % 3 === 0) {
//     console.log(`${i} is divide by 5`);
//   } else if (i % 5 === 0) {
//     console.log(`${i} is divide by 5`);
//   }
//   i++;
// } while (i <= 100);
// console.log(num);

// let i = 1;
// do {
//   //   console.log(i);
//   if (i % 5 === 0 && i % 3 === 0) {
//     console.log(`${i} is divide by 5 and 3`);
//   } else {
//     if (i % 3 === 0) {
//       console.log(`${i} is divide by 3`);
//     }
//     if (i % 5 === 0) {
//       console.log(`${i} is divide by 5`);
//     }
//   }

//   i++;
// } while (i <= 100);
//  For Loop Practice
// Print numbers from 1 to 100.

// Print all even numbers between 1 to 50.

// Print the multiplication table of 7.

// Print the sum of numbers from 1 to 10.

// Print all numbers from 1 to 100 that are divisible by both 3 and 5.

for (let i = 1; i <= 100; i++) {
  console.log(i);
}

for (let i = 1; i <= 50; i++) {
  if (i % 2 === 0) {
    console.log(i);
  }
}

let counter = 1;
for (let i = 1; i <= 70; i++) {
  if (i % 7 === 0) {
    console.log(`7*${counter}=${i}`);
    counter++;
  }
}

let add = 0;
for (let i = 1; i <= 50; i++) {
  add = add + i;
}
console.log(add);

for (let i = 0; i <= 100; i++) {
  if (i % 3 === 0 && i % 5 === 0) {
    console.log(`${i} is divide by 3 and 5`);
  }
}
//Print numbers from 100 to 1.

// Print all odd numbers between 1 to 30.

// Calculate the factorial of a number (e.g., 5! = 5 × 4 × 3 × 2 × 1).

// Count how many digits are in a number.
// Example: num = 12345 → Output: 5

// Find the sum of digits of a number.
// Example: num = 123 → Output: 1+2+3 = 6*//

let i = 100;
while (i > 0) {
  console.log(i);
  i--;
}
let firstName = "tom holand";
let age = 20;
// no return and no parameter
function display() {
  console.log("yalamber");
}
display();
// no return but parameter
function display2(name, age) {
  console.log(`my name is ${name} and my age is ${age}`);
}
display2(firstName, age);
// no parmeter but return type
function display3() {
  let firstName = "tom";
  let lastName = "holand";
  return firstName + " " + lastName;
}
let fullName = display3() + " " + firstName;

console.log(fullName);
// parmeter with return
function display4(name, dob) {
  return `i am ${name} and i am born in ${dob} `;
}
let bio1 = display4("krishna chaudhary", 2055);
let bio2 = display4("paulo pikashow", 2055);
console.log(bio2);
console.log(bio1);
