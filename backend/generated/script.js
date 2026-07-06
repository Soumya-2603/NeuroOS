const display = document.getElementById('display');
const buttons = document.querySelectorAll('.btn button');

buttons.forEach((button) => {
  button.addEventListener('click', (e) => {
    const value = e.target.textContent;
    
    if (value === '=') {
      try {
        let result = eval(display.value);
        display.value = String(result);
      } catch (error) {
        display.value = 'Error';
      }
    } else if (value === 'C') {
      display.value = '';
    } else {
      display.value += value;
    }
  });
});