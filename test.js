// All test inputs are invented arithmetic cases.
const assert = require('node:assert/strict');
const calc = require('./calculator.js');
const sample = calc('1', '3', '250', 'mg');
assert.equal(sample.each, '£0.33');
assert.equal(sample.hundred, '£0.13');
assert.equal(sample.gram, '£1.33');
assert.deepEqual(sample, calc('1,00', '3', '.25', 'g'));
assert.deepEqual(sample, calc('1', '3', '250000', 'µg'));
assert.equal(calc('1', '8', '', 'mg').each, '£0.13');
assert.equal(calc('1', '101', '', 'mg').each, '< £0.01');
assert.equal(calc('1', '3', '', 'mg').gram, '—');
for (const v of ['0', '1.2', '2e3', ' ', '-4', 'NaN', '']) {
  assert.equal(calc('1', v, '200', 'mg').each, '—');
}
for (const v of ['0', '1.005', '-1', '1e6', '']) {
  assert.equal(calc(v, '2', '200', 'mg').each, '—');
}
assert.equal(calc('1', '2', '0', 'mg').hundred, '—');
assert.equal(calc('1', '2', '9', 'IU').gram, '—');
console.log('Unit conversion, validation, rounding and optional fields passed.');
