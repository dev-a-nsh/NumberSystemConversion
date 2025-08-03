function validateInput(value, system) {
  if (system === 'binary') return /^[01]+$/.test(value);
  if (system === 'decimal') return /^\d+$/.test(value);
  if (system === 'hexadecimal') return /^[0-9a-fA-F]+$/.test(value);
  return false;
}

function convertNumber(input, from, to) {
  let num;
  // Convert input to decimal
  if (from === 'binary') num = parseInt(input, 2);
  else if (from === 'decimal') num = parseInt(input, 10);
  else if (from === 'hexadecimal') num = parseInt(input, 16);

  if (isNaN(num)) return 'Invalid input.';

  // Convert decimal to target base
  if (to === 'binary') return num.toString(2);
  if (to === 'decimal') return num.toString(10);
  if (to === 'hexadecimal') return num.toString(16).toUpperCase();
}

document.getElementById('convertBtn').addEventListener('click', () => {
  const system1 = document.getElementById('system1').value;
  const system2 = document.getElementById('system2').value;
  const input = document.getElementById('inputNumber').value.trim();
  const resultDiv = document.getElementById('result');

  if (system1 === system2) {
    resultDiv.textContent = 'Source and target systems must be different.';
    return;
  }
  if (!input) {
    resultDiv.textContent = 'Please enter a number to convert.';
    return;
  }
  if (!validateInput(input, system1)) {
    resultDiv.textContent = `Please enter a valid ${system1} number.`;
    return;
  }
  const output = convertNumber(input, system1, system2);
  resultDiv.textContent = `Result: ${output}`;
});

document.getElementById('inputNumber').addEventListener('keyup', (e) => {
  if (e.key === 'Enter') document.getElementById('convertBtn').click();
});
