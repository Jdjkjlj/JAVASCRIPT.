const prompt = require("prompt-sync")({ sigint: true });
// //syntax
// // if (condition) {
// //     // this part of code runs for truthy condition
// // }
// // if (condition) {
// //     // this part of code runs for truthy condition
// //     } 
// //     if (condition) {
// //     // this part of code runs for truthy condition
// //     } 
// //     if (condition) {
// //     // this part of code runs for truthy condition
// //     }
// //     if (condition) {
// //     // this part of code runs for truthy condition
// //     }
// //     if (condition) {
// //     // this part of code runs for truthy condition
// //     }
// //     if (condition) {
// //     // this part of code runs for truthy condition
// //     }
// //     if (condition) {
// //     // this part of code runs for truthy condition
// //     }
// //     if (condition) {
// //     // this part of code runs for truthy condition
// //     }
// //     if (condition) {
// //     // this part of code runs for truthy condition
// //     }
//     let num = 3
//     if (num > 4) {
//         console.log(`${num} is a positive number`)
//     }

//     let firstName = "Chigozie"
//     let secondName = "Emmanuel"
    
//     let text = `Welcome ${firstName}, ${secondName}!`;

//     console.log(text)

//     // syntax
//     // if (condition) {
//     //     // this part of code runs for truthy condition
//     // } else {
//     //     // this part of code runs for false condition
//     // }

//     // if (condition) {
//     //     // this part of code runs for truthy condition
//     // } else {
//     //     // this part of code runs for false condition
//     // }
//     // if (condition) {
//     //     // this part of code runs for truthy condition
//     // } else {
//     //     // this part of code runs for false condition
//     // }
//     // if (condition) {
//     //     // this part of code runs for truthy condition
//     // } else {
//     //     // this part of code runs for false condition
//     // }
//     // if (condition) {
//     //     // this part of code runs for truthy condition
//     // } else {
//     //     // this part of code runs for false condition
//     // }

//     let nub = 3
//     if (nub > 4) {
//         console.log(`${nub} is a positive number`)
//     } else {
//         console.log(`${nub} is a negative number`)
//     }

//     let isRaining = true
//     if (isRaining) {
//         console.log(`You need a rain coat`)
//     } else {
//         console.log(`No need for a rain coat.`);
//     }

//     let age = 20
// if (age <= 18)
//     console.log(`${age}You are not eligible to vote`);
// else {
//     console.log(`${age}You are eligible to vote`);
    
// }
// // syntax
// // if (condition) {
// //     // code
// //     } else if (condition) {
// //     // code
// //     } else {
// //         // code
// //     }   
// // syntax
// // if (condition) {
// //     // code
// //     } else if (condition) {
// //         // code
// //     } else {
// //         // code
// //     }

// //     if (condition) {
// //         // code
// //     } else if (condition) {
// //         // code
// //     } else {
// //         // code
// //     }
// //     if (condition) {
// //         // code
// //     } else if (condition) {
// //         // code
// //     } else {
// //         // code
// //     }
// //     if (condition) {
// //         // code
// //     } else if (condition) {
// //         // code
// //     } else {
// //         // code
// //     }
// //     if (condition) {
// //         // code
// //     } else if (condition) {
// //         // code
// //     } else {
// //         // code
// //     }

// //Assignment
// let a = "Emmanuel"
// if (a > 0) {
//   console.log(`${a} is a positive number`)
// } else if (a < 0) {
//   console.log(`${a} is a negative number`)
// } else if (a == 0) {
//   console.log(`${a} is zero`)
// } else {
//   console.log(`${a} is not a number`)
// }

// let EnterAge= 30
// if (EnterAge >= 18) {
//   console.log(`You are old enough to drive`)
// } else {
//     console.log(`You are left with ${18 - EnterAge} years to drive`)
// }   

// let myAge = 15
// if (myAge >= 18) {
//     console.log(`You are old enough to drive`)
// } else {
//     console.log(`You are left with ${18 - myAge} years to drive`)
    
// }

// let Emmanuel = 20
// let Gideon = 25
// if (Emmanuel >= Gideon) {
//     console.log(`Emmanuel is older than Gideon`)
// } else {
//     console.log(`Emmanuel is older than Gideon`)
// }

// ============================================
// JavaScript Conditionals — ICE Prince
// Kode 10x | Day 4
// ============================================

// ---- 1. IF — only runs when true ----
// let isRaining = true

// if (isRaining) {
//   console.log("Carry your umbrella!")
// }

// // ---- 2. IF ELSE — covers both cases ----
// let age = 20

// if (age >= 18) {
//   console.log("You can vote")
// } else {
//   console.log("Too young to vote")
// }

// // ---- 3. ELSE IF — multiple conditions ----
// let score = 75

