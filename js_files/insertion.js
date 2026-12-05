async function insertionSort(runId) {
  const bars = document.querySelectorAll(".bar");
  const n = array.length;

  if (n > 0) {
    bars[0].style.backgroundColor = "#198754";
  }

  for (let i = 1; i < n; i++) {
    const key = array[i];
    const keyHeight = bars[i].style.height;

    let j = i - 1;

    bars[i].style.backgroundColor = "#ffc107";

    if (!(await animationStep(runId))) return;

    while (j >= 0 && array[j] > key) {
      bars[j].style.backgroundColor = "#dc3545";

      array[j + 1] = array[j];

      bars[j + 1].style.height = bars[j].style.height;
      bars[j + 1].dataset.value = bars[j].dataset.value;

      if (!(await animationStep(runId))) return;

      bars[j].style.backgroundColor = "#198754";

      j--;
    }

    array[j + 1] = key;

    bars[j + 1].style.height = keyHeight;
    bars[j + 1].dataset.value = key;

    bars[i].style.backgroundColor = "#198754";

    if (!(await animationStep(runId))) return;
  }

  bars.forEach((bar) => {
    bar.style.backgroundColor = "#198754";
  });
}
