import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000",
  headers: {
    "Content-Type": "application/json"
  }
});

export async function calculate(firstNumber, secondNumber, operator) {
  const response = await api.post("/api/calculate", {
    firstNumber,
    secondNumber,
    operator
  });
  return response.data;
}
