'use strict';

// Use integer pence and millionths of the entered mass unit until display.
function scaled(value, places) {
  if (value.length > 16 || !/^(?:\d+|\d*[.,]\d+)$/.test(value)) return null;
  const [whole, fraction = ''] = value.replace(',', '.').split('.');
  if (fraction.length > places) return null;
  return BigInt(whole + fraction.padEnd(places, '0'));
}

function sterling(numerator, denominator) {
  if (numerator < denominator) return '< £0.01';
  const pence = (2n * numerator + denominator) / (2n * denominator);
  return '£' + (pence / 100n).toLocaleString('en-GB') + '.' +
    String(pence % 100n).padStart(2, '0');
}

function calculate(price, servings, amount, unit) {
  const result = {each: '—', hundred: '—', gram: '—'};
  const hint = message => ({...result, hint: message});
  const pence = scaled(price, 2);
  const count = scaled(servings, 0);
  if (price && !pence) return hint('Enter a positive price with up to two decimal places, in numbers only.');
  if (servings && !count) return hint('Use a positive whole number of servings.');
  if (!pence || !count) return hint('Enter the pack price and number of servings to begin.');
  result.each = sterling(pence, count);
  if (!amount) return hint('Add an ingredient amount for both weight calculations.');
  const mass = scaled(amount, 6);
  const micrograms = new Map([['µg', 1n], ['mg', 1000n], ['g', 1000000n]]).get(unit);
  if (!mass || !micrograms) return hint('Enter a positive ingredient amount with up to six decimal places and choose the unit.');
  const total = mass * micrograms * count;
  result.hundred = sterling(pence * 100000000000n, total);
  result.gram = sterling(pence * 1000000000000n, total);
  return hint('Calculated from your entries. Figures are rounded at the end.');
}

if (typeof module !== 'undefined') module.exports = calculate;
if (typeof document !== 'undefined') {
  const field = name => document.getElementById(name);
  const inputs = ['price', 'servings', 'amount', 'unit'].map(field);
  function update() {
    const results = calculate(...inputs.map(input => input.value.trim()));
    for (const [name, value] of Object.entries(results)) field(name).textContent = value;
  }
  inputs.forEach(input => input.addEventListener('input', update));
  field('clear').addEventListener('click', () => {
    inputs.forEach(input => { input.value = input.id === 'unit' ? 'mg' : ''; });
    update();
    field('price').focus();
  });
  update();
}
