async function selectionSort(runId) {
  const bars = document.querySelectorAll(".bar");
  const n = array.length;

  for (let i = 0; i < n; i++) {
    let minIndex = i;

    bars[minIndex].style.backgroundColor = "#ffc107";

    for (let j = i + 1; j < n; j++) {
      bars[j].style.backgroundColor = "#dc3545";

      if (!(await animationStep(runId))) return;

      if (array[j] < array[minIndex]) {
        bars[minIndex].style.backgroundColor = "#22d3ee";

        minIndex = j;

        bars[minIndex].style.backgroundColor = "#ffc107";
      } else {
        bars[j].style.backgroundColor = "#22d3ee";
      }
    }

    if (minIndex !== i) {
      [array[i], array[minIndex]] = [array[minIndex], array[i]];

      [bars[i].style.height, bars[minIndex].style.height] = [
        bars[minIndex].style.height,
        bars[i].style.height,
      ];

      [bars[i].dataset.value, bars[minIndex].dataset.value] = [
        bars[minIndex].dataset.value,
        bars[i].dataset.value,
      ];

      if (!(await animationStep(runId))) return;
    }

    bars[i].style.backgroundColor = "#198754";
  }

  bars.forEach((bar) => {
    bar.style.backgroundColor = "#198754";
  });
}
