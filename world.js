document.getElementById("yr").textContent = new Date().getFullYear();

const fields = ["mood", "obsession", "food", "jewelry", "sketch", "rain", "word", "love"];

function saveWorld(key) {
  const val = document.getElementById(key).value.trim();
  if (!val) return;
  localStorage.setItem("shq_world_" + key, val);
  const btn = document.querySelector(`[onclick="saveWorld('${key}')"]`);
  btn.innerHTML = '<i class="fa-solid fa-check"></i> Saved';
  btn.style.background = "var(--purple)";
  btn.style.color = "#fff";
  setTimeout(() => {
    btn.innerHTML = '<i class="fa-solid fa-check"></i>';
    btn.style.background = "";
    btn.style.color = "";
  }, 1800);
}

function loadWorld() {
  fields.forEach(key => {
    const saved = localStorage.getItem("shq_world_" + key);
    if (saved) document.getElementById(key).value = saved;
  });
}

function toggleMenu() {
  document.getElementById("mobileMenu").classList.toggle("open");
}

function initRain() {
  const canvas = document.getElementById("rain");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  function resize() { canvas.width = window.innerWidth; canvas.height = window.innerHeight; }
  resize();
  window.addEventListener("resize", resize);
  const drops = Array.from({ length: 100 }, () => ({
    x: Math.random() * window.innerWidth,
    y: Math.random() * window.innerHeight,
    len: Math.random() * 18 + 8,
    speed: Math.random() * 3 + 2,
    opacity: Math.random() * 0.35 + 0.08,
    width: Math.random() * 0.8 + 0.3
  }));
  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    drops.forEach(d => {
      ctx.beginPath();
      ctx.moveTo(d.x, d.y);
      ctx.lineTo(d.x - 1, d.y + d.len);
      ctx.strokeStyle = `rgba(155,109,255,${d.opacity})`;
      ctx.lineWidth = d.width;
      ctx.stroke();
      d.y += d.speed;
      if (d.y > canvas.height) { d.y = -d.len; d.x = Math.random() * canvas.width; }
    });
    requestAnimationFrame(draw);
  }
  draw();
}

window.addEventListener("DOMContentLoaded", () => {
  initRain();
  loadWorld();
});
