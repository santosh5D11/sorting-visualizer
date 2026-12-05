function swap(el1, el2) {
  const height1 = el1.style.height;
  const height2 = el2.style.height;

  el1.style.height = height2;
  el2.style.height = height1;

  const value1 = el1.dataset.value;
  const value2 = el2.dataset.value;

  el1.dataset.value = value2;
  el2.dataset.value = value1;
}

async function bubbleSort(runId) {
  const bars = document.querySelectorAll(".bar");

  for (let i = 0; i < bars.length; i++) {
    for (let j = 0; j < bars.length - i - 1; j++) {
      bars[j].style.backgroundColor = "#dc3545";
      bars[j + 1].style.backgroundColor = "#dc3545";

      if (!(await animationStep(runId))) return;

      if (array[j] > array[j + 1]) {
        swap(bars[j], bars[j + 1]);

        [array[j], array[j + 1]] = [array[j + 1], array[j]];
      }

      bars[j].style.backgroundColor = "#22d3ee";
      bars[j + 1].style.backgroundColor = "#22d3ee";
    }

    bars[bars.length - i - 1].style.backgroundColor = "#198754";
  }

  if (bars.length > 0) {
    bars[0].style.backgroundColor = "#198754";
  }
}
