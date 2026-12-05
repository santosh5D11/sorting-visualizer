let array = [];

let isSorting = false;
let isPaused = false;

let selectedAlgorithm = "bubble";
let animationRunId = 0;

let arraySize = 10;

// Animation speed: 1 = slow, 100 = fast
function getAnimationDelay() {
  const speedSlider = document.getElementById("speed");
  const speed = speedSlider ? Number(speedSlider.value) : 50;

  return 505 - speed * 5;
}

function wait(delay) {
  return new Promise((resolve) => setTimeout(resolve, delay));
}

// Shared animation controller used by every algorithm
async function animationStep(runId) {
  while (isPaused && runId === animationRunId) {
    await wait(50);
  }

  if (runId !== animationRunId) return false;

  await wait(getAnimationDelay());

  return runId === animationRunId;
}

// Generate a new array
function generateArray() {
  if (isSorting) return;

  array = [];

  const container = document.getElementById("array_container");
  container.innerHTML = "";

  for (let i = 0; i < arraySize; i++) {
    const randomNumber = Math.floor(Math.random() * 91) + 10;
    array.push(randomNumber);
  }

  for (let i = 0; i < array.length; i++) {
    const bar = document.createElement("div");

    bar.classList.add("bar");
    bar.style.height = array[i] + "%";
    bar.dataset.value = array[i];

    container.appendChild(bar);
  }
}

// Select an algorithm
function selectAlgorithm(algorithm) {
  if (isSorting) return;

  selectedAlgorithm = algorithm;

  document.querySelectorAll(".sort").forEach((button) => {
    button.classList.remove("selected");
  });

  const selectedButton = document.getElementById(algorithm);

  if (selectedButton) {
    selectedButton.classList.add("selected");
  }

  const label = document.getElementById("selected_algorithm");

  if (label) {
    label.textContent =
      algorithm.charAt(0).toUpperCase() + algorithm.slice(1) + " Sort";
  }
}

// Start or resume sorting
async function startSorting() {
  if (isSorting && isPaused) {
    isPaused = false;
    updateControlButtons();
    return;
  }

  if (isSorting) return;

  const algorithms = {
    bubble: bubbleSort,
    selection: selectionSort,
    insertion: insertionSort,
    quick: quickSort,
    merge: mergeSort,
  };

  const algorithm = algorithms[selectedAlgorithm];

  if (!algorithm) return;

  isSorting = true;
  isPaused = false;

  const currentRunId = ++animationRunId;

  updateControlButtons();

  try {
    await algorithm(currentRunId);
  } finally {
    // Do not let an old animation change a newer run's state
    if (currentRunId === animationRunId) {
      isSorting = false;
      isPaused = false;
      updateControlButtons();
    }
  }
}

// Pause sorting
function pauseSorting() {
  if (!isSorting || isPaused) return;

  isPaused = true;
  updateControlButtons();
}

// Reset sorting and generate a fresh array
function resetSorting() {
  // Invalidate any animation that is still running
  animationRunId++;

  isSorting = false;
  isPaused = false;

  updateControlButtons();
  generateArray();
}

// Update button states
function updateControlButtons() {
  const startButton = document.getElementById("start");
  const pauseButton = document.getElementById("pause");

  if (startButton) {
    startButton.textContent = isPaused ? "▶ Resume" : "▶ Start";
    startButton.disabled = isSorting && !isPaused;
  }

  if (pauseButton) {
    pauseButton.disabled = !isSorting || isPaused;
  }

  document.querySelectorAll(".sort").forEach((button) => {
    button.disabled = isSorting;
  });
}

// Algorithm selection events
["bubble", "selection", "insertion", "quick", "merge"].forEach((algorithm) => {
  const button = document.getElementById(algorithm);

  if (button) {
    button.addEventListener("click", () => {
      selectAlgorithm(algorithm);
    });
  }
});

// Start, pause and reset events
document.getElementById("start").addEventListener("click", startSorting);
document.getElementById("pause").addEventListener("click", pauseSorting);
document.getElementById("reset").addEventListener("click", resetSorting);

// New Array button
document.getElementById("new_array").addEventListener("click", resetSorting);

// Array size slider
const arraySizeSlider = document.getElementById("array_size");

arraySizeSlider.addEventListener("input", () => {
  arraySize = Number(arraySizeSlider.value);

  document.getElementById("array_size_value").textContent = arraySize;

  if (!isSorting) {
    generateArray();
  }
});

// Speed slider
const speedSlider = document.getElementById("speed");

speedSlider.addEventListener("input", () => {
  document.getElementById("speed_value").textContent = speedSlider.value;
});

// Initial setup
generateArray();
selectAlgorithm("bubble");
updateControlButtons();
