const somatorio = require('./calcularSoma');

test('adds 1 + 2 to equal 3', () => {
  expect(somatorio(1, 2)).toBe(3);
});