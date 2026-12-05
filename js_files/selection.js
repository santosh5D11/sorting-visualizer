function selectionWait(delay) {
  return new Promise((resolve) => setTimeout(resolve, delay));
}

async function selectionSort() {
  if (isSorting) return;

  isSorting = true;

  const bars = document.querySelectorAll(".bar");
  const buttons = document.querySelectorAll(".sort, #new_array");

  buttons.forEach((button) => {
    button.disabled = true;
  });

  const delay = 200;
  const n = array.length;

  try {
    for (let i = 0; i < n; i++) {
      let minIndex = i;

      bars[minIndex].style.backgroundColor = "#ffc107";

      for (let j = i + 1; j < n; j++) {
        bars[j].style.backgroundColor = "#dc3545";

        await selectionWait(delay);

        if (array[j] < array[minIndex]) {
          bars[minIndex].style.backgroundColor = "#0dcaf0";

          minIndex = j;

          bars[minIndex].style.backgroundColor = "#ffc107";
        } else {
          bars[j].style.backgroundColor = "#0dcaf0";
        }
      }

      // Swap the minimum element with the current element
      if (minIndex !== i) {
        let temp = array[i];
        array[i] = array[minIndex];
        array[minIndex] = temp;

        // Swap bar heights
        let tempHeight = bars[i].style.height;
        bars[i].style.height = bars[minIndex].style.height;
        bars[minIndex].style.height = tempHeight;

        // Swap displayed numbers
        let tempValue = bars[i].dataset.value;
        bars[i].dataset.value = bars[minIndex].dataset.value;
        bars[minIndex].dataset.value = tempValue;

        // let tempHeight = bars[i].style.height;
        // bars[i].style.height = bars[minIndex].style.height;
        // bars[minIndex].style.height = tempHeight;

        await selectionWait(delay);
      }

      bars[i].style.backgroundColor = "#198754";
    }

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

// Selection Sort button event
document.getElementById("selection").addEventListener("click", selectionSort);
