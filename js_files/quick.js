function quickWait(delay) {
  return new Promise((resolve) => setTimeout(resolve, delay));
}

async function partition(low, high, bars, delay) {
  let pivot = array[high];
  let i = low - 1;

  bars[high].style.backgroundColor = "#ffc107";

  for (let j = low; j < high; j++) {
    bars[j].style.backgroundColor = "#dc3545";

    await quickWait(delay);

    if (array[j] < pivot) {
      i++;

      // Swap array values
      [array[i], array[j]] = [array[j], array[i]];

      // Swap bar heights
      [bars[i].style.height, bars[j].style.height] = [
        bars[j].style.height,
        bars[i].style.height,
      ];

      // Swap displayed numbers
      [bars[i].dataset.value, bars[j].dataset.value] = [
        bars[j].dataset.value,
        bars[i].dataset.value,
      ];
    }

    if (j !== i) {
      bars[j].style.backgroundColor = "#0dcaf0";
    }
  }

  // Place pivot in its correct position
  [array[i + 1], array[high]] = [array[high], array[i + 1]];

  [bars[i + 1].style.height, bars[high].style.height] = [
    bars[high].style.height,
    bars[i + 1].style.height,
  ];

  [bars[i + 1].dataset.value, bars[high].dataset.value] = [
    bars[high].dataset.value,
    bars[i + 1].dataset.value,
  ];

  bars[i + 1].style.backgroundColor = "#198754";
  bars[high].style.backgroundColor = "#0dcaf0";

  await quickWait(delay);

  return i + 1;
}

async function quickSortHelper(low, high, bars, delay) {
  if (low < high) {
    let pi = await partition(low, high, bars, delay);

    await quickSortHelper(low, pi - 1, bars, delay);
    await quickSortHelper(pi + 1, high, bars, delay);
  } else if (low === high) {
    bars[low].style.backgroundColor = "#198754";
  }
}

async function quickSort() {
  if (isSorting) return;

  isSorting = true;

  const bars = document.querySelectorAll(".bar");
  const buttons = document.querySelectorAll(".sort, #new_array");

  buttons.forEach((button) => {
    button.disabled = true;
  });

  try {
    const delay = 300;

    await quickSortHelper(0, array.length - 1, bars, delay);

    bars.forEach((bar) => {
      bar.style.backgroundColor = "#198754";
    });
  } finally {
    isSorting = false;

    buttons.forEach((button) => {
      button.disabled = false;
    });
  }
}

// Quick Sort button event
document.getElementById("quick").addEventListener("click", quickSort);
