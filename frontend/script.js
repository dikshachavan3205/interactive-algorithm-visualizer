const NUM_BARS = 20;
const MIN = 10;
const MAX = 300;

const container = document.getElementById("bars-container");

//generate array
function generateArray() {
  const arr = [];

  for (let i = 0; i < NUM_BARS; i++) {
    const randomValue =
      Math.floor(Math.random() * (MAX - MIN + 1)) + MIN;

    arr.push(randomValue);
  }

  return arr;
}

//render bars
function renderBars(array) {
  container.innerHTML = ""; // clear old bars

  array.forEach(value => {
    const bar = document.createElement("div");
    bar.classList.add("bar");
    bar.style.height = value + "px";

    container.appendChild(bar);
  });
}

//run on load page
const array = generateArray();
renderBars(array);
