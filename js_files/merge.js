function mergeWait(delay) {
  return new Promise((resolve) => setTimeout(resolve, delay));
}

async function mergeSortHelper(left, right, bars, delay) {
  if (left >= right) return;

  const mid = Math.floor((left + right) / 2);

  // Divide the array into two halves
  await mergeSortHelper(left, mid, bars, delay);
  await mergeSortHelper(mid + 1, right, bars, delay);

  // Merge the two sorted halves
  await merge(left, mid, right, bars, delay);
}

async function merge(left, mid, right, bars, delay) {
  let tempArray = [];
  let i = left;
  let j = mid + 1;

  // Compare elements from both halves
  while (i <= mid && j <= right) {
    bars[i].style.backgroundColor = "#dc3545";
    bars[j].style.backgroundColor = "#ffc107";

    await mergeWait(delay);

    if (array[i] <= array[j]) {
      tempArray.push(array[i]);
      i++;
    } else {
      tempArray.push(array[j]);
      j++;
    }
  }

  // Copy remaining elements from left half
  while (i <= mid) {
    tempArray.push(array[i]);
    i++;
  }

  // Copy remaining elements from right half
  while (j <= right) {
    tempArray.push(array[j]);
    j++;
  }

  // Update original array and bars
  for (let k = 0; k < tempArray.length; k++) {
    array[left + k] = tempArray[k];

    bars[left + k].style.height = tempArray[k] + "%";
    bars[left + k].dataset.value = tempArray[k];

    bars[left + k].style.backgroundColor = "#198754";

    await mergeWait(delay);
  }
}

async function mergeSort() {
  if (isSorting) return;

  isSorting = true;

  const bars = document.querySelectorAll(".bar");
  const buttons = document.querySelectorAll(".sort, #new_array");

  buttons.forEach((button) => {
    button.disabled = true;
  });

  try {
    const delay = 500;

    await mergeSortHelper(0, array.length - 1, bars, delay);

    // Mark all bars as sorted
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

// Merge Sort button event
document.getElementById("merge").addEventListener("click", mergeSort);
