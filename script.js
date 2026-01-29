let energy;
let running = false;

function randomStat() {
  return Math.floor(Math.random() * 5) + 1;
}

function makeBar(value) {
  return "█".repeat(value) + "░".repeat(5 - value);
}

window.onload = () => {
  energy = randomStat();

  // Energía aleatoria
  document.getElementById("energy").textContent = makeBar(energy);

  // Stats fijas
  document.getElementById("speed").textContent = makeBar(2);
  document.getElementById("motivation").textContent = makeBar(5);
};

function startRun() {
  if (running) return;
  running = true;

  const beep = document.getElementById("beep");
  beep.play();

  const interval = setInterval(() => {
    energy--;

    let energyEl = document.getElementById("energy");

    if (energy === 1) {
      energyEl.style.color = "red";
    }

    if (energy > 0) {
      energyEl.textContent = makeBar(energy);
    }

    if (energy <= 0) {
      energyEl.textContent = "EMPTY";

      setTimeout(() => {
        alert("💀 RUNNER DOWN\nCONTINUE? Y/N");
      }, 300);

      clearInterval(interval);
    }

  }, 1000);
}

/* Easter egg */

document.body.addEventListener("click", () => {
  console.log("BUFF ACTIVADO: orgullo +10");
});
