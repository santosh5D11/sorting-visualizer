function insertionWait(delay) {
  return new Promise((resolve) => setTimeout(resolve, delay));
}

async function insertionSort() {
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
    if (n > 0) {
      bars[0].style.backgroundColor = "#198754";
    }

    for (let i = 1; i < n; i++) {
      let key = array[i];
      let keyHeight = bars[i].style.height;
      let j = i - 1;

      bars[i].style.backgroundColor = "#ffc107";

      await insertionWait(delay);

      while (j >= 0 && array[j] > key) {
        bars[j].style.backgroundColor = "#dc3545";

        // Shift array element
        array[j + 1] = array[j];

        // Shift bar height
        bars[j + 1].style.height = bars[j].style.height;

        // Update displayed number
        bars[j + 1].dataset.value = bars[j].dataset.value;

        await insertionWait(delay);

        bars[j].style.backgroundColor = "#198754";

        j--;
      }

      // Insert key into correct position
      array[j + 1] = key;

      // Update bar height
      bars[j + 1].style.height = keyHeight;

      // Update displayed number
      bars[j + 1].dataset.value = key;

      bars[i].style.backgroundColor = "#198754";

      await insertionWait(delay);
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

// Insertion Sort button event
document.getElementById("insertion").addEventListener("click", insertionSort);
