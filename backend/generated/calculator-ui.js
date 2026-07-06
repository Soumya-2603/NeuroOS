const calculatorUI = () => {
  return `
    <div class="calculator-container">
      <div class="display-container">
        <input type="text" id="result" readonly>
      </div>
      <div class="button-grid">
        <div class="row">
          <button class="button" id="7">7</button>
          <button class="button" id="8">8</button>
          <button class="button" id="9">9</button>
          <button class="button" id="/">×</button>
        </div>
        <div class="row">
          <button class="button" id="4">4</button>
          <button class="button" id="5">5</button>
          <button class="button" id="6">6</button>
          <button class="button" id="*">*</button>
        </div>
        <div class="row">
          <button class="button" id="1">1</button>
          <button class="button" id="2">2</button>
          <button class="button" id="3">3</button>
          <button class="button" id="-">-</button>
        </div>
        <div class="row">
          <button class="button" id="0">0</button>
          <button class="button" id=".">.</button>
          <button class="button" id="=">=</button>
          <button class="button" id="+">+</button>
        </div>
      </div>
    </div>
  `;
};