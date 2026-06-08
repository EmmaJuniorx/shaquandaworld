document.getElementById("yr").textContent = new Date().getFullYear();

const messages = [
  "You are the kind of person that makes ordinary moments feel like art.",
  "The world is genuinely better because you are in it, Shaquanda.",
  "You carry a rare kind of energy — the kind that makes rooms feel different when you walk in.",
  "Your taste, your style, your eye for beauty — nobody does it like you.",
  "You are not just pretty. You are interesting in the deepest way.",
  "The way you love the rain says everything about your soul — you find peace in what others run from.",
  "There is something magnetic about the way you see the world.",
  "You deserve every good thing without having to shrink yourself to receive it.",
  "Your creativity is a gift the world doesn't deserve but gets to enjoy anyway.",
  "You are someone's definition of cool without even trying.",
  "Rest easy today. You've already given so much just by being you.",
  "The softness you carry is not weakness — it is your superpower.",
  "You are growing into something extraordinary, even on the days you can't see it.",
  "Your eye for jewelry, for detail, for beauty — that's a whole art form.",
  "Every sketch you make is a little piece of your soul made visible.",
  "You are allowed to take up space. All of it. Without apology.",
  "Something about you just hits different and always will.",
  "You are more loved than you let yourself believe on quiet nights.",
  "The way you move through life — with that much grace — is genuinely rare.",
  "Today is yours. Own every second of it.",
  "You are not behind. You are exactly where your story needs you right now.",
  "Your presence is a gift people don't always know how to name, but they always feel.",
  "You are the kind of girl that inspires people without even knowing it.",
  "Even your overthinking is beautiful — it means you care deeply about everything.",
  "You are enough. Not almost enough. Not enough with conditions. Just — enough.",
  "The things that make you different are the exact things that make you unforgettable.",
  "You were made for more than ordinary, and deep down you already know that.",
  "Let yourself be loved today. You deserve it without having to earn it.",
  "Your sketch, your rain, your jewelry — every little thing about you tells a story.",
  "You are someone's favorite thought on a random Tuesday afternoon.",
  "Be gentle with yourself today. You are still becoming.",
  "There is a version of your future that is so beautiful it would make you cry to see it.",
  "You matter in ways that go far beyond what you can measure.",
  "The details you notice that others miss — that is what makes you an artist at heart.",
  "You are not too much. The right people will never make you feel like you are.",
  "Something good is making its way to you. Stay open.",
  "Your laugh, your mind, your taste — package deal that nobody else on earth has.",
  "On hard days, remember: you have survived everything that once felt unsurvivable.",
  "You are seen. Fully. Every beautiful, complicated, wonderful part of you.",
  "Today, do one thing just for you. No explanation needed."
];

function typeText(el, text, speed) {
  el.textContent = "";
  let i = 0;
  const tick = () => {
    if (i < text.length) { el.textContent += text[i++]; setTimeout(tick, speed); }
  };
  tick();
}

function typeName(el, name, speed) {
  el.innerHTML = "";
  let i = 0;
  const cursor = document.createElement("span");
  cursor.className = "cursor";
  el.appendChild(cursor);
  const tick = () => {
    if (i < name.length) {
      el.insertBefore(document.createTextNode(name[i++]), cursor);
      setTimeout(tick, speed);
    } else {
      setTimeout(() => cursor.style.display = "none", 2000);
    }
  };
  tick();
}

function loadDailyMessage() {
  const today = new Date().toDateString();
  const last  = localStorage.getItem("shq_lastMsgDate");
  let msg;
  if (last === today) {
    msg = localStorage.getItem("shq_todayMsg");
  } else {
    msg = messages[Math.floor(Math.random() * messages.length)];
    localStorage.setItem("shq_todayMsg", msg);
    localStorage.setItem("shq_lastMsgDate", today);
  }
  const el = document.getElementById("dailyMsg");
  if (el) setTimeout(() => typeText(el, msg, 32), 800);
}

function toggleMenu() {
  document.getElementById("mobileMenu").classList.toggle("open");
}

/* ── RAIN CANVAS ─────────────────────────── */
function initRain() {
  const canvas = document.getElementById("rain");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");

  function resize() {
    canvas.width  = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resize();
  window.addEventListener("resize", resize);

  const drops = Array.from({ length: 120 }, () => ({
    x: Math.random() * window.innerWidth,
    y: Math.random() * window.innerHeight,
    len: Math.random() * 18 + 8,
    speed: Math.random() * 3 + 2,
    opacity: Math.random() * 0.4 + 0.1,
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
      if (d.y > canvas.height) {
        d.y = -d.len;
        d.x = Math.random() * canvas.width;
      }
    });
    requestAnimationFrame(draw);
  }
  draw();
}

window.addEventListener("DOMContentLoaded", () => {
  initRain();
  loadDailyMessage();
  const nameEl = document.getElementById("heroName");
  if (nameEl) setTimeout(() => typeName(nameEl, "Shaquanda", 95), 200);
});
