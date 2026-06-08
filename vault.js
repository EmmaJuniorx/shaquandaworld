document.getElementById("yr").textContent = new Date().getFullYear();

const moodMeta = {
  happy:    { icon: "fa-face-smile-beam",    color: "#f7c948", label: "Happy"    },
  soft:     { icon: "fa-heart",              color: "#d16fa0", label: "Soft"     },
  sad:      { icon: "fa-face-sad-tear",      color: "#9b6dff", label: "Sad"      },
  grateful: { icon: "fa-hand-holding-heart", color: "#c9a84c", label: "Grateful" }
};

let selectedMood = null;

function selectMood(mood) {
  selectedMood = mood;
  document.querySelectorAll(".mood-btn").forEach(btn =>
    btn.classList.toggle("mood-active", btn.dataset.mood === mood)
  );
}

function typeText(el, text, speed) {
  el.textContent = "";
  let i = 0;
  const tick = () => { if (i < text.length) { el.textContent += text[i++]; setTimeout(tick, speed); } };
  tick();
}

function timeAgo(time) {
  const diff = Date.now() - time;
  const m = Math.floor(diff / 60000);
  const h = Math.floor(diff / 3600000);
  const d = Math.floor(diff / 86400000);
  if (d > 0) return `${d}d ago`;
  if (h > 0) return `${h}h ago`;
  if (m > 0) return `${m}m ago`;
  return "just now";
}

function launchConfetti() {
  const colors = ["#9b6dff", "#d16fa0", "#c9a84c", "#f0ecff", "#ffffff"];
  for (let i = 0; i < 72; i++) {
    const dot = document.createElement("div");
    dot.className = "confetti-dot";
    dot.style.cssText = `
      left:${Math.random()*100}vw;
      background:${colors[Math.floor(Math.random()*colors.length)]};
      width:${Math.random()*8+5}px;height:${Math.random()*8+5}px;
      border-radius:${Math.random()>.5?"50%":"2px"};
      animation-duration:${Math.random()*1.2+0.9}s;
      animation-delay:${Math.random()*0.4}s;`;
    document.body.appendChild(dot);
    dot.addEventListener("animationend", () => dot.remove());
  }
}

function addMemory() {
  const title = document.getElementById("title").value.trim();
  const text  = document.getElementById("text").value.trim();
  if (!title && !text) return;
  const memory = { title, text, mood: selectedMood, time: Date.now(), favorite: false, pinned: false };
  let memories = JSON.parse(localStorage.getItem("shq_memories")) || [];
  memories.push(memory);
  localStorage.setItem("shq_memories", JSON.stringify(memories));
  document.getElementById("title").value = "";
  document.getElementById("text").value  = "";
  selectedMood = null;
  document.querySelectorAll(".mood-btn").forEach(b => b.classList.remove("mood-active"));
  launchConfetti();
  loadMemories();
  loadMemoryOfTheDay();
}

function editMemory(index, field, value) {
  let memories = JSON.parse(localStorage.getItem("shq_memories")) || [];
  memories[index][field] = value;
  localStorage.setItem("shq_memories", JSON.stringify(memories));
}

function deleteMemory(index) {
  let memories = JSON.parse(localStorage.getItem("shq_memories")) || [];
  memories.splice(index, 1);
  localStorage.setItem("shq_memories", JSON.stringify(memories));
  loadMemories();
}

function toggleFav(index) {
  let memories = JSON.parse(localStorage.getItem("shq_memories")) || [];
  memories[index].favorite = !memories[index].favorite;
  localStorage.setItem("shq_memories", JSON.stringify(memories));
  loadMemories();
}

function togglePin(index) {
  let memories = JSON.parse(localStorage.getItem("shq_memories")) || [];
  memories[index].pinned = !memories[index].pinned;
  localStorage.setItem("shq_memories", JSON.stringify(memories));
  loadMemories();
}

function sortMemories(memories) {
  return memories.sort((a, b) => (b.pinned - a.pinned) || (b.favorite - a.favorite));
}

