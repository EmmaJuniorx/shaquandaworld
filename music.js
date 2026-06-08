document.getElementById("yr").textContent = new Date().getFullYear();

const songs = [
  { name: "Die With A Smile",     artist: "Lady Gaga & Bruno Mars", spotify: "https://open.spotify.com/track/2plbrEY59IikOBgBGLjaoe" },
  { name: "saturn",               artist: "SZA",                    spotify: "https://open.spotify.com/track/0cQDCDCFPQBbSrMcCPFxbV" },
  { name: "Snooze",               artist: "SZA",                    spotify: "https://open.spotify.com/track/4iZ4pt7kvcaH6Yo8UoZ4s2" },
  { name: "Golden Hour",          artist: "JVKE",                   spotify: "https://open.spotify.com/track/5odlY52u43F5BjByhxg7wg" },
  { name: "Softly",               artist: "Kiana Ledé",             spotify: "https://open.spotify.com/track/6gDcObXDsVBjFVxFcBkJMm" },
  { name: "Ceilings",             artist: "Lizzy McAlpine",         spotify: "https://open.spotify.com/track/3WMj8moIAXJhHsyLaqIIHI" },
  { name: "I Love You So",        artist: "The Walters",            spotify: "https://open.spotify.com/track/3vv9phHPQFGsDlKTmYFHhL" },
  { name: "Telepatía",            artist: "Kali Uchis",             spotify: "https://open.spotify.com/track/33yAEWOBBOVDTCXMoFJzRo" },
  { name: "before he cheats",     artist: "Carrie Underwood",       spotify: "https://open.spotify.com/track/7sOR7gk6XRiAIWCHDg2n4M" },
  { name: "Peaches",              artist: "Justin Bieber",          spotify: "https://open.spotify.com/track/4iJyoBOLtHqaWYs3vyWFQB" },
];

let current = 0;
let playing  = false;
let progress = 0;
let timer    = null;

function loadSong(idx) {
  current = idx;
  const s = songs[idx];
  document.getElementById("playerTrack").textContent  = s.name;
  document.getElementById("playerArtist").textContent = s.artist;
  document.getElementById("spotifyLink").href         = s.spotify;
  document.querySelectorAll(".playlist-item").forEach((el, i) =>
    el.classList.toggle("active", i === idx)
  );
  progress = 0;
  document.getElementById("barFill").style.width = "0%";
}

function togglePlay() {
  playing = !playing;
  const icon = document.getElementById("playIcon");
  const art  = document.getElementById("playerArt");
  icon.className = playing ? "fa-solid fa-pause" : "fa-solid fa-play";
  art.classList.toggle("playing", playing);
  if (playing) {
    timer = setInterval(() => {
      progress = Math.min(progress + 0.3, 100);
      document.getElementById("barFill").style.width = progress + "%";
      if (progress >= 100) { clearInterval(timer); nextSong(); }
    }, 300);
  } else {
    clearInterval(timer);
  }
}

function nextSong() {
  clearInterval(timer);
  playing = false;
  document.getElementById("playIcon").className = "fa-solid fa-play";
  document.getElementById("playerArt").classList.remove("playing");
  loadSong((current + 1) % songs.length);
}

function prevSong() {
  clearInterval(timer);
  playing = false;
  document.getElementById("playIcon").className = "fa-solid fa-play";
  document.getElementById("playerArt").classList.remove("playing");
  loadSong((current - 1 + songs.length) % songs.length);
}

function buildPlaylist() {
  const grid = document.getElementById("playlistGrid");
  grid.innerHTML = songs.map((s, i) => `
    <div class="playlist-item ${i === 0 ? 'active' : ''}" onclick="loadSong(${i})">
      <span class="playlist-num">${i + 1}</span>
      <div class="playlist-info">
        <div class="playlist-name">${s.name}</div>
        <div class="playlist-artist">${s.artist}</div>
      </div>
      <a href="${s.spotify}" target="_blank" style="color:var(--text-3);font-size:0.85rem;transition:color 0.2s"
         onmouseover="this.style.color='#1DB954'" onmouseout="this.style.color='var(--text-3)'"
         onclick="event.stopPropagation()">
        <i class="fa-brands fa-spotify"></i>
      </a>
    </div>`).join('');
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
  buildPlaylist();
  loadSong(0);
});
