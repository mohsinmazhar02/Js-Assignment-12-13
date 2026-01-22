// ASSIGNMENT 12-13

// QUESTION 1

// var input = prompt("Enter a single character:");

// if (input >= "0" && input <= "9") {
//   alert("The input is a number.");
// } else if (input >= "A" && input <= "Z") {
//   alert("The input is an uppercase letter.");
// } else if (input >= "a" && input <= "z") {
//   alert("The input is a lowercase letter.");
// } else {
//   alert("The input is neither a number nor an English letter.");
// }

//QUESTION 2

// var int1 = prompt("Enter 1st integer");
// var int2 = prompt("Enter 2nd integer");

// if (int1 > int2) {
//   alert(int1);
// } else if (int2 > int1) {
//   alert(int2);
// } else if (int1 == int2) {
//   alert("Both Integers Are Equal");
// }

//QUESTION 3

// var num = prompt("Enter A Number");

// if (num > 0) {
//   alert("The Number Is Positive");
// } else if (num < 0) {
//   alert("The Number Is Negative");
// } else {
//   alert("The Number Is Zero");
// }

//QUESTION 4

// var char = prompt("Enter a single character:");

// if (
//   char === "a" ||
//   char === "e" ||
//   char === "i" ||
//   char === "o" ||
//   char === "u" ||
//   char === "A" ||
//   char === "E" ||
//   char === "I" ||
//   char === "O" ||
//   char === "U"
// ) {
//   alert(true);
// } else {
//   alert(false);
// }

//QUESTION 5

// var correctPassword = "mySecret123";

// var userPassword = prompt("Enter your password:");

// if (userPassword === "") {
//   alert("Please enter your password");
// } else if (userPassword === correctPassword) {
//   alert("Correct! The password you entered matches the original password");
// } else {
//   alert("Incorrect password");
// }

//QUESTION 6 (Fix The Statement)

// var greeting = "";
// var hour = prompt("Enter Current time(Hour)");
// if (hour < 18) {
//   greeting = "Good day";
// } else {
//   greeting = "Good evening";
// }
// alert(greeting);

//QUESTION 7

// var time = prompt("Enter time in 24-hour format (e.g., 1900):");

// if (time >= "0000" && time < "1200") {
//   alert("Good morning!");
// } else if (time >= "1200" && time < "1700") {
//   alert("Good afternoon!");
// } else if (time >= "1700" && time < "2100") {
//   alert("Good evening!");
// } else if (time >= "2100" && time <= "2359") {
//   alert("Good night!");
// } else {
//   alert("Invalid time format. Please enter a time between 0000 and 2359.");
// }
