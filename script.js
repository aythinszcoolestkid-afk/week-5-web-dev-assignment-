// =====================================
// 🚀 Part 1: Variables, Data Types & Conditionals
// =====================================
let userName = "Student";        // String variable
let score = 65;                  // Number variable
let passingScore = 50;           // Another number
let isPassed = score >= passingScore; // Boolean expression

if (isPassed) {
  console.log(userName + " passed the test with score: " + score);
} else {
  console.log(userName + " failed with score: " + score);
}

// =====================================
// ❤️ Part 2: Functions — Reusable Logic
// =====================================

// Function 1: Greet user
function greet(name) {
  return "Hello, " + name + "! Welcome to JavaScript.";
}
console.log(greet(userName));

// Function 2: Calculate total price with tax
function calculateTotal(price, taxRate) {
  let total = price + (price * taxRate);
  return total.toFixed(2); // returns a string with 2 decimal places
}
console.log("Total with tax: $" + calculateTotal(100, 0.07));

// =====================================
// 🔁 Part 3: Loops — Repetition & Iteration
// =====================================

// Loop 1: For loop — count to 5
for (let i = 1; i <= 5; i++) {
  console.log("For loop iteration: " + i);
}

// Loop 2: While loop — simple countdown
let countdown = 3;
while (countdown > 0) {
  console.log("Countdown: " + countdown);
  countdown--;
}

// =====================================
// 🌐 Part 4: DOM Manipulation
// =====================================

// 1. Toggle title text on button click
document.getElementById("toggleTitleBtn").addEventListener("click", function() {
  let title = document.getElementById("mainTitle");
  if (title.textContent === "JavaScript Fundamentals Demo") {
    title.textContent = "Title Changed with DOM!";
  } else {
    title.textContent = "JavaScript Fundamentals Demo";
  }
});

// 2. Add a new item to the list
document.getElementById("addItemBtn").addEventListener("click", function() {
  let newItem = document.createElement("li");
  newItem.textContent = "New dynamic item";
  document.getElementById("itemList").appendChild(newItem);
});

// 3. Create a live countdown on button click
document.getElementById("countdownBtn").addEventListener("click", function() {
  let countdownArea = document.getElementById("countdownArea");
  let number = 5;

  countdownArea.textContent = "Countdown: " + number;

  let interval = setInterval(() => {
    number--;
    if (number > 0) {
      countdownArea.textContent = "Countdown: " + number;
    } else {
      countdownArea.textContent = "🎉 Time's up!";
      clearInterval(interval);
    }
  }, 1000);
});
