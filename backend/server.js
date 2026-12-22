const express = require("express");
const cors = require("cors");

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    message: "Mathematical Function Calculator API is running.",
    endpoint: "POST /api/calculate"
  });
});

app.post("/api/calculate", (req, res) => {
  const { firstNumber, secondNumber, operator } = req.body;

  const first = Number(firstNumber);
  const second = Number(secondNumber);

  if (
    firstNumber === undefined ||
    secondNumber === undefined ||
    firstNumber === "" ||
    secondNumber === "" ||
    !Number.isFinite(first) ||
    !Number.isFinite(second)
  ) {
    return res.status(400).json({
      error: "Please provide two valid numbers."
    });
  }

  let result;

  switch (operator) {
    case "+":
      result = first + second;
      break;
    case "-":
      result = first - second;
      break;
    case "*":
      result = first * second;
      break;
    case "/":
      if (second === 0) {
        return res.status(400).json({
          error: "Cannot divide by zero."
        });
      }
      result = first / second;
      break;
    default:
      return res.status(400).json({
        error: "Unsupported operator. Use +, -, * or /."
      });
  }

  // Avoid displaying floating-point artefacts such as 0.30000000000000004.
  result = Number.parseFloat(result.toPrecision(12));

  return res.status(200).json({
    firstNumber: first,
    secondNumber: second,
    operator,
    result
  });
});

app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: "An unexpected server error occurred." });
});

app.listen(PORT, () => {
  console.log(`Calculator API listening at http://localhost:${PORT}`);
});
