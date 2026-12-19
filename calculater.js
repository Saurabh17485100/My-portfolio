
let display = document.getElementById("display");

let firstNumber = null;
let operator = null;
let currentInput = "";
let waitingForSecond = false;


// Display update karna
function updateDisplay() {

    if (operator === null) {
        display.value = currentInput;
    } else {
        display.value = firstNumber + operator + currentInput;
    }
}


// Number aur Operator display karna
function appendValue(value) {

    // Percentage
    if (value === "%") {

        if (currentInput === "") return;

        currentInput = String(Number(currentInput) / 100);

        updateDisplay();
        return;
    }


    // Operator button
    if (["+", "-", "*", "/"].includes(value)) {

        if (currentInput === "" && firstNumber === null) return;

        // Agar pehle se operator hai
        if (operator !== null && !waitingForSecond) {
            calculate();
        }

        if (currentInput === "") return;

        firstNumber = Number(currentInput);
        operator = value;

        currentInput = "";
        waitingForSecond = true;

        updateDisplay();
        return;
    }


    // Decimal validation
    if (value === "." && currentInput.includes(".")) {
        return;
    }


    // Number input
    if (waitingForSecond) {

        currentInput = value === "." ? "0." : value;

        waitingForSecond = false;

    } else {

        currentInput += value;
    }

    updateDisplay();
}


// Calculation
function calculate() {

    if (operator === null || currentInput === "") return;

    let secondNumber = Number(currentInput);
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

                display.value = "Cannot divide by 0";

                firstNumber = null;
                operator = null;
                currentInput = "";
                waitingForSecond = true;

                return;
            }

            result = firstNumber / secondNumber;
            break;
    }


    // Result ko clean karna
    result = Number(result.toFixed(8));

    display.value = result;

    currentInput = String(result);
    firstNumber = null;
    operator = null;
    waitingForSecond = true;
}


// All Clear
function clearDisplay() {

    display.value = "";

    firstNumber = null;
    operator = null;
    currentInput = "";

    waitingForSecond = false;
}


// Last digit delete
function deleteLast() {

    if (waitingForSecond) return;

    currentInput = currentInput.slice(0, -1);

    updateDisplay();
}
