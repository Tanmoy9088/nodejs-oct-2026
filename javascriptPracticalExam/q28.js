const counterDisplay = document.getElementById("counter");
const incrementButton = document.getElementById("increment");
const decrementButton = document.getElementById("decrement");
const resetButton = document.getElementById("reset");

let count = Number(localStorage.getItem("counter")) || 0;

counterDisplay.textContent = count;

incrementButton.addEventListener("click", function () {
  count++;

  localStorage.setItem("counter", count);

  counterDisplay.textContent = count;
});

decrementButton.addEventListener("click", function () {
  count--;

  localStorage.setItem("counter", count);

  counterDisplay.textContent = count;
});

resetButton.addEventListener("click", function () {
  count = 0;

  localStorage.setItem("counter", count);

  counterDisplay.textContent = count;
});
