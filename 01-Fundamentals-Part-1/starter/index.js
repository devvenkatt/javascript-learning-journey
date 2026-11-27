// // Value & variables

// let country = "India";
// let continent = "Asia";
// let population = "140 billion";

// console.log(country);
// console.log(continent);
// console.log(population);

// // Data types

// let isIsland = false;
// let language;

// console.log(typeof country);
// console.log(typeof continent);
// console.log(typeof population);
// console.log(typeof isIsland);
// console.log(typeof language);

// let, const & var

// let age = 30;
// age = 31;

// const birthYear = 1991;
// // birthYear = 1992; // TypeError: Assignment to constant variable.

// // const job; //SyntaxError: Missing initializer in const declaration

// birthYear = 1992;



////////////////////////////////////
// Coding Challenge #1

/*
Mark and John are trying to compare their BMI (Body Mass Index), which is calculated using the formula: BMI = mass / height ** 2 = mass / (height * height). (mass in kg and height in meter).

1. Store Mark's and John's mass and height in variables
2. Calculate both their BMIs using the formula (you can even implement both versions)
3. Create a boolean variable 'markHigherBMI' containing information about whether Mark has a higher BMI than John.

TEST DATA 1: Marks weights 78 kg and is 1.69 m tall. John weights 92 kg and is 1.95 m tall.
TEST DATA 2: Marks weights 95 kg and is 1.88 m tall. John weights 85 kg and is 1.76 m tall.

GOOD LUCK 😀
*/

let massMark = 78;
let heightMark = 1.69;
let massJohn = 92;
let heightJohn = 1.95;

let BMIMark = massMark/(heightMark*heightMark);
let BMIJohn = massJohn/(heightJohn*heightJohn);

console.log("Mark's BMI is: " + BMIMark);
console.log("John's BMI is: " + BMIJohn);

if(BMIMark>BMIJohn){
    console.log("Mark's BMI is higher than John");
} else{
    console.log("John's BMI is higher than Mark");
}