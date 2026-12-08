// Page elements
const candidateDigit = document.getElementById("candidate-digit");
const noButton = document.getElementById("no-btn");
const yesButton = document.getElementById("yes-btn");
const digitBoxes = document.querySelectorAll(".digit-box");
const buttonArena = document.getElementById("button-arena");
const resetButton = document.getElementById("reset-btn");
const submitButton = document.getElementById("submit-btn");
const submitDialog = document.getElementById("submit-popup");
const popupCloseButton = document.getElementById("popup-close");
const captchaDialog = document.getElementById("captcha-popup");
const captchaSubmitButton = document.getElementById("captcha-submit");
const captchaInput = document.getElementById("captcha-input");
const captchaError = document.getElementById("captcha-error");



// List of confirmed digits
let phoneDigits = [];


// How many times in a row the user has clicked "NO" button
let consecutiveNoCount = 0;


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
  while (Math.abs(yesX - noX) < 0.45 && Math.abs(yesY - noY) < 0.45) {
    noX = getRandomPosition();
    noY = getRandomPosition();
  }

  buttonArena.style.setProperty("--yes-x", yesX);
  buttonArena.style.setProperty("--yes-y", yesY);
  buttonArena.style.setProperty("--no-x", noX);
  buttonArena.style.setProperty("--no-y", noY);
}


// GENERATING A NEW RANDOM DIGIT WHEN THE "NO" BUTTON IS CLICKED

// Pick a digit and show it on the page, and also make sure it's different from the one currently on the screen.
function showNewDigit() {
    let newDigit = getRandomDigit();

    // While the new digit matches what's on screen, randomize again
    while (String(newDigit) === candidateDigit.textContent) {
        newDigit = getRandomDigit();
    }

    candidateDigit.textContent = newDigit;
    moveButtons();
}


// LOCK IN CURRENT DIGIT AND MOVE TO THE NEXT ONE

function confirmDigit() {
    // If all 10 boxes fill up, stop
    if (phoneDigits.length >= 10) {
        return;
    }

    // Break the consecutive "NO" streak
    consecutiveNoCount = 0;

    const digit = candidateDigit.textContent;

    // Put the digit in the empty box
    digitBoxes[phoneDigits.length].textContent = digit;

    // Remember the digit
    phoneDigits.push(digit);

    // If that was the 10th digit, turn "SUBMIT" button on (it's disabled to start)
    if (phoneDigits.length === 10) {
        submitButton.disabled = false;
    }

    // Generate the next candidate digit
    showNewDigit();
}



// COUNTING CONSECUTIVE "NO" CLICKS AND OPENING CAPTCHA POP-UP

function rejectDigit() {
  consecutiveNoCount++;

  showNewDigit();

  // On the 15th "NO" in a row, open a CAPTCHA pop-up
  if (consecutiveNoCount === 15) {
    openCaptcha();
  }
}


// OPEN THE CAPTCHA
function openCaptcha() {
  captchaInput.value = "";
  captchaError.hidden = true;
  captchaSubmitButton.textContent = "VERIFY";
  captchaDialog.showModal();
}


// CHECK WHAT THE USER TYPED
function checkCaptcha() {
  if (captchaInput.value.trim().toLowerCase() === "i am a human") {
    consecutiveNoCount = 0;
    captchaDialog.close();
  } 
  
  else {
    captchaError.hidden = false;
    captchaInput.value = "";
    captchaSubmitButton.textContent = "RETRY";
  }
}



// "RESET" BUTTON FUNCTIONALITY
function resetNumber() {
    // Empty the list of confirmed digits so far
    phoneDigits = [];

    // Start the NO streak over
    consecutiveNoCount = 0;

    // Clear all the digit boxes
    for (let i = 0; i < digitBoxes.length; i++) {
    digitBoxes[i].textContent = "";
    }

    // Turn "SUBMIT" button back off
    submitButton.disabled = true;
}


// SUBMIT BUTTON FUNCTIONALITY
function submitNumber() {
    submitDialog.showModal();
}


//MAKE THE POP-UP "X" BUTTON RESET THE PAGE AND CLOSE THE POP-UP
function closePopupAndReset() {
    submitDialog.close();
    resetNumber();
}


// EVENT LISTENERS FOR CLICKS

// Run the function showNewDigit when the "NO" button is clicked
noButton.addEventListener("click", rejectDigit);

// Run the function confirmDigit when the "YES" button is clicked
yesButton.addEventListener("click", confirmDigit);

// Run the function resetNumber when the "RESET" button is clicked
resetButton.addEventListener("click", resetNumber);

// Run the function submitNumber when the "SUBMIT" button is clicked
submitButton.addEventListener("click", submitNumber);

// Run the function closePopupAndReset when the "X" button on the pop-up is clicked
popupCloseButton.addEventListener("click", closePopupAndReset);

// Run checkCaptcha when the CAPTCHA's VERIFY/RETRY button is clicked
captchaSubmitButton.addEventListener("click", checkCaptcha);

// If the CAPTCHA closes while the "NO" streak is still 15 (like pressing esc key), open it again
captchaDialog.addEventListener("close", function () {
  if (consecutiveNoCount === 15) {
    openCaptcha();
  }
});

// Make pressing Enter in the CAPTCHA text box work like clicking "VERIFY" button
captchaInput.addEventListener("keydown", function (event) {
  if (event.key === "Enter") {
    checkCaptcha();
  }
});

// Show the first digit when the page loads
// I'm not sure if this is necessary at the end but I'm keeping it here for now since the page works fine
showNewDigit();


