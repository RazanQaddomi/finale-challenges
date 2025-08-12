export function sum(a, b) {
  return a + b;
}

export function multiply(a, b) {
  return a * b;
}

export function divide(a, b) {
  return b !== 0 ? a / b : null;
}
export const utils = {
  greet(name) {
    return `Hello, ${name}!`;
  },
  square(num) {
    return num * num;
  }
};