function buildCard(m, index) {
  const mood = m.mood && moodMeta[m.mood];
  const moodBadge = mood
    ? `<span class="badge mood-badge" style="--mc:${mood.color}"><i class="fa-solid ${mood.icon}"></i> ${mood.label}</span>`
    : "";
  return `
    <div class="memory-card ${m.pinned ? 'is-pinned' : ''} ${m.favorite ? 'is-favorite' : ''}">
      <div class="memory-meta">
        <span class="memory-time"><i class="fa-regular fa-clock"></i> ${timeAgo(m.time)}</span>
        ${m.pinned   ? '<span class="badge badge-pin"><i class="fa-solid fa-thumbtack"></i> Pinned</span>'  : ''}
        ${m.favorite ? '<span class="badge badge-fav"><i class="fa-solid fa-heart"></i> Favorite</span>' : ''}
        ${moodBadge}
      </div>
      <div class="memory-title" contenteditable="true" onblur="editMemory(${index},'title',this.innerText)">${m.title}</div>
      <div class="memory-body"  contenteditable="true" onblur="editMemory(${index},'text', this.innerText)">${m.text}</div>
      <div class="memory-actions">
        <button class="act-btn ${m.favorite ? 'fav-active' : ''}" onclick="toggleFav(${index})">
          <i class="fa-${m.favorite ? 'solid' : 'regular'} fa-heart"></i> ${m.favorite ? 'Unfav' : 'Favorite'}
        </button>
        <button class="act-btn ${m.pinned ? 'pin-active' : ''}" onclick="togglePin(${index})">
          <i class="fa-solid fa-thumbtack"></i> ${m.pinned ? 'Unpin' : 'Pin'}
        </button>
        <button class="act-btn del" onclick="deleteMemory(${index})">
          <i class="fa-regular fa-trash-can"></i> Delete
        </button>
      </div>
    </div>`;
}

function loadMemories() {
  const container = document.getElementById("memories");
  let memories = JSON.parse(localStorage.getItem("shq_memories")) || [];
  sortMemories(memories);
  document.getElementById("counter").innerText =
    `${memories.length} ${memories.length === 1 ? 'memory' : 'memories'}`;
  container.innerHTML = memories.map((m, i) => buildCard(m, i)).join('');
}

function searchMemories() {
  const query = document.getElementById("search").value.toLowerCase();
  const container = document.getElementById("memories");
  let memories = JSON.parse(localStorage.getItem("shq_memories")) || [];
  sortMemories(memories);
  const filtered = memories.filter(m =>
    m.title.toLowerCase().includes(query) ||
    m.text.toLowerCase().includes(query)  ||
    (m.mood && m.mood.includes(query))
  );
  document.getElementById("counter").innerText = query
    ? `${filtered.length} of ${memories.length} memories`
    : `${memories.length} ${memories.length === 1 ? 'memory' : 'memories'}`;
  container.innerHTML = filtered.map(m => {
    const ri = memories.findIndex(mem => mem.time === m.time);
    return buildCard(m, ri);
  }).join('');
}

function loadMemoryOfTheDay() {
  const memories = JSON.parse(localStorage.getItem("shq_memories")) || [];
  if (!memories.length) return;
  const today    = new Date().toDateString();
  const lastMotd = localStorage.getItem("shq_lastMotdDate");
  let idx;
  if (lastMotd === today) {
    idx = parseInt(localStorage.getItem("shq_motdIndex"), 10);
  } else {
    idx = Math.floor(Math.random() * memories.length);
    localStorage.setItem("shq_motdIndex", idx);
    localStorage.setItem("shq_lastMotdDate", today);
  }
  const m = memories[idx];
  if (!m) return;
  document.getElementById("motdCard").style.display = "block";
  document.getElementById("motdTime").textContent   = timeAgo(m.time);
  setTimeout(() => typeText(document.getElementById("motdTitle"), m.title, 42), 400);
  setTimeout(() => typeText(document.getElementById("motdBody"),  m.text,  26), 800);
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
  loadMemories();
  loadMemoryOfTheDay();
});
