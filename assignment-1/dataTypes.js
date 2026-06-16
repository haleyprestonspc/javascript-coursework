// P1
const age = 28;
const fullName = "Haley Preston";
const isEnrolled = true;
let futureGoal;
const completedCourse = null;

console.log(`Age: ${age}, Type: ${typeof age}`);
console.log(`Name: ${fullName}, Type: ${typeof fullName}`);
console.log(`Currently Enrolled: ${isEnrolled}, Type: ${typeof isEnrolled}`);
console.log(`Future Goal: ${futureGoal}, Type: ${typeof futureGoal}`);
console.log(`Completed Course: ${completedCourse}, Type: ${typeof completedCourse}`);

// Task 1 Learning Opportunity: // So from what I researched I found undefined means a variable was declared but does not have a value yet whereas null is used on purpose to show that something has no value right now. So basically undefined is more of an empty box JavaScript notices and null is when I intentionally say nothing is here.

// P2
const ageText = String(age); console.log(`Original: ${age} (${typeof age}) → Converted: ${ageText} (${typeof ageText})`);
const hasName = Boolean(fullName); console.log(`Original: ${fullName} (${typeof fullName}) → Converted: ${hasName} (${typeof hasName})`);
const enrolledNumber = Number(isEnrolled); console.log(`Original: ${isEnrolled} (${typeof isEnrolled}) → Converted: ${enrolledNumber} (${typeof enrolledNumber})`);
const courseNumber = Number(completedCourse); console.log(`Original: ${completedCourse} (${typeof completedCourse}) → Converted: ${courseNumber} (${typeof courseNumber})`);

//Task 2 Learning Opportunity: When I converted null to a Number I got 0. From what I understand JavaScript treats null like an empty value on purpose, so when it has to turn it into a number it basically reads it as 0.

// P3
const x = 346;
const y = 9;

console.log(`Add: ${x} + ${y} = ${x + y}`);
console.log(`Sub: ${x} - ${y} = ${x - y}`);
console.log(`Mult: ${x} * ${y} = ${x * y}`);
console.log(`Div: ${x} / ${y} = ${x / y}`);
console.log(`Mod: ${x} % ${y} = ${x % y}`);

// Task 3.1 Division: So I thought dividing by zero might give an error but JavaScript gave me Infinity (weird!). It technically still runs but infinity is obviously not a regular number I would want to use in normal math.

const hasCompletedAssignment = false;

console.log(`AND: isEnrolled && hasCompletedAssignment = ${isEnrolled && hasCompletedAssignment}`);
console.log(`OR: isEnrolled || hasCompletedAssignment = ${isEnrolled || hasCompletedAssignment}`);
console.log(`NOT: !hasCompletedAssignment = ${!hasCompletedAssignment}`);

// Task 3.3 Table
// | A     | B     | A && B | A || B |
// |-------|-------|--------|--------|
// | true  | true  | true   | true   |
// | true  | false | false  | true   |
// | false | true  | false  | true   |
// | false | false | false  | false  |