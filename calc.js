function clearDisplay() {
  document.getElementById('display').value = '';
}

function appendToDisplay(value) {
  document.getElementById('display').value += value;
}

function calculate() {
  try {
    document.getElementById('display').value = eval(document.getElementById('display').value);
    console.log(eval(document.getElementById('display').value))
  } catch (error) {
    document.getElementById('display').value = 'Error';
  }
}


function deleteLastDigit() {
  const display = document.getElementById('display');
  const currentValue = display.value;
  if (currentValue.length > 0) {
    display.value = currentValue.slice(0, -1);
  }
}