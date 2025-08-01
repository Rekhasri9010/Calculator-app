function appendValue(val) {
  document.getElementById("display").value += val;
}

function clearDisplay() {
  document.getElementById("display").value = '';
}

function backspace() {
  const display = document.getElementById("display");
  display.value = display.value.slice(0, -1);
}

function calculate() {
  const display = document.getElementById("display");
  try {
    const result = eval(display.value);
    addToHistory(display.value + " = " + result);
    display.value = result;
  } catch {
    alert("Invalid Expression");
  }
}

function calculatePercentage() {
  const display = document.getElementById("display");
  try {
    display.value = eval(display.value) / 100;
  } catch {
    alert("Invalid Expression");
  }
}

function squareRoot() {
  const display = document.getElementById("display");
  try {
    display.value = Math.sqrt(eval(display.value));
  } catch {
    alert("Invalid Expression");
  }
}

function reciprocal() {
  const display = document.getElementById("display");
  try {
    display.value = 1 / eval(display.value);
  } catch {
    alert("Invalid Expression");
  }
}

function copyResult() {
  const display = document.getElementById("display");
  navigator.clipboard.writeText(display.value).then(() => {
    alert("Copied to clipboard!");
  });
}

function power() {
  const base = prompt("Enter base:");
  const exponent = prompt("Enter exponent:");
  if (base !== null && exponent !== null) {
    const result = Math.pow(Number(base), Number(exponent));
    document.getElementById("display").value = result;
    addToHistory(`${base}^${exponent} = ${result}`);
  }
}

function log10() {
  const display = document.getElementById("display");
  display.value = Math.log10(eval(display.value));
}

function ln() {
  const display = document.getElementById("display");
  display.value = Math.log(eval(display.value));
}

function sin() {
  const display = document.getElementById("display");
  display.value = Math.sin(eval(display.value) * Math.PI / 180);
}

function cos() {
  const display = document.getElementById("display");
  display.value = Math.cos(eval(display.value) * Math.PI / 180);
}

function tan() {
  const display = document.getElementById("display");
  display.value = Math.tan(eval(display.value) * Math.PI / 180);
}

// History and LocalStorage
function addToHistory(entry) {
  const historyList = document.getElementById("historyList");
  const li = document.createElement("li");
  li.textContent = entry;
  historyList.prepend(li);

  const saved = JSON.parse(localStorage.getItem("calcHistory")) || [];
  saved.unshift(entry);
  localStorage.setItem("calcHistory", JSON.stringify(saved.slice(0, 10)));
}

function loadHistory() {
  const saved = JSON.parse(localStorage.getItem("calcHistory")) || [];
  const historyList = document.getElementById("historyList");
  saved.forEach(entry => {
    const li = document.createElement("li");
    li.textContent = entry;
    historyList.appendChild(li);
  });
}

window.onload = loadHistory;

document.addEventListener("keydown", function (event) {
  const key = event.key;
  const validKeys = '0123456789+-*/.';

  if (validKeys.includes(key)) {
    appendValue(key);
  } else if (key === 'Enter') {
    calculate();
  } else if (key === 'Backspace') {
    backspace();
  } else if (key === 'Escape') {
    clearDisplay();
  }
});

// Dark Mode
document.getElementById("darkModeToggle").addEventListener("change", function () {
  document.body.classList.toggle("dark", this.checked);
});
