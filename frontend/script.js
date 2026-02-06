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

const resetBtn = document.getElementById("reset-btn");

resetBtn.addEventListener("click",()=>{
    const newArray = generateArray();
    renderBars(newArray);
});

const speedSlider = document.getElementById("speed-slider");

let speed = speedSlider.value;

speedSlider.addEventListener("input", () => {
  speed = speedSlider.value;
  console.log("Speed:", speed);
});
