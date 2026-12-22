import { useState } from "react";
import { calculate } from "./api";

const operatorSymbols = {
  "+": "+",
  "-": "−",
  "*": "×",
  "/": "÷"
};

export default function App() {
  const [display, setDisplay] = useState("0");
  const [firstNumber, setFirstNumber] = useState(null);
  const [operator, setOperator] = useState(null);
  const [waitingForSecondNumber, setWaitingForSecondNumber] = useState(false);
  const [error, setError] = useState("");
  const [isCalculating, setIsCalculating] = useState(false);
  const [justCalculated, setJustCalculated] = useState(false);

  function clearCalculator() {
    setDisplay("0");
    setFirstNumber(null);
    setOperator(null);
    setWaitingForSecondNumber(false);
    setError("");
    setIsCalculating(false);
    setJustCalculated(false);
  }

  function enterDigit(digit) {
    setError("");
    if (waitingForSecondNumber || justCalculated) {
      setDisplay(digit);
      setWaitingForSecondNumber(false);
      setJustCalculated(false);
      return;
    }
    setDisplay((current) => current === "0" ? digit : current + digit);
  }

  function chooseOperator(nextOperator) {
    setError("");
    const currentValue = Number(display);

    if (!Number.isFinite(currentValue)) {
      setError("Enter a valid number first.");
      return;
    }

    // If an operator is already selected and the second number has been entered,
    // calculate the current pair first so users can continue with another operation.
    if (operator && !waitingForSecondNumber && firstNumber !== null) {
      runCalculation(firstNumber, currentValue, operator, false);
      setFirstNumber(null);
    } else {
      setFirstNumber(currentValue);
    }

    setOperator(nextOperator);
    setWaitingForSecondNumber(true);
    setJustCalculated(false);
  }

  async function runCalculation(first, second, selectedOperator, finalResult = true) {
    setIsCalculating(true);
    setError("");
    try {
      const data = await calculate(first, second, selectedOperator);
      setDisplay(String(data.result));
      if (finalResult) {
        setFirstNumber(null);
        setOperator(null);
        setWaitingForSecondNumber(true);
        setJustCalculated(true);
      } else {
        setFirstNumber(data.result);
        setWaitingForSecondNumber(true);
      }
    } catch (err) {
      const message = err.response?.data?.error || "Could not connect to the calculator server. Check that the backend is running.";
      setError(message);
      if (finalResult) {
        setFirstNumber(null);
        setOperator(null);
        setWaitingForSecondNumber(false);
      }
    } finally {
      setIsCalculating(false);
    }
  }

  function pressEquals() {
    if (firstNumber === null || !operator || waitingForSecondNumber) {
      setError("Enter two numbers and choose an operation first.");
      return;
    }
    runCalculation(firstNumber, Number(display), operator, true);
  }

  const buttons = [
    { label: "7", type: "digit" },
    { label: "8", type: "digit" },
    { label: "9", type: "digit" },
    { label: "÷", type: "operator", value: "/" },
    { label: "4", type: "digit" },
    { label: "5", type: "digit" },
    { label: "6", type: "digit" },
    { label: "×", type: "operator", value: "*" },
    { label: "1", type: "digit" },
    { label: "2", type: "digit" },
    { label: "3", type: "digit" },
    { label: "−", type: "operator", value: "-" },
    { label: "C", type: "clear" },
    { label: "0", type: "digit" },
    { label: "=", type: "equals" },
    { label: "+", type: "operator", value: "+" }
  ];

  return (
    <main className="page">
      <section className="calculator" aria-label="Mathematical function calculator">
        <div className="heading">
          <p className="eyebrow">CN5006 PORTFOLIO TASK</p>
          <h1>Calculator</h1>
          <p className="subtitle">Addition · Subtraction · Multiplication · Division</p>
        </div>

        <div className="screen" aria-live="polite">
          <div className="expression">
            {firstNumber !== null && operator
              ? `${firstNumber} ${operatorSymbols[operator]}`
              : " "}
          </div>
          <div className="display">{display}</div>
        </div>

        <div className="button-grid">
          {buttons.map((button) => (
            <button
              key={button.label}
              type="button"
              className={`key ${button.type} ${
                button.type === "operator" && operator === button.value ? "selected" : ""
              }`}
              onClick={() => {
                if (button.type === "digit") enterDigit(button.label);
                if (button.type === "operator") chooseOperator(button.value);
                if (button.type === "clear") clearCalculator();
                if (button.type === "equals") pressEquals();
              }}
              disabled={isCalculating}
              aria-label={
                button.label === "C" ? "Clear" :
                button.label === "=" ? "Equals" :
                button.type === "operator" ? `Operator ${button.label}` :
                `Digit ${button.label}`
              }
            >
              {button.label}
            </button>
          ))}
        </div>

        <div className="status" role="status">
          {isCalculating ? "Calculating…" : error || " "}
        </div>
        <p className="api-note">Calculation is processed by the backend REST API.</p>
      </section>
    </main>
  );
}
