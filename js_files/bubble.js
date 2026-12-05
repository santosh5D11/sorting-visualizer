function wait(delay) {
  return new Promise((resolve) => setTimeout(resolve, delay));
}

// Swap two bars
// Swap two bars
function swap(el1, el2) {
  const height1 = window.getComputedStyle(el1).height;
  const height2 = window.getComputedStyle(el2).height;

  el1.style.height = height2;
  el2.style.height = height1;

  // Swap displayed numbers
  const value1 = el1.dataset.value;
  const value2 = el2.dataset.value;

  el1.dataset.value = value2;
  el2.dataset.value = value1;
}

// function swap(el1, el2) {
//   const height1 = window.getComputedStyle(el1).height;
//   const height2 = window.getComputedStyle(el2).height;

//   el1.style.height = height2;
//   el2.style.height = height1;
// }

// Bubble Sort
async function bubbleSort() {
  console.log("Bubble sort started !");

  if (isSorting) return;

  isSorting = true;

  const bars = document.querySelectorAll(".bar");

  const delay = 300;

  const newArrayButton = document.getElementById("new_array");
  const bubbleButton = document.getElementById("bubble");

  newArrayButton.disabled = true;
  bubbleButton.disabled = true;

  for (let i = 0; i < bars.length; i++) {
    for (let j = 0; j < bars.length - i - 1; j++) {
      // Highlight compared bars
      bars[j].style.backgroundColor = "red";
      bars[j + 1].style.backgroundColor = "red";

      await wait(delay);

      // Compare and swap
      if (array[j] > array[j + 1]) {
        swap(bars[j], bars[j + 1]);

        let temp = array[j];
        array[j] = array[j + 1];
        array[j + 1] = temp;
      }

      // Restore original color
      bars[j].style.backgroundColor = "#0dcaf0";
      bars[j + 1].style.backgroundColor = "#0dcaf0";
    }

    // Mark sorted bar green
    bars[bars.length - i - 1].style.backgroundColor = "green";
  }

  if (bars.length > 0) {
    bars[0].style.backgroundColor = "green";
  }

  newArrayButton.disabled = false;
  bubbleButton.disabled = false;

  isSorting = false;
}

// Bubble Sort button event listener
document.getElementById("bubble").addEventListener("click", bubbleSort);
