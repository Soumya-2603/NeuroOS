// Function to store previous calculations in memory
const memory = {
  history: [],
};

// Function to recall previous calculations from memory
function recallMemory() {
  const history = memory.history;
  return history;
}

// Function to add a calculation to memory
function addToMemory(calculation) {
  memory.history.push(calculation);
}

// Function to convert between units of measurement (length)
function lengthConversion(value, unitFrom, unitTo) {
  if (unitFrom === "meters" && unitTo === "feet") {
    return value * 3.28084;
  } else if (unitFrom === "feet" && unitTo === "meters") {
    return value / 3.28084;
  } else {
    throw new Error("Unsupported conversion");
  }
}

// Advanced mathematical function: calculate factorial
function calculateFactorial(n) {
  let result = 1;
  for (let i = 2; i <= n; i++) {
    result *= i;
  }
  return result;
}