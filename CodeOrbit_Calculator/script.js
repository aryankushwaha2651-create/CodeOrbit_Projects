
// Get the calculator display
const display = document.getElementById("display");

// Store calculator values
let firstNumber = null;
let operator = null;
let waitingForSecondNumber = false;

// Display a number on screen
function appendNumber(number) {

    if (display.value === "Error") {
        display.value = "0";
    }

    if (waitingForSecondNumber) {
        display.value = number;
        waitingForSecondNumber = false;
    } 
    else {
        if (display.value === "0") {
            display.value = number;
        } 
        else {
            display.value += number;
        }
    }
}

// Add decimal point
function appendDecimal() {

    if (display.value === "Error") {
        display.value = "0";
    }

    if (waitingForSecondNumber) {
        display.value = "0.";
        waitingForSecondNumber = false;
    } 
    else if (!display.value.includes(".")) {
        display.value += ".";
    }
}

// Select an operator
function chooseOperator(selectedOperator) {

    firstNumber = Number(display.value);
    operator = selectedOperator;

    waitingForSecondNumber = true;
}

// Perform calculation
function calculate() {

    if (operator === null || waitingForSecondNumber) {
        return;
    }

    const secondNumber = Number(display.value);
    let result;

    // Addition
    if (operator === "+") {
        result = firstNumber + secondNumber;
    }

    // Subtraction
    else if (operator === "-") {
        result = firstNumber - secondNumber;
    }

    // Multiplication
    else if (operator === "*") {
        result = firstNumber * secondNumber;
    }

    // Division
    else if (operator === "/") {

        if (secondNumber === 0) {
            display.value = "Error";
            firstNumber = null;
            operator = null;
            waitingForSecondNumber = true;
            return;
        }

        result = firstNumber / secondNumber;
    }

    // Percentage
    else if (operator === "%") {
        result = firstNumber % secondNumber;
    }

    // Show result
    display.value = String(Number(result.toFixed(8)));

    // Reset values
    firstNumber = null;
    operator = null;
    waitingForSecondNumber = true;
}

// Clear calculator
function clearDisplay() {

    display.value = "0";
    firstNumber = null;
    operator = null;
    waitingForSecondNumber = false;
}

// Delete last digit
function deleteNumber() {

    if (display.value === "Error" || waitingForSecondNumber) {
        display.value = "0";
        waitingForSecondNumber = false;
        return;
    }

    display.value = display.value.slice(0, -1);

    if (display.value === "" || display.value === "-") {
        display.value = "0";
    }
}
