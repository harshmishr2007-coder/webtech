
// ---------------------------
// CONDITIONAL STATEMENTS
// ---------------------------

// IF - ELSE example
let marks = 75;

if (marks >= 90) {
    console.log("Grade: A");
} else if (marks >= 75) {
    console.log("Grade: B");
} else {
    console.log("Grade: C");
}

// SWITCH example
let day = 2;

switch (day) {
case 1:
    console.log("Monday");
    break;
case 2:
    console.log("Tuesday");
    break;
case 3:
    console.log("Wednesday");
    break;
default:
    console.log("Invalid day");
}

// ---------------------------
// LOOPS
// ---------------------------

// FOR LOOP example
console.log("For Loop Output:");
for (let i = 1; i <= 5; i++) { 
    console.log("Number: " + i);
}

// WHILE LOOP example
console.log(" While Loop Output:"); 
let x=1; while (x <=5) { 
    console.log("Count: " + x);
    x++;
}

// DO-WHILE LOOP example
console.log(" Do-While Loop Output:"); 
let y=1; do { 
    console.log("Value: " + y);
    y++;
} while (y <= 5);