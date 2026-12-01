// alert("hello")


            // IF…ELSE & ELSE IF STATEMENT,
            //  TESTING SET OF CONDITIONS

//  question no1

// var input = prompt("Enter a character:");
// var ascii = input.charCodeAt(0);

// if (ascii >= 48 && ascii <= 57) {
//     alert("It is a number");
// }
// else if (ascii >= 65 && ascii <= 90) {
//     alert("It is an uppercase letter");
// }
// else if (ascii >= 97 && ascii <= 122) {
//     alert("It is a lowercase letter");
// }
// else {
//     alert("Invalid input");
// }

// question 2

var a = +prompt("Enter first number:");
var b = +prompt("Enter second number:");

if (a > b) {
    alert(a + " is larger");
}
else if (b > a) {
    alert(b + " is larger");
}
else {
    alert("Both numbers are equal");
}

// Question 3

// var num = +prompt("Enter a number:");

// if (num > 0) {
//     alert("Positive number");
// }
// else if (num < 0) {
//     alert("Negative number");
// }
// else {
//     alert("Zero");
// }

// Question 4

// var ch = prompt("Enter a single character:");

// if (ch === "a" || ch=== "e" || ch === "i" || ch === "o" || ch === "u" || ch === "A" || ch === "E" || ch === "I" || ch === "O" || ch === "U") {
//     alert("true");
// }
// else {
//     alert("false");
// }

// question 5

// var pass = "pakistan123";
// var userPass = prompt("Enter your password:");

// if (userPass === "") {
//     alert("Please enter your password");
// }
// else if (userPass === pass) {
//     alert("Correct! The password you entered matches the original password");
// }
// else {
//     alert("Incorrect password");
// }

// Question 6
// var greeting;
// var hour = 13;

// if (hour < 18) {
//     greeting = "Good day";
// }
// else {
//     greeting = "Good evening";
// }

// Question 7

// var time = +prompt("Enter time in 24 hours format (e.g. 1900):");

// if (time >= 0000 && time < 1200) {
//     alert("Good morning!");
// }
// else if (time >= 1200 && time < 1700) {
//     alert("Good afternoon!");
// }
// else if (time >= 1700 && time < 2100) {
//     alert("Good evening!");
// }
// else if (time >= 2100 && time <= 2359) {
//     alert("Good night!");
// }
// else {
//     alert("Wrong time");
// }