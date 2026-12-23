const display = document.querySelector(".display");

let firstNumber = null;
let secondNumber = null;
let operator = null;
let result = 0;
let calculationDone = false;

display.textContent = "0";

const buttons = document.querySelectorAll(".buttons button");

buttons.forEach(function (button) {
  button.addEventListener("click", function () {
    const value = button.textContent;

    if (value === "DEL") {
      display.textContent = display.textContent.slice(0, -1);

      if (display.textContent === "") {
        display.textContent = "0";
      }
    } else if (value === "AC") {
      display.textContent = "0";
      display.classList.remove("error");

      firstNumber = null;
      secondNumber = null;
      operator = null;
      result = 0;
      calculationDone = false;
    } else if (value === "+") {
      if (calculationDone === true) {
        display.textContent = "0";
        secondNumber = null;
        calculationDone = false;
      }

      if (operator !== null) {
        operator = "+";
        display.textContent = "0";
        secondNumber = null;
      } else {
        firstNumber = Number(display.textContent);
        operator = "+";
        display.textContent = "0";
      }
    } else if (value === "-") {
      if (calculationDone === true) {
        display.textContent = "0";
        secondNumber = null;
        calculationDone = false;
      }
      if (operator !== null) {
        operator = "-";
        display.textContent = "0";
        secondNumber = null;
      } else {
        firstNumber = Number(display.textContent);
        operator = "-";
        display.textContent = "0";
      }
    } else if (value === "*") {
      if (calculationDone === true) {
        display.textContent = "0";
        secondNumber = null;
        calculationDone = false;
      }
      if (operator !== null) {
        operator = "*";
        display.textContent = "0";
        secondNumber = null;
      } else {
        firstNumber = Number(display.textContent);
        operator = "*";
        display.textContent = "0";
      }
    } else if (value === "/") {
      if (calculationDone === true) {
        display.textContent = "0";
        secondNumber = null;
        calculationDone = false;
      }
      if (operator !== null) {
        operator = "/";
        display.textContent = "0";
        secondNumber = null;
      } else {
        firstNumber = Number(display.textContent);
        operator = "/";
        display.textContent = "0";
      }
    } else if (value === "%") {
      display.textContent = Number(display.textContent) / 100;
    } else if (value === "=") {
      if (secondNumber === null) {
        secondNumber = Number(display.textContent);
      }

      if (operator === "/" && secondNumber === 0) {
        display.textContent = "cannot divide by zero";
        display.classList.add("error");
      } else {
        if (operator === "+") {
          result = firstNumber + secondNumber;
        } else if (operator === "-") {
          result = firstNumber - secondNumber;
        } else if (operator === "*") {
          result = firstNumber * secondNumber;
        } else if (operator === "/") {
          result = firstNumber / secondNumber;
        }
        display.textContent = result;
        firstNumber = result;
        calculationDone = true;
      }
    } else if (value === ".") {
      if (!display.textContent.includes(".")) {
        display.textContent += value;
      }
    } else if (display.textContent === "0") {
      display.textContent = value;
    } else {
      display.textContent += value;
    }
  });
});
