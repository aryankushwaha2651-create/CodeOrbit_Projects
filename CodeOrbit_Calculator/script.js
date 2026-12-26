
// Get calculator display
const display = document.getElementById("display");

// Calculator variables
let firstNumber = null;
let operator = null;
let currentInput = "0";
let waitingForSecondNumber = false;

// Operator symbols
function getOperatorSymbol(op) {
    const symbols = {
        "+": "+",
        "-": "−",
        "*": "×",
        "/": "÷",
        "%": "%"
    };

    return symbols[op];
}

// Update display
function updateDisplay() {
    if (operator !== null) {
        display.value = `${firstNumber} ${getOperatorSymbol(operator)} ${currentInput}`;
    } else {
        display.value = currentInput;
    }
}

// Enter numbers
function appendNumber(number) {

    if (waitingForSecondNumber) {
        currentInput = number;
        waitingForSecondNumber = false;
    } else {
        currentInput = currentInput === "0"
            ? number
            : currentInput + number;
    }

    updateDisplay();
}

// Enter decimal
function appendDecimal() {

    if (waitingForSecondNumber) {
        currentInput = "0.";
        waitingForSecondNumber = false;
    } else if (!currentInput.includes(".")) {
        currentInput += ".";
    }

    updateDisplay();
}

// Select operator
function chooseOperator(selectedOperator) {

    if (currentInput === "Error") return;

    if (operator !== null && waitingForSecondNumber) {
        operator = selectedOperator;
        updateDisplay();
        return;
    }

    if (operator !== null) {
        calculate();
    }

    firstNumber = Number(currentInput);
    operator = selectedOperator;
    waitingForSecondNumber = true;

    updateDisplay();
}

// Calculate result
function calculate() {

    if (operator === null || waitingForSecondNumber) {
        return;
    }

    const secondNumber = Number(currentInput);
    let result;

    switch (operator) {

        case "+":
            result = firstNumber + secondNumber;
            break;

        case "-":
            result = firstNumber - secondNumber;
            break;

        case "*":
            result = firstNumber * secondNumber;
            break;

        case "/":
            if (secondNumber === 0) {
                display.value = "Error";
                resetCalculator();
                return;
            }
            result = firstNumber / secondNumber;
            break;

        case "%":
            result = firstNumber % secondNumber;
            break;
    }

    currentInput = String(
        Number(result.toFixed(8))
    );

    firstNumber = null;
    operator = null;
    waitingForSecondNumber = true;

    display.value = currentInput;
}

// Clear calculator
function clearDisplay() {

    firstNumber = null;
    operator = null;
    currentInput = "0";
    waitingForSecondNumber = false;

    display.value = "0";
}

// Reset after error
function resetCalculator() {
    firstNumber = null;
    operator = null;
    currentInput = "0";
    waitingForSecondNumber = true;
}

// Delete last digit
function deleteNumber() {

    if (currentInput === "Error") {
        clearDisplay();
        return;
    }

    if (waitingForSecondNumber) {
        if (operator !== null) {
            operator = null;
            currentInput = String(firstNumber);
            firstNumber = null;
        }

        waitingForSecondNumber = false;
        updateDisplay();
        return;
    }

    currentInput = currentInput.slice(0, -1);

    if (currentInput === "" || currentInput === "-") {
        currentInput = "0";
    }

    updateDisplay();
}
