const intro = document.getElementById("intro");
document.getElementById("openExperience").addEventListener("click", () => {
  intro.classList.add("hidden");
  setTimeout(() => intro.remove(), 1100);
  document.querySelectorAll(".reveal").forEach((e) => observer.observe(e));
  burstConfetti(110);
});
const observer = new IntersectionObserver(
  (entries) =>
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("visible");
        observer.unobserve(e.target);
      }
    }),
  { threshold: 0.12 },
);
document.querySelectorAll(".reveal").forEach((e) => observer.observe(e));
// Original ambient melody synthesized in-browser; no external/copyrighted audio.
let audioCtx = null,
  musicTimer = null,
  musicOn = false,
  noteIndex = 0;
const musicToggle = document.getElementById("musicToggle"),
  musicLabel = document.getElementById("musicLabel"),
  notes = [261.63, 329.63, 392, 329.63, 293.66, 349.23, 440, 349.23];
function playNote(freq, start) {
  const o = audioCtx.createOscillator(),
    g = audioCtx.createGain(),
    f = audioCtx.createBiquadFilter();
  o.type = "sine";
  o.frequency.value = freq;
  f.type = "lowpass";
  f.frequency.value = 900;
  g.gain.setValueAtTime(0.0001, start);
  g.gain.exponentialRampToValueAtTime(0.035, start + 0.18);
  g.gain.exponentialRampToValueAtTime(0.0001, start + 2.1);
  o.connect(f);
  f.connect(g);
  g.connect(audioCtx.destination);
  o.start(start);
  o.stop(start + 2.2);
}
function startMusic() {
  if (!audioCtx)
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  audioCtx.resume();
  musicOn = true;
  musicLabel.textContent = "Music on";
  musicToggle.classList.add("active");
  playNote(130.81, audioCtx.currentTime);
  musicTimer = setInterval(() => {
    playNote(notes[noteIndex % notes.length], audioCtx.currentTime);
    if (noteIndex % 4 === 0)
      playNote(
        notes[(noteIndex + 2) % notes.length] / 2,
        audioCtx.currentTime + 0.05,
      );
    noteIndex++;
  }, 1250);
}
function stopMusic() {
  musicOn = false;
  musicLabel.textContent = "Music off";
  musicToggle.classList.remove("active");
  clearInterval(musicTimer);
  if (audioCtx) audioCtx.suspend();
}
musicToggle.addEventListener("click", () =>
  musicOn ? stopMusic() : startMusic(),
);



const graduationDate = new Date(2026, 11, 6, 0, 0, 0); // December is month 11
const countdownMessage = document.getElementById("countdownMessage");

function updateCountdown() {
  const now = new Date();
  const difference = graduationDate.getTime() - now.getTime();

  if (difference <= 0) {
    document.getElementById("countdown").innerHTML =
      '<div class="graduated-message">🎓 Congratulations, graduate! Today is your day!</div>';
    countdownMessage.textContent = now.toDateString() === graduationDate.toDateString()
      ? "The big day is here. Let the celebration begin!"
      : "The celebration has started. Congratulations on your achievement!";
    return;
  }

  const days = Math.floor(difference / (1000 * 60 * 60 * 24));
  const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((difference / (1000 * 60)) % 60);
  const seconds = Math.floor((difference / 1000) % 60);

  document.getElementById("days").textContent = String(days).padStart(2, "0");
  document.getElementById("hours").textContent = String(hours).padStart(2, "0");
  document.getElementById("minutes").textContent = String(minutes).padStart(2, "0");
  document.getElementById("seconds").textContent = String(seconds).padStart(2, "0");
}
updateCountdown();
setInterval(updateCountdown, 1000);


const giftButton = document.getElementById("giftButton"),
  giftMessage = document.getElementById("giftMessage");
giftButton.addEventListener("click", () => {
  giftMessage.classList.toggle("show");
  giftButton.querySelector(".gift-hint").textContent =
    giftMessage.classList.contains("show")
      ? "A LITTLE LOVE FOR YOU"
      : "TAP TO UNWRAP";
  if (giftMessage.classList.contains("show")) burstConfetti(180);
});
const canvas = document.getElementById("confettiCanvas"),
  ctx = canvas.getContext("2d");
let particles = [],
  raf = null;
function resizeCanvas() {
  canvas.width = innerWidth * devicePixelRatio;
  canvas.height = innerHeight * devicePixelRatio;
  ctx.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0);
}
resizeCanvas();
addEventListener("resize", resizeCanvas);
function burstConfetti(n = 100) {
  const colors = ["#c8a45d", "#ead5a0", "#fff4d6", "#8e6c32", "#f5f0e7"];
  for (let i = 0; i < n; i++)
    particles.push({
      x: innerWidth * 0.5 + (Math.random() - 0.5) * 180,
      y: innerHeight * 0.42 + (Math.random() - 0.5) * 100,
      vx: (Math.random() - 0.5) * 9,
      vy: Math.random() * -8 - 2,
      size: Math.random() * 5 + 2,
      rot: Math.random() * 6.28,
      vr: (Math.random() - 0.5) * 0.2,
      life: 100 + Math.random() * 70,
      color: colors[Math.floor(Math.random() * colors.length)],
    });
  if (!raf) animateConfetti();
}
function animateConfetti() {
  ctx.clearRect(0, 0, innerWidth, innerHeight);
  particles = particles.filter((p) => p.life > 0 && p.y < innerHeight + 30);
  particles.forEach((p) => {
    p.x += p.vx;
    p.y += p.vy;
    p.vy += 0.13;
    p.vx *= 0.994;
    p.rot += p.vr;
    p.life--;
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.rot);
    ctx.fillStyle = p.color;
    ctx.globalAlpha = Math.min(1, p.life / 30);
    ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.65);
    ctx.restore();
  });
  if (particles.length) raf = requestAnimationFrame(animateConfetti);
  else {
    cancelAnimationFrame(raf);
    raf = null;
    ctx.clearRect(0, 0, innerWidth, innerHeight);
  }
}

// Small gold celebration effect
function celebrate() {
  const symbols = ["✦", "◆", "★", "✧"];
  for (let i = 0; i < 75; i++) {
    const piece = document.createElement("span");
    piece.className = "confetti-piece";
    piece.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    piece.style.left = Math.random() * 100 + "vw";
    piece.style.color = Math.random() > 0.5 ? "#e8cc8b" : "#fff0c5";
    piece.style.fontSize = (10 + Math.random() * 12) + "px";
    piece.style.animationDuration = (2.5 + Math.random() * 2) + "s";
    document.body.appendChild(piece);
    setTimeout(() => piece.remove(), 5000);
  }
}
document.getElementById("celebrateButton").addEventListener("click", celebrate);
