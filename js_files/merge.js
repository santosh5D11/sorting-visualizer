async function mergeSortHelper(left, right, bars, runId) {
  if (left >= right) return true;

  const mid = Math.floor((left + right) / 2);

  if (!(await mergeSortHelper(left, mid, bars, runId))) {
    return false;
  }

  if (!(await mergeSortHelper(mid + 1, right, bars, runId))) {
    return false;
  }

  return await merge(left, mid, right, bars, runId);
}

async function merge(left, mid, right, bars, runId) {
  const tempArray = [];

  let i = left;
  let j = mid + 1;

  while (i <= mid && j <= right) {
    bars[i].style.backgroundColor = "#dc3545";
    bars[j].style.backgroundColor = "#ffc107";

    if (!(await animationStep(runId))) return false;

    if (array[i] <= array[j]) {
      tempArray.push(array[i]);
      i++;
    } else {
      tempArray.push(array[j]);
      j++;
    }
  }

  while (i <= mid) {
    tempArray.push(array[i]);
    i++;
  }

  while (j <= right) {
    tempArray.push(array[j]);
    j++;
  }

  for (let k = 0; k < tempArray.length; k++) {
    array[left + k] = tempArray[k];

    bars[left + k].style.height = tempArray[k] + "%";
    bars[left + k].dataset.value = tempArray[k];
    bars[left + k].style.backgroundColor = "#198754";

    if (!(await animationStep(runId))) return false;
  }

  return true;
}

async function mergeSort(runId) {
  const bars = document.querySelectorAll(".bar");

  const completed = await mergeSortHelper(0, array.length - 1, bars, runId);

  if (!completed) return;

  bars.forEach((bar) => {
    bar.style.backgroundColor = "#198754";
  });
}
