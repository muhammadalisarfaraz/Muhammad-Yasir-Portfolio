// ── Dark/Light Toggle ──
const toggleBtn = document.createElement("button");
toggleBtn.id = "themeToggle";
toggleBtn.innerHTML = "☀️";
toggleBtn.style.cssText = `
  position:fixed; bottom:24px; right:24px;
  width:44px; height:44px; border-radius:50%;
  background:var(--bg2); border:1px solid var(--border2);
  font-size:1.1rem; cursor:none; z-index:500;
  display:flex; align-items:center; justify-content:center;
  transition:all 0.2s; box-shadow:0 4px 20px rgba(0,0,0,0.4);
`;
document.body.appendChild(toggleBtn);

let isDark = true;
toggleBtn.addEventListener("click", () => {
  isDark = !isDark;
  if (!isDark) {
    document.documentElement.style.setProperty("--bg", "#f5f5f0");
    document.documentElement.style.setProperty("--bg1", "#ebebE4");
    document.documentElement.style.setProperty("--bg2", "#e0e0d8");
    document.documentElement.style.setProperty("--bg3", "#d5d5cc");
    document.documentElement.style.setProperty("--text1", "#0d1120");
    document.documentElement.style.setProperty("--text2", "#3d5070");
    document.documentElement.style.setProperty("--text3", "#8899b8");
    document.documentElement.style.setProperty("--border2", "rgba(0,0,0,0.1)");
    toggleBtn.innerHTML = "🌙";
    toggleBtn.style.background = "#e0e0d8";
  } else {
    document.documentElement.style.setProperty("--bg", "#080b12");
    document.documentElement.style.setProperty("--bg1", "#0d1120");
    document.documentElement.style.setProperty("--bg2", "#111829");
    document.documentElement.style.setProperty("--bg3", "#161f33");
    document.documentElement.style.setProperty("--text1", "#f0f2f8");
    document.documentElement.style.setProperty("--text2", "#8899b8");
    document.documentElement.style.setProperty("--text3", "#3d5070");
    document.documentElement.style.setProperty("--border2", "rgba(255,255,255,0.06)");
    toggleBtn.innerHTML = "☀️";
    toggleBtn.style.background = "var(--bg2)";
  }
});

// ── Custom Cursor ──
const cursor = document.getElementById("cursor");
const cursorDot = document.getElementById("cursorDot");

document.addEventListener("mousemove", (e) => {
  cursor.style.left = e.clientX + "px";
  cursor.style.top = e.clientY + "px";
  cursorDot.style.left = e.clientX + "px";
  cursorDot.style.top = e.clientY + "px";
});

document.addEventListener("mousedown", () => cursor.style.transform = "translate(-50%,-50%) scale(0.8)");
document.addEventListener("mouseup", () => cursor.style.transform = "translate(-50%,-50%) scale(1)");

// ── Nav Scroll ──
window.addEventListener("scroll", () => {
  document.getElementById("nav")?.classList.toggle("scrolled", window.scrollY > 50);
});

// ── Contact Form ──
function sendMessage() {
  const name = document.getElementById("cName")?.value;
  const email = document.getElementById("cEmail")?.value;
  const msg = document.getElementById("cMessage")?.value;
  const formMsg = document.getElementById("formMsg");

  if (!name || !email || !msg) {
    if (formMsg) { formMsg.style.color = "#ff4d6d"; formMsg.textContent = "Please fill all fields!"; }
    return;
  }

  if (formMsg) {
    formMsg.style.color = "#4dffb4";
    formMsg.textContent = "✓ Message sent! I'll reply within 24 hours.";
  }
}

// ── Scroll Animations ──
const observer = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) e.target.style.opacity = "1", e.target.style.transform = "translateY(0)";
  });
}, { threshold: 0.1 });

document.querySelectorAll(".feat-card, .project-card, .tl-item, .contact-card").forEach(el => {
  el.style.opacity = "0";
  el.style.transform = "translateY(20px)";
  el.style.transition = "all 0.6s ease";
  observer.observe(el);
});