// ============================================
// JavaScript String Methods — ICE Prince
// Kode 10x | Backend Dev in Training
// ============================================

let name = "Chigozie Emmanuel"
let school = "Kode 10x"
let greeting = "   Hello JavaScript!   "
let course = "I am learning Python"
let sentence = "JavaScript is the language of the web"

// ------------------------------------------
// 1. LENGTH — how many characters?
// ------------------------------------------
console.log("=== .length ===")
console.log(name.length)           // 17
console.log(school.length)         // 8

// ------------------------------------------
// 2. toUpperCase() / toLowerCase()
// ------------------------------------------
console.log("=== case methods ===")
console.log(name.toUpperCase())    // CHIGOZIE EMMANUEL
console.log(name.toLowerCase())    // chigozie emmanuel

// ------------------------------------------
// 3. trim() — removes extra spaces
// ------------------------------------------
console.log("=== .trim() ===")
console.log(greeting)              //    Hello JavaScript!   
console.log(greeting.trim())       // Hello JavaScript!

// ------------------------------------------
// 4. includes() — does it contain this?
// ------------------------------------------
console.log("=== .includes() ===")
console.log(name.includes("Chigozie"))  // true
console.log(name.includes("chigozie"))  // false — case sensitive!
console.log(school.includes("Kode"))    // true
console.log(school.includes("kode"))    // false

// ------------------------------------------
// 5. replace() — swap one word for another
// ------------------------------------------
console.log("=== .replace() ===")
console.log(course.replace("Python", "JavaScript"))
// "I am learning JavaScript"

// ------------------------------------------
// 6. split() — break string into array
// ------------------------------------------
console.log("=== .split() ===")
console.log(sentence.split(" "))
// ["JavaScript", "is", "the", "language", "of", "the", "web"]

console.log("Kode,10x,Lagos".split(","))
// ["Kode", "10x", "Lagos"]

// ------------------------------------------
// BONUS — Template Literals (the clean way)
// ------------------------------------------
console.log("=== Template Literals ===")
let age = 21
let city = "Lagos"
console.log(`My name is ${name}. I am ${age} and I live in ${city}.`)
// My name is Chigozie Emmanuel. I am 21 and I live in Lagos.