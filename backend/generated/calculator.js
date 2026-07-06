class Calculator {
  constructor() {
    this.currentNumber = '';
    this.firstNumber = null;
    this.operator = null;
  }

  updateDisplay(number) {
    this.currentNumber += number.toString();
    document.getElementById('display').value = this.currentNumber;
  }

  handleOperator(operator) {
    if (this.firstNumber === null) {
      this.firstNumber = parseFloat(this.currentNumber);
      this.currentNumber = '';
      this.operator = operator;
    } else {
      try {
        const result = this.calculate();
        document.getElementById('display').value = result.toString();
        this.currentNumber = result.toString();
        this.firstNumber = null;
        this.operator = null;
      } catch (error) {
        alert('Error: ' + error.message);
      }
    }
  }

  calculate() {
    const num1 = parseFloat(this.firstNumber);
    const num2 = parseFloat(this.currentNumber);
    let result;

    switch (this.operator) {
      case '+':
        result = num1 + num2;
        break;
      case '-':
        result = num1 - num2;
        break;
      case '*':
        result = num1 * num2;
        break;
      case '/':
        if (num2 === 0) {
          throw new Error('Cannot divide by zero!');
        }
        result = num1 / num2;
        break;
    }

    return result;
  }
}

const calculator = new Calculator();

document.getElementById('display').value = '';

document.addEventListener('click', (event) => {
  if (event.target.tagName === 'BUTTON') {
    const buttonValue = event.target.value;
    switch (buttonValue) {
      case '1':
      case '2':
      case '3':
      case '4':
      case '5':
      case '6':
      case '7':
      case '8':
      case '9':
      case '0':
        calculator.updateDisplay(buttonValue);
        break;
      case '+':
      case '-':
      case '*':
      case '/':
        calculator.handleOperator(buttonValue);
        break;
      case '=':
        try {
          const result = calculator.calculate();
          document.getElementById('display').value = result.toString();
        } catch (error) {
          alert('Error: ' + error.message);
        }
    }
  }
});