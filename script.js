const canvas = document.getElementById("matrix");
const ctx = canvas.getContext("2d");
const chars = "アカサタナハマヤラワ012345789ABCDEFGHIJKLMNOPQRSTUVWXYZ$+-*/<>=";
const christmasMusic = document.getElementById("christmas-music");
let fontSize = 15;
let columns = 0;
let drops = [];

function resizeMatrix() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  columns = Math.floor(canvas.width / fontSize);
  drops = Array(columns).fill(1).map(() => Math.random() * -40);
}
function drawMatrix() {
  ctx.fillStyle = "rgba(1, 5, 2, 0.09)";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = "#55ff78";
  ctx.font = `${fontSize}px monospace`;
  for (let i = 0; i < drops.length; i++) {
    const char = chars[Math.floor(Math.random() * chars.length)];
    ctx.fillText(char, i * fontSize, drops[i] * fontSize);
    if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) drops[i] = 0;
    drops[i]++;
  }
  requestAnimationFrame(drawMatrix);
}
resizeMatrix();
drawMatrix();
window.addEventListener("resize", resizeMatrix);

const form = document.getElementById("name-form");
const nameInput = document.getElementById("name-input");
const welcome = document.getElementById("welcome");
const loading = document.getElementById("loading");
const reveal = document.getElementById("reveal");
const log = document.getElementById("loading-log");
const bar = document.getElementById("progress-bar");
const status = document.getElementById("loading-status");
const greeting = document.getElementById("greeting");
const restart = document.getElementById("restart");

const messages = [
  "LOADING CHRISTMAS MODULES............. OK",
  "SEARCHING FOR GOOD VIBES.............. OK",
  "CONNECTING TO THE NORTH POLE.......... OK",
  "DOWNLOADING SNOW.EXE.................. OK",
  "PREPARING A SPECIAL MESSAGE........... OK",
  "RENDERING CHRISTMAS TREE.............. OK"
];

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const name = nameInput.value.trim().replace(/[<>]/g, "");
  if (!name) {
    nameInput.focus();
    return;
  }
  welcome.classList.add("hidden");
  loading.classList.remove("hidden");
  let progress = 0;
  let line = 0;
  log.textContent = "";
  const interval = setInterval(() => {
    if (line < messages.length) {
      log.textContent += (line ? "\n" : "") + "> " + messages[line];
      line++;
    }
    progress = Math.min(100, progress + 17);
    bar.style.width = `${progress}%`;
    if (progress >= 100) {
      clearInterval(interval);
      status.textContent = "SYSTEM READY. WISHING YOU A MERRY CHRISTMAS...";
setTimeout(() => {
  loading.classList.add("hidden");
  reveal.classList.remove("hidden");
  greeting.textContent = `MERRY CHRISTMAS, ${name.toUpperCase()}!`;

  // Inicia a música natalina
  christmasMusic.currentTime = 0;

  christmasMusic.play().catch(error => {
    console.log("Reprodução automática bloqueada:", error);
    document.getElementById("music-button").classList.remove("hidden");
  });

}, 900);
    }
  }, 480);
});

restart.addEventListener("click", () => {
  reveal.classList.add("hidden");
  loading.classList.add("hidden");
  welcome.classList.remove("hidden");
  nameInput.value = "";
  bar.style.width = "0%";
  nameInput.focus();
});
