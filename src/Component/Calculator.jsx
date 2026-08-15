import { useState } from "react";

function Calculator() {
  const [num1, setNum1] = useState("");
  const [num2, setNum2] = useState("");
  const [result, setResult] = useState("");

  const calculate = (operation) => {
    const a = Number(num1);
    const b = Number(num2);

    if (num1 === "" || num2 === "") {
      setResult("Please enter both numbers");
      return;
    }

    switch (operation) {
      case "+":
        setResult(a + b);
        break;

      case "-":
        setResult(a - b);
        break;

      case "*":
        setResult(a * b);
        break;

      case "/":
        if (b === 0) {
          setResult("Cannot divide by zero");
        } else {
          setResult(a / b);
        }
        break;

      default:
        setResult("");
    }
  };

  const clearCalculator = () => {
    setNum1("");
    setNum2("");
    setResult("");
  };

  return (
    <div className="w-full max-w-md bg-white rounded-2xl shadow-2xl p-6">
      <h1 className="text-3xl font-bold text-center text-gray-800 mb-6">
        Basic Calculator
      </h1>

      {/* First Number */}
      <div className="mb-4">
        <label className="block text-gray-700 font-semibold mb-2">
          First Number
        </label>

        <input
          type="number"
          value={num1}
          onChange={(e) => setNum1(e.target.value)}
          placeholder="Enter first number"
          className="w-full px-4 py-3 border border-gray-300 rounded-lg 
                     focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      {/* Second Number */}
      <div className="mb-5">
        <label className="block text-gray-700 font-semibold mb-2">
          Second Number
        </label>

        <input
          type="number"
          value={num2}
          onChange={(e) => setNum2(e.target.value)}
          placeholder="Enter second number"
          className="w-full px-4 py-3 border border-gray-300 rounded-lg 
                     focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      {/* Operation Buttons */}
      <div className="grid grid-cols-4 gap-3 mb-5">
        <button
          onClick={() => calculate("+")}
          className="bg-blue-500 hover:bg-blue-600 text-white 
                     font-bold text-xl py-3 rounded-lg transition"
        >
          +
        </button>

        <button
          onClick={() => calculate("-")}
          className="bg-green-500 hover:bg-green-600 text-white 
                     font-bold text-xl py-3 rounded-lg transition"
        >
          −
        </button>

        <button
          onClick={() => calculate("*")}
          className="bg-purple-500 hover:bg-purple-600 text-white 
                     font-bold text-xl py-3 rounded-lg transition"
        >
          ×
        </button>

        <button
          onClick={() => calculate("/")}
          className="bg-orange-500 hover:bg-orange-600 text-white 
                     font-bold text-xl py-3 rounded-lg transition"
        >
          ÷
        </button>
      </div>

      {/* Result */}
      <div className="bg-gray-100 rounded-lg p-4 text-center mb-5">
        <p className="text-gray-600 font-semibold">Result</p>

        <p className="text-2xl font-bold text-gray-800 mt-2">
          {result === "" ? "0" : result}
        </p>
      </div>

      {/* Clear Button */}
      <button
        onClick={clearCalculator}
        className="w-full bg-red-500 hover:bg-red-600 text-white 
                   font-bold py-3 rounded-lg transition"
      >
        Clear
      </button>
    </div>
  );
}

export default Calculator;