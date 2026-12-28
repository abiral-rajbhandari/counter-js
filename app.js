const container = document.querySelector(".container");
const countDisplay = document.querySelector(".count");
const incrementBtn = document.querySelector(".increment-btn");
const decrementBtn = document.querySelector(".decrement-btn");
const toggleThemeBtn = document.querySelector(".toggle-theme-btn");

// Increment Button Logic
incrementBtn.addEventListener("click", () => {
  // Convert the count value to Number() because DOM element stores textContent as a string
  let currentCount = Number(countDisplay.textContent); // Grab the count value from DOM element "countDisplay"
  currentCount++; // Increment currentCount value
  countDisplay.textContent = currentCount; // Update DOM Element "countDisplay" with a new incremented value
});

// Decrement Button Logic
decrementBtn.addEventListener("click", () => {
  let currentCount = Number(countDisplay.textContent);
  currentCount--;
  countDisplay.textContent = currentCount;
});

// Toggle Theme Logic
toggleThemeBtn.addEventListener("click", () => {
  container.classList.toggle("dark-container");
  // incrementBtn.classList.toggle("dark-incrementBtn")
  if (toggleThemeBtn.textContent === "Light Mode") {
    toggleThemeBtn.textContent = "Dark Mode";
    toggleThemeBtn.style.backgroundColor = "red";
    toggleThemeBtn.style.color = "white";
  } else if (toggleThemeBtn.textContent === "Dark Mode") {
    toggleThemeBtn.textContent = "Light Mode";
    toggleThemeBtn.style.backgroundColor = "green";
    toggleThemeBtn.style.color = "white";
  }
});
