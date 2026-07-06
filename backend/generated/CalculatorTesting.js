// Import required modules/libraries for testing framework such as Jest or Mocha (if needed)
const jsdom = require("jsdom");
Object.defineProperty(window, "document", { value: jsdom.window });

describe("Calculator Test Suite", () => {
  let calculator;
  beforeEach(() => {
    // Instantiate the Calculator object/class and perform any setup operations needed for testing (if applicable)
    const CalcModule = require('./Calc.js');
    calculator = new CalcModule();
  });
  
  test("Calculator should add two numbers", () => {
      expect(calculator.add(5,7)).toBe(12); // Expected value is the sum of both inputs which equals to 'input-a + input-b' = 12;
  });
  
  test("Calculator should subtract two numbers", () => {
      expect(calculator.subtract(10,3)).toBe(7); // Expected value is the difference between both inputs which equals to 'input-a - input-b' = 7;
  });
  
  test("Calculator should multiply two numbers", () => {
      expect(calculator.multiply(6,4)).toBe(24); // Expected value is the product of both inputs which equals to 'input-a * input-b' = 24;
  });
  
  test("Calculator should divide two numbers", () => {
      expect(calculator.divide(15,3)).toBe(5); // Expected value is the quotient of both inputs which equals to 'input-a / input-b' = 5;
  });
  
  test("Calculator should handle decimal numbers", () => {
      expect(calculator.addDecimalNumbers(4,3)).toBeCloseTo(7); // Expected value is the sum of both inputs which equals to 'input-a + input-b' = 7;
  });
  
  test("Calculator should handle negative numbers", () => {
      expect(calculator.subtractNegativeNumbers(-10,-3)).toBe(7); // Expected value is the difference between both inputs which equals to 'input-a - input-b' = 7;
  });  
});