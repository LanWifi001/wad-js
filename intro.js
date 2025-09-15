// variable types: 
// var (global)
var name1 = "Dy";

// let (local)
let name2 = "Dylan";

// const (immutable, fixed, constant) also local
const name3 = "Lan";

console.log(name1, name2, name3, "\n");

// Template literals
console.log(`Good morning ${name1}\n`);

// Data types
const ex = "Hello"; // string
const ex2 = true; // true or false (boolean)
const ex3 = null; // null
const notEx = undefined; // or
let notEx2; // undefined
const num = 18; // int
const bigNum = 123456789123135243n // big int

// Coercion
const num1 = 1; // assignment of value or declaration of variable
const num2 = "1"; 
// loose coercion (not too strict)
const value = num1 == num2; // output true

// strict coercion
const value2 = num1 === num2; // output false
console.log(`Loose: ${value}, Strict: ${value2}\n`);

// Arithmetic Operators
// +, -, *, /, //, %

// Control Structures
// if-else statements
const score = 90;

if (score >= 90) {
    console.log("Grade A");
} else if (score >= 80 && score < 90) {
    console.log("Grade B");
} else {
    console.log("Bagsak");
}
// switch statements
let day = "Monday";
switch (day) {
    case "Monday":
        console.log("1st");
        break;
    case "Tuesday":
    case "Wednesday":
    case "Thursday":
    case "Friday":
    case "Saturday":
        console.log("Mid");
        break;
    case "Sunday":
        console.log("last");
}
//for loop
for (let i = 0; i <= 5; i++) { // start stop and step
    console.log(`for loop count: ${i}`);
}
// while loop
let sequence = 0;
while (sequence <= 5) {
    console.log(`while loop count: ${sequence}`);
    sequence++;
}
// do-while loop
let count = 5;
do {
    console.log("Doing...");
    count++;
} while (count <= 5);
// break
for (let i = 0; i <= 10; i++) { // start stop and step
    console.log(`for loop count: ${i}`);
    if (i === 6) {
        console.log("Stop na!");
        break;
    }
}
// continue
for (let i = 0; i <= 10; i++) { // start stop and step
    if (i === 3) {
        console.log(`Skip ${i}`);
        continue;
    }
    console.log(`for loop count: ${i}`);
}
// for of (substitute to each)
const nums = [1, 2, 3, 4, 5];
for (const num of nums) {
    console.log(`Numbers: ${num}`)
}
console.log()
// for in (great for keys) ":" is for pairing of objects
const student = { // the keys become a string like student["id"]
    id: 123,
    name: "Dy",
    course: "BSIS"
};

for (const key in student) {
    console.log(`${key}: ${student[key]}`);
}
console.log()

// Functions and Scope
function greet(user) { // instead def in python in js uses function, in the greet(user) -> this is where the parameter is
    console.log(`Good Morning ${user}`);
}
greet("Dy") // here is the arguments
greet(123)
// default values to parameters
function greet(user = "User") { // with default parameter
    console.log(`Good Morning ${user}`);
}
greet()
// functions with arithmetic
function sum(num1, num2) {
    let sum = num1 + num2;
    return sum; // returns this
}
console.log(sum(5, 6));

// Latest js syntax (spread operator)
function list(...nums) {
    // scoping - variables inside the functions are only accessible within the function whether let, const, nor var 
    console.log(nums);
}
list(1, 2, 3, 4);
console.log();

// Objects (key value pair data type)
const student2 = { 
    id: 123,
    name: "Dy",
    course: "BSIS",
    greet() {
        console.log(`Hello ${this.name}`) // this. means you get inside the object
    },
    arr: [1, 2, 3]
};
console.log(student2.id); // or
// console.log(student["id"]);
console.log(student2.arr); // you can use indexing too

function print(something = "") {
    console.log(something);
}
print("yes");