// if (score >= 70) {
//   console.log("Distinction")
// } else if (score >= 50) {
//   console.log("Pass")
// } else {
//   console.log("Fail — try again")
// }

// // Exercise 2 - Who is older
// let myAge = 21
// let yourAge = 30

// if (myAge > yourAge) {
//   console.log(("You are" + myAge - yourAge) + "years older than me")
// } else if (myAge < yourAge) {
//   console.log("I am" + (yourAge - myAge) + "years older than you")
// } else {
//   console.log("We are the same age!")
// }

// //Exercise 1 - Driving Age Check
// let age = 15

// if (age >= 18) {
//   console.log("You are old enough to drive")

// }else {
//   console.log("You are left with " + (18 - age) + "years to drive")
// }



// let input = prompt("Enter your grade: ")
// let grade = parseInt(input)
// if (grade >= 80 && grade <= 100) 
//   console.log(`A`)
//  else if (grade >= 70 && grade <= 79) 
//   console.log(`B`)
//  else if (grade >= 60 && grade <= 69)
//   console.log(`C`)
//  else if (grade >= 50 && grade <= 59) 
//   console.log(`D`)
//  else if (grade < 49) 
//   console.log(`F`) 
// else 
//   console.log ()


// // Exercise 1 - Driving Age Check
// let age = 17

// if (age>=18){

// console.log(`You are old enough to drive`);

// } else {
//   console.log(`You are left with ${18 - age} years left to drive`);
  
// }

//   age >= 18 ? console.log(`You are old enough to drive`) : console.log(`You are left with ${18 - age} years left to drive`);


// // Exercise 2 - Who is older
// let Emmanuel = 20
// let Victor = 25
// if (Emmanuel > Victor){
//   console.log(`I am ${Emmanuel - Victor} years older than you`);
  
// } else {
//   console.log(`You are ${Victor - Emmanuel} years older than me`)
// }

// Emmanuel > Victor ? console.log(`I am ${Emmanuel - Victor} years older than you`) : console.log(`You are ${Victor - Emmanuel} years older than me`);


// // Exercise 3 - Greater than less than
// let a = 4
// let b = 3
// if (a > b){
//   console.log(`${a} is greater than ${b}`);
  
// } else {
//   console.log(`${a} is less than ${b}`);
  
// }

// a > b ? console.log(`${a} is greater than ${b}`) : console.log(`${a} is less than ${b}`);


// // Exercise 4 - Even and odd number modulus
// let num = 2
// if (num % 2 === 0){
//   console.log(`${num} is an even number.`);
  
// } else {
//   console.log(`${num} is an odd number.`);
  
// }

// num % 2 === 0 ? console.log(`${num} is an even number.`) : console.log(`${num} is an odd number.`);


// switch(caseValue){
//   case 1:
//     // code
//     break
//     case 2:
//     // code
//     break
//     case 3:
//     // code
//     break
//     default:
//       // code
// }
// switch(caseValue){
//   case 1:
//     // code
//     break
//      case 2:
//     // code
//     break
//      case 3:
//     // code
//     break
//     default:
//       // code
// }
// switch(caseValue){
//    case 1:
//     // code
//     break
//      case 2:
//     // code
//     break
//     case 3:
//       // code
//       break
//       default:
//         // code
// }
// switch(caseValue){
//    case 1:
//     // code
//     break
//      case 1:
//     // code
//     break
//     default:
//       // code
// }
// switch(caseValue){
//    case 1:
//     // code
//     break
//      case 2:
//     // code
//     break
//     case 3:
//       // code
//       break
//       default:
//         // code
// }

// let weather = `cloudy`
// switch(weather){
//   case `rainy`:
//   console.log(`you need a rain coat`)
  
//   case `cloudy`:
//     console.log(`it might be cold, you need a jacket`)
    
//     case `sunny`:
//       console.log(`Go out freely`);
//       break
      
//       default:
//         console.log(`No need for rain coat`)
    
// }

// let inp = prompt("Enter your score:")
// let score = Number(inp)
let score = 69
switch (true) {
  case score >= 80 && score <= 100:
    console.log("A")
    break;
  case score >= 70 && score <= 79:
    console.log("B")
    break;
    case score >= 60 && score <= 69:
      console.log("C");
      break;
    case score >= 50 && score <= 59:
      console.log("D");
      break
    case score < 49:
        console.log("F");
        break
  default:
    console.log("you did not write the exam");
    
}



let day = "friDay"

day = day.toLowerCase()
Day = day.charAt(0).toUpperCase() + day.slice(1)

switch (day) {
  case "saturday":
  case "sunday":
    console.log(`${Day} is a weekend.`);
    break;
  case "monday":
  case "tuesday":
    case "wednesday":
  case "thursday":
  case "friday":
    console.log(`${Day} is a working day.`);
    break;
  default:
    console.log(`${Day} is not a valid day`);
}
