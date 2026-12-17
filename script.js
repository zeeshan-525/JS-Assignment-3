// ==========================================
// Step 2: Arithmetic Operators
// ==========================================
let a = 20;
let b = 6;

console.log("--- Arithmetic Operators ---");

// Addition (+): adds two numbers together
console.log("Addition (a + b):", a + b);

// Subtraction (-): subtracts the second number from the first
console.log("Subtraction (a - b):", a - b);

// Multiplication (*): multiplies two numbers
console.log("Multiplication (a * b):", a * b);

// Division (/): divides the first number by the second
console.log("Division (a / b):", a / b);

// Modulus (%): returns the remainder after division
console.log("Modulus (a % b):", a % b);

// ==========================================
// Step 3: Assignment Operators
// ==========================================
console.log("\n--- Assignment Operators ---");

// Assignment (=): assigns the initial value 10 to the variable
let value = 10;
console.log("Initial value (=):", value);

// Addition assignment (+=): adds 5 to value and updates it (value = value + 5)
value += 5;
console.log("After += 5:", value);

// Subtraction assignment (-=): subtracts 3 from value and updates it (value = value - 3)
value -= 3;
console.log("After -= 3:", value);

// Multiplication assignment (*=): multiplies value by 4 and updates it (value = value * 4)
value *= 4;
console.log("After *= 4:", value);

// Division assignment (/=): divides value by 2 and updates it (value = value / 2)
value /= 2;
console.log("After /= 2:", value);

// ==========================================
// Step 4: Comparison Operators
// ==========================================
let x = 15;
let y = 10;

console.log("\n--- Comparison Operators ---");

// Equal to (==): checks if two values are equal (ignores data type)
console.log("x == y:", x == y);

// Strict equal to (===): checks if both value and data type are equal
console.log("x === y:", x === y);

// Not equal (!=): checks if two values are not equal
console.log("x != y:", x != y);

// Greater than (>): checks if the left value is greater than the right value
console.log("x > y:", x > y);

// Less than (<): checks if the left value is less than the right value
console.log("x < y:", x < y);

// Greater than or equal to (>=): checks if the left value is greater than or equal to the right value
console.log("x >= y:", x >= y);

// Less than or equal to (<=): checks if the left value is less than or equal to the right value
console.log("x <= y:", x <= y);

// ==========================================
// Step 5: Expressions
// ==========================================
console.log("\n--- Expressions ---");

// Expression 1: Calculates total price by multiplying price and quantity
let price = 250;
let quantity = 4;
let totalPrice = price * quantity;
console.log("Total Price (price * quantity):", totalPrice);

// Expression 2: Calculates final score by adding three subject marks
let marks1 = 85;
let marks2 = 90;
let marks3 = 88;
let finalScore = marks1 + marks2 + marks3;
console.log("Final Score (marks1 + marks2 + marks3):", finalScore);

// ==========================================
// Step 6: Practice Task (== vs ===)
// ==========================================
console.log("\n--- Practice Task: == vs === ---");

let stringNumber = "10"; // String type
let actualNumber = 10; // Number type

// Loose equality (==): converts the string "10" into the number 10 before comparing, returning true
console.log('"10" == 10:', stringNumber == actualNumber);

// Strict equality (===): checks both value and data type without conversion; since string !== number, it returns false
console.log('"10" === 10:', stringNumber === actualNumber);

// Understanding:
// == (loose equality) performs automatic type conversion (type coercion), so "10" and 10 are treated as equal (true).
// === (strict equality) requires both the value and the data type to match, so a string and a number return false.
