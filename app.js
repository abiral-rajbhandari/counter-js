const container = document.querySelector(".container");
const countDisplay = document.querySelector(".count");
const increment = document.querySelector(".increment");
const decrement = document.querySelector(".decrement");

// You have to convert it with Number() because HTML only stores text (strings), not actual numbers, and JavaScript treats the + operator differently depending on the data type.
increment.addEventListener("click", () => {
  let currentCount = Number(countDisplay.textContent);
  countDisplay.textContent = currentCount + 1;
});

decrement.addEventListener("click", () => {
  let currentCount = Number(countDisplay.textContent);
  countDisplay.textContent = currentCount - 1;
});
