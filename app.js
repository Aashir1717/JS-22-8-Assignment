// // // Question no:01

// // // Ask the user to enter their age
// let age = prompt("Enter your age:");

// // Convert input to number
// age = Number(age);

// // // // Check the category
// if (age < 13) {
//     // alert("Child");
// console.log("Child")
// } else if (age >= 13 && age <= 19) {
//     // alert("Teenager");
// console.log("Teenager")
// } else {
//     // alert("Adult");
// console.log("Adult")
// }

// // // Question no:02

// //  // Ask user for a number
    // let num = prompt("Enter a number:");

   // Convert input to a number
    // num = Number(num);

//     // Check divisibility
    // if (num % 2 === 0 && num % 3 === 0) {
    //   alert("Divisible by both");
    // console.log("Divisible by both")    
    // } else {
    //   alert("Not divisible by both");
    // console.log("Not divisible by both")    
    // }

// // // Question no:03

// // // Ask user for password
    // let password = prompt("Enter your password:");

// //     // Check if it matches
    // if (password === "saylani123") {
    //   alert("Access Granted");
    //   console.log("Access Granted")
    // } 
    // else {
    //   alert("Access Denied");
    //   console.log("Access Denied")
    // }

// //     // Question no:05

// //         // Ask the user to enter two numbers
    // let num1 = Number(prompt("Enter the first number:"));
    // let num2 = Number(prompt("Enter the second number:"));

//    // Compare using if...else
    // if (num1 > num2) {
    //   alert("The larger number is: " + num1);
        //   console.log("The larger number is: " + num1)    

    // } else if (num2 > num1) {
    //   alert("The larger number is: " + num2);
            // console.log("The larger number is: " + num2)    

    // } else {
    //   alert("Both numbers are equal");
        // console.log("Both numbers are equal")
    // }

// //     // Question no:05

// //         // Create an array of 5 colors
    // let colors = ["Red", "Blue", "Green", "Yellow", "Purple"];

//     // Get first and last color
    // let firstColor = colors[0];
    // let lastColor = colors[colors.length - 1];

// //     // Display in an alert
    // alert("First Color: " + firstColor + "\nLast Color: " + lastColor);
    // console.log("First Color: " + firstColor + "\nLast Color: " + lastColor)

// //     // Question no:06

//     // Create an array with 3 fruits
    // let fruits = ["Apple", "Banana", "Mango"];

    // Add one more fruit at the end using push()
    // fruits.push("Orange");

    // Show the new array in console
    // console.log(fruits);

// //     // Question no:07

// // Create an array of city names
    // let cities = ["Karachi", "Lahore", "Islamabad", "Quetta", "Peshawar"];

//     // Remove the first element using shift()
    // cities.shift();

//     // Print the updated array in console
    // console.log(cities);

//     // Question no:08

//         // Create an array of numbers
    // let number = [10, 20, 30, 40, 50];

//    // Remove the middle number (30 is at index 2)
  //  number.splice(2, 1)

//     // Display the updated array in console
    // console.log(number);

//     // Question no:09

//        // Create an array
    // let numbers = [100, 200, 300, 400, 500];

//     // Use slice(1, 4) → gets elements from index 1 to 3
    // let result = numbers.slice(1, 4);

//     // Show result in console
    // console.log(result)

//     // Question no:10

//      // Ask the user to enter 3 subjects' marks
    // let marks = [];
    // marks[0] = Number(prompt("Enter marks for Subject 1:"));
    // marks[1] = Number(prompt("Enter marks for Subject 2:"));
    // marks[2] = Number(prompt("Enter marks for Subject 3:"));

//     // Calculate total
    // let total = marks[0] + marks[1] + marks[2];

//     // Calculate average
    // let average = total / marks.length;

//     // Display result
    // alert("Marks: " + marks.join(", ") +
        //   "\nTotal: " + total +
        //   "\nAverage: " + average);
        // console.log("Marks: " + marks.join(", ") +
        //   "\nTotal: " + total +
        //   "\nAverage: " + average);


//     // Question no:11

//     // Ask the user for month number
    // let month = Number(prompt("Enter month number (1-12):"));

//     // Check season
    // if (month === 12 || month === 1 || month === 2) {
    //   alert("Winter");
        // console.log("Winter")
    // } else if (month >= 3 && month <= 5) {
    //   alert("Spring");
        //   console.log("Spring")
    // } else if (month >= 6 && month <= 8) {
    //   alert("Summer");
        //   console.log("Summer")
    // } else if (month >= 9 && month <= 11) {
    //    alert("Autumn");
        //    console.log("Autumn")
    //  } else {
    //    alert("Invalid month number! Please enter between 1 and 12.");
            // console.log("Invalid month number! Please enter between 1 and 12.")
    // }

//     // Question no:12

// //  Loop from 2 to 20
    // for (let i = 2; i <= 20; i += 2) {
        // alert(i)
    //   console.log(i);
    // }

//     // Question no:13

//      // Create array
    // let names = ['Ali', 'Sara', 'Ahmed', 'Ayesha'];

//     // Loop through the array
    // for (let i = 0; i < names.length; i++) {
        // alert(names[i])
        // console.log(names[i]);
    // }

//     // Question no:14

        // Ask user for a number
    // let num = Number(prompt("Enter a number:"));

//     // Show multiplication table up to 10
    // let table = "";
    // for (let i = 1; i <= 10; i++) {
    //   table += num + " x " + i + " = " + (num * i) + "\n";
    // }

//     // Display the result
    // alert(table);
    //  console.log(table)


//     // Question no:15

// Create array
    // let numbers = [2, 4, 6, 8, 10];

    // Variable to store sum
    // let sum = 0;

    // Loop through the array and add each number
    // for (let i = 0; i < numbers.length; i++) {
    //   sum += numbers[i];
    // }

    // Print the result in console
    // alert("Sum of numbers:", sum)
    // console.log("Sum of numbers:", sum);

//     // Question no:16

   // Ask the user to enter a name
    // let name = prompt("Enter your name:");

    // Check if name is Alice or Bob
    // if ( name === "Alice"||  name === "Bob") {
    //   alert("Welcome......!");
            // console.log("Welcome......!")
    // } else {
    //   alert("You are not authorized.");
            // console.log("You are not authorized.")
    // }

//     // Question no:17

 // Ask user for a number
    // let num = Number(prompt("Enter a number:"));

    // Check with nested if
    // if (num > 0) {
    //   if (num % 2 === 0) {
        // alert("Positive Even");
            // console.log("Positive Even")
    // } else {
        // alert("Positive Odd");
            // console.log("Positive Odd")
    // }
    // } else {
    //   alert("Negative number");
            // console.log("Negative number")
    // }

    //     // Question no:18

     // Create array
    // let fruits = ['Apple', 'Banana', 'Cherry', 'Date', 'Elderberry'];

    // Insert 'Mango' at index 2
    // fruits.splice(2, 0, 'Mango');

    // // Show updated array in console
    // alert(fruits)
    // console.log(fruits);