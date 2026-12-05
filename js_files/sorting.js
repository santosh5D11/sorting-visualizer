let array = [];

let isSorting = false;

function generateArray() {
  if (isSorting) return;

  array = [];

  const container = document.getElementById("array_container");

  container.innerHTML = "";

  // Generate 100 random numbers
  for (let i = 0; i < 10; i++) {
    let randomNumber = Math.floor(Math.random() * 101);

    array.push(randomNumber);
  }

  // Create bars
  for (let i = 0; i < array.length; i++) {
    let bar = document.createElement("div");

    bar.classList.add("bar");

    bar.style.height = array[i] + "%";

    bar.dataset.value = array[i];

    container.appendChild(bar);
  }
}

// Generate array when page loads
generateArray();

// New Array button
document.getElementById("new_array").addEventListener("click", generateArray);
