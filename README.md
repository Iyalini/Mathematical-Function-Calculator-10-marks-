# Mathematical Function Calculator

A complete full-stack calculator for the CN5006 portfolio task.

## Features
- Digit buttons `0–9`
- Addition (`+`), subtraction (`−`), multiplication (`×`) and division (`÷`)
- Equals (`=`) sends the calculation to the backend
- Clear (`C`) resets the calculator
- Handles decimal results and division by zero
- React frontend communicates with an Express REST API using Axios

## Project structure
```text
Mathematical_Function_Calculator/
├── backend/
│   ├── package.json
│   └── server.js
└── frontend/
    ├── index.html
    ├── package.json
    ├── vite.config.js
    └── src/
        ├── App.jsx
        ├── main.jsx
        ├── App.css
        └── api.js
```

## Requirements
Install Node.js (which includes npm).

## 1. Start the backend
Open a terminal in the `backend` folder and run:

```bash
npm install
npm run dev
```

The API runs at `http://localhost:5000`.

## 2. Start the frontend
Open a second terminal in the `frontend` folder and run:

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (normally `http://localhost:5173`).

## REST API
**POST** `http://localhost:5000/api/calculate`

Request body:
```json
{
  "firstNumber": 12,
  "secondNumber": 3,
  "operator": "/"
}
```

Successful response:
```json
{
  "firstNumber": 12,
  "secondNumber": 3,
  "operator": "/",
  "result": 4
}
```

Supported operators: `+`, `-`, `*`, `/`.

A division-by-zero request returns HTTP `400` with an error message.

## How the application works
1. The React component collects the first number, operator and second number from button presses.
2. When `=` is pressed, the frontend sends the two numbers and operator to the Express endpoint using Axios.
3. The backend validates the values, performs the selected operation and returns the result as JSON.
4. React displays the returned result.

## Notes for submission
- Keep the `frontend` and `backend` folders together.
- Submit the source code and any screenshots/video required by your portfolio instructions.
- `node_modules` folders are intentionally not included in this ZIP. Run `npm install` in each folder before starting the application.
