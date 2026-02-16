
// Reusable Calculation Function
function calculate(operation) {

  const num1 = document.getElementById("num1").value;
  const num2 = document.getElementById("num2").value;
  const resultEl = document.getElementById("result");

  // Validation: Empty Input
  if (num1 === "" || num2 === "") {
    resultEl.innerText = "Error: Please enter both numbers.";
    resultEl.className = "text-red-500 text-center font-semibold";
    return;
  }

  // Convert to Numbers
  const n1 = Number(num1);
  const n2 = Number(num2);

  // Validation: Numbers Only
  if (isNaN(n1) || isNaN(n2)) {
    resultEl.innerText = "Error: Inputs must be valid numbers.";
    resultEl.className = "text-red-500 text-center font-semibold";
    return;
  }

  let result;

  // Conditional Statements
  if (operation === "add") {
    result = n1 + n2;
  } 
  else if (operation === "sub") {
    result = n1 - n2;
  } 
  else if (operation === "mul") {
    result = n1 * n2;
  } 
  else if (operation === "div") {

    if (n2 === 0) {
      resultEl.innerText = "Error: Division by zero is not allowed.";
      resultEl.className = "text-red-500 text-center font-semibold";
      return;
    }

    result = n1 / n2;
  }

  // Optional: Round result 
  result = Math.round(result * 100) / 100;

  resultEl.innerText = `Result: ${result}`;
  resultEl.className = "text-green-600 text-center font-semibold";

  console.log("Calculated Result:", result);
}

// Clear Function
function clearFields() {
  document.getElementById("num1").value = "";
  document.getElementById("num2").value = "";
  document.getElementById("result").innerText = "";
}