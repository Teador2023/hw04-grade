
// grade.js - grade for a score from 0 to 100

const score = 87;
let grade;

// Assign grade from highest to lowest
if (score >= 91) {
  grade = "A";
} else if (score >= 81) {
  grade = "B";
} else if (score >= 71) {
  grade = "C";
} else if (score >= 61) {
  grade = "D";
} else {
  grade = "F";
}

// Check if student passed
const result = score >= 51 ? "passed" : "not passed";

// Print results
console.log("Score:", score);
console.log("Grade:", grade);
console.log("Result:", result);

// Print a short message using switch
switch (grade) {
  case "A":
    console.log("Excellent work!");
    break;
  case "B":
    console.log("Very good job!");
    break;
  case "C":
    console.log("Good effort!");
    break;
  case "D":
    console.log("You need more practice.");
    break;
  case "F":
    console.log("Keep trying!");
    break;
  default:
    console.log("Unknown grade.");
}
