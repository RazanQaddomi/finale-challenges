export function getInputValue(selector) {
  const inputElement = document.querySelector(selector);
  return inputElement ? inputElement.value : null;
}
