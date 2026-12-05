// Page elements
const candidateDigit = document.getElementById("candidate-digit");
const noButton = document.getElementById("no-btn");
const yesButton = document.getElementById("yes-btn");
const digitBoxes = document.querySelectorAll(".digit-box");
const buttonArena = document.getElementById("button-arena");
const resetButton = document.getElementById("reset-btn");


// List of confirmed digits
let phoneDigits = [];


//GENERATING A RANDOM DIGIT UPON LOADING THE PAGE

// Generate a random digit 0-9
function getRandomDigit() {
  return Math.floor(Math.random() * 10);
}


// STUFF FOR MAKING THE BUTTONS CHANGE POSITIONS WHEN CLICKED

// Return random position from 0-1
function getRandomPosition() {
  return Math.random();
}

// Give both buttons new random positionsthat don't overlap
function moveButtons() {
  let yesX = getRandomPosition();
  let yesY = getRandomPosition();
  let noX = getRandomPosition();
  let noY = getRandomPosition();

  // While NO is too close to YES both sideways AND up/down, pick a new spot for NO
  while (Math.abs(yesX - noX) < 0.25 && Math.abs(yesY - noY) < 0.25) {
    noX = getRandomPosition();
    noY = getRandomPosition();
  }

  buttonArena.style.setProperty("--yes-x", yesX);
  buttonArena.style.setProperty("--yes-y", yesY);
  buttonArena.style.setProperty("--no-x", noX);
  buttonArena.style.setProperty("--no-y", noY);
}


// GENERATING A NEW RANDOM DIGIT WHEN THE "NO" BUTTON IS CLICKED

// Pick a digit and show it on the page
function showNewDigit() {
    candidateDigit.textContent = getRandomDigit();
    moveButtons();
}


// LOCK IN CURRENT DIGIT AND MOVE TO THE NEXT ONE
function confirmDigit() {
    // If all 10 boxes fill up, stop
    if (phoneDigits.length >= 10) {
        return;
    }

    const digit = candidateDigit.textContent;

    // Put the digit in the empty box
    digitBoxes[phoneDigits.length].textContent = digit;

    // Remember the digit
    phoneDigits.push(digit);

    // Generate the next candidate digit
    showNewDigit();
}


// RESET BUTTON FUNCTIONALITY
function resetNumber() {
    // Empty the list of confirmed digits so far
    phoneDigits = [];

    // Clear all the digit boxes
    for (let i = 0; i < digitBoxes.length; i++) {
    digitBoxes[i].textContent = "";
    }
}


// EVENT LISTENERS FOR CLICKS

// Run the function showNewDigit when the "NO" button is clicked
noButton.addEventListener("click", showNewDigit);

// Run the function confirmDigit when the "YES" button is clicked
yesButton.addEventListener("click", confirmDigit);

// Run the function resetNumber when the "RESET" button is clicked
resetButton.addEventListener("click", resetNumber);

// Show the first digit when the page loads
// I'm not sure if this is necessary
showNewDigit();

