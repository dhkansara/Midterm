// js/main.js

function calculatePower() {
  const inputEl = document.getElementById('numberInput');
  const outputEl = document.getElementById('output');
  const raw = inputEl.value;
  const n = Number(raw);

  if (!Number.isInteger(n) || n < 0) {
    outputEl.textContent = 'Please enter a non-negative integer.';
    return;
  }

  // factorial loop
  let result = 1n; // using BigInt for larger integers
  for (let i = 1n; i <= BigInt(n); i++) {
    result *= i;
  }

  // show result
  outputEl.textContent = `${n}! = ${result.toString()}`;
}

// Theme switching (buttons with data-bs-theme-value)
document.querySelectorAll('[data-bs-theme-value]').forEach(btn => {
  btn.addEventListener('click', () => {
    const val = btn.getAttribute('data-bs-theme-value');
    document.documentElement.setAttribute('data-bs-theme', val);
    // optionally store preference
    localStorage.setItem('theme', val);
  });
});

// on load, reapply stored theme
document.addEventListener('DOMContentLoaded', () => {
  const saved = localStorage.getItem('theme');
  if (saved) document.documentElement.setAttribute('data-bs-theme', saved);
});
