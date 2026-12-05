async function partition(low, high, bars, runId) {
  const pivot = array[high];
  let i = low - 1;

  bars[high].style.backgroundColor = "#ffc107";

  for (let j = low; j < high; j++) {
    bars[j].style.backgroundColor = "#dc3545";

    if (!(await animationStep(runId))) return -1;

    if (array[j] < pivot) {
      i++;

      [array[i], array[j]] = [array[j], array[i]];

      [bars[i].style.height, bars[j].style.height] = [
        bars[j].style.height,
        bars[i].style.height,
      ];

      [bars[i].dataset.value, bars[j].dataset.value] = [
        bars[j].dataset.value,
        bars[i].dataset.value,
      ];
    }

    if (j !== i) {
      bars[j].style.backgroundColor = "#22d3ee";
    }
  }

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
  bars[high].style.backgroundColor = "#22d3ee";

  if (!(await animationStep(runId))) return -1;

  return i + 1;
}

async function quickSortHelper(low, high, bars, runId) {
  if (low < high) {
    const pi = await partition(low, high, bars, runId);

    if (pi === -1) return false;

    if (!(await quickSortHelper(low, pi - 1, bars, runId))) {
      return false;
    }

    if (!(await quickSortHelper(pi + 1, high, bars, runId))) {
      return false;
    }
  } else if (low === high) {
    bars[low].style.backgroundColor = "#198754";
  }

  return true;
}

async function quickSort(runId) {
  const bars = document.querySelectorAll(".bar");

  const completed = await quickSortHelper(0, array.length - 1, bars, runId);

  if (!completed) return;

  bars.forEach((bar) => {
    bar.style.backgroundColor = "#198754";
  });
}
