// Page elements
const candidateDigit = document.getElementById("candidate-digit");
const noButton = document.getElementById("no-btn");
const yesButton = document.getElementById("yes-btn");
const digitBoxes = document.querySelectorAll(".digit-box");
const buttonArena = document.getElementById("button-arena");


// List of confirmed digits
let phoneDigits = [];


//GENERATING A RANDOM DIGIT UPON LOADING THE PAGE

// Generate a random digit 0-9
function getRandomDigit() {
  return Math.floor(Math.random() * 10);
}

// Actually put it on the page
candidateDigit.textContent = getRandomDigit();


// GENERATING A NEW RANDOM DIGIT WHEN THE "NO" BUTTON IS CLICKED

// Pick a digit and show it on the page
function showNewDigit() {
    candidateDigit.textContent = getRandomDigit();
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


// Run the function showNewDigit when the "NO" button is clicked
noButton.addEventListener("click", showNewDigit);

// Run the function confirmDigit when the "YES" button is clicked
yesButton.addEventListener("click", confirmDigit);

// Show the first digit when the page loads
// I'm not sure if this is necessary
showNewDigit();

