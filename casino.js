document.getElementById("spin-btn").addEventListener("click", function () {
  const num1 = Math.floor(Math.random() * 10);
  const num2 = Math.floor(Math.random() * 10);
  const num3 = Math.floor(Math.random() * 10);

  document.getElementById("slot1").textContent = num1;
  document.getElementById("slot2").textContent = num2;
  document.getElementById("slot3").textContent = num3;

  if (num1 === num2 && num2 === num3) {
    setTimeout(() => {
      alert(`ДЖЕКПОТ! ${num1}!`);
    }, 100);
  }
});
