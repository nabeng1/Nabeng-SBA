/**
 * Nabeng-SBA Seasonal Mode — December greeting + festive theme
 * Activates automatically in December. Popup shows once per season (localStorage).
 */

const SEASON_KEY = "nabeng_sba_seasonal_dec_" + new Date().getFullYear();
const SNOWFLAKE_COUNT = 36;

function isDecember() {
  return new Date().getMonth() === 11; // 0-indexed: 11 = December
}

function injectSeasonalStyles() {
  if (document.getElementById("nabeng-seasonal-css")) return;

  const css = `
/* ========== Nabeng Seasonal December ========== */
body.nabeng-seasonal-december {
  --seasonal-red: #c41e3a;
  --seasonal-green: #0a7a4a;
  --seasonal-gold: #d4a017;
  --seasonal-snow: #f0f9ff;
}

/* Soft festive accent on primary green buttons / links when seasonal */
body.nabeng-seasonal-december .btn-primary,
body.nabeng-seasonal-december button.primary,
body.nabeng-seasonal-december .sba-btn-primary {
  background: linear-gradient(135deg, #0a7a4a, #00b878) !important;
}

/* Falling snow layer */
#nabeng-snow-layer {
  position: fixed;
  inset: 0;
  pointer-events: none;
  z-index: 9998;
  overflow: hidden;
}

.nabeng-snowflake {
  position: absolute;
  top: -20px;
  color: rgba(255, 255, 255, 0.85);
  font-size: 14px;
  text-shadow: 0 0 4px rgba(200, 230, 255, 0.6);
  animation: nabeng-fall linear infinite;
  user-select: none;
  will-change: transform;
}

@keyframes nabeng-fall {
  0%   { transform: translateY(-10vh) rotate(0deg); opacity: 0; }
  10%  { opacity: 1; }
  90%  { opacity: 0.9; }
  100% { transform: translateY(110vh) rotate(360deg); opacity: 0.3; }
}

/* Greeting modal */
#nabeng-seasonal-modal {
  position: fixed;
  inset: 0;
  z-index: 10000;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
  background: rgba(8, 15, 30, 0.72);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  opacity: 0;
  visibility: hidden;
  transition: opacity 0.35s ease, visibility 0.35s ease;
}

#nabeng-seasonal-modal.open {
  opacity: 1;
  visibility: visible;
}

.nabeng-seasonal-card {
  position: relative;
  width: min(420px, 94vw);
  background: linear-gradient(165deg, #0f172a 0%, #1a2332 55%, #0c1a14 100%);
  border: 1px solid rgba(0, 184, 120, 0.35);
  border-radius: 24px;
  padding: 36px 28px 28px;
  text-align: center;
  box-shadow:
    0 0 0 1px rgba(212, 160, 23, 0.15),
    0 25px 60px rgba(0, 0, 0, 0.45),
    0 0 40px rgba(0, 184, 120, 0.12);
  color: #f1f5f9;
  transform: scale(0.92) translateY(12px);
  transition: transform 0.4s cubic-bezier(0.22, 1, 0.36, 1);
  overflow: hidden;
}

#nabeng-seasonal-modal.open .nabeng-seasonal-card {
  transform: scale(1) translateY(0);
}

.nabeng-seasonal-card::before {
  content: "";
  position: absolute;
  top: 0; left: 0; right: 0;
  height: 4px;
  background: linear-gradient(90deg, #c41e3a, #d4a017, #0a7a4a, #d4a017, #c41e3a);
  background-size: 200% 100%;
  animation: nabeng-stripe 4s linear infinite;
}

@keyframes nabeng-stripe {
  0% { background-position: 0% 50%; }
  100% { background-position: 200% 50%; }
}

.nabeng-seasonal-emoji {
  font-size: 48px;
  line-height: 1;
  margin-bottom: 12px;
  filter: drop-shadow(0 4px 12px rgba(212, 160, 23, 0.4));
  animation: nabeng-bounce 2s ease-in-out infinite;
}

@keyframes nabeng-bounce {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-6px); }
}

.nabeng-seasonal-card h2 {
  font-size: 22px;
  font-weight: 800;
  margin: 0 0 8px;
  letter-spacing: -0.02em;
  background: linear-gradient(135deg, #86efac, #fef08a, #fca5a5);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

.nabeng-seasonal-card p {
  font-size: 14px;
  line-height: 1.55;
  color: rgba(226, 232, 240, 0.88);
  margin: 0 0 22px;
}

.nabeng-seasonal-card .seasonal-actions {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.nabeng-seasonal-btn {
  appearance: none;
  border: none;
  border-radius: 12px;
  padding: 12px 20px;
  font-size: 14px;
  font-weight: 700;
  font-family: inherit;
  cursor: pointer;
  transition: transform 0.15s ease, box-shadow 0.15s ease, background 0.15s ease;
}

.nabeng-seasonal-btn.primary {
  background: linear-gradient(135deg, #00b878, #0a7a4a);
  color: #fff;
  box-shadow: 0 8px 20px rgba(0, 184, 120, 0.35);
}

.nabeng-seasonal-btn.primary:hover {
  transform: translateY(-1px);
  box-shadow: 0 10px 24px rgba(0, 184, 120, 0.45);
}

.nabeng-seasonal-btn.ghost {
  background: transparent;
  color: rgba(226, 232, 240, 0.7);
  border: 1px solid rgba(148, 163, 184, 0.35);
}

.nabeng-seasonal-btn.ghost:hover {
  background: rgba(255, 255, 255, 0.06);
  color: #fff;
}

.nabeng-seasonal-footer {
  margin-top: 16px;
  font-size: 11px;
  color: rgba(148, 163, 184, 0.65);
}

/* Small corner badge while seasonal is active */
#nabeng-seasonal-badge {
  position: fixed;
  bottom: 18px;
  right: 18px;
  z-index: 9997;
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 8px 14px;
  border-radius: 999px;
  background: rgba(15, 23, 42, 0.88);
  border: 1px solid rgba(0, 184, 120, 0.4);
  color: #86efac;
  font-size: 12px;
  font-weight: 600;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.3);
  cursor: pointer;
  backdrop-filter: blur(8px);
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

#nabeng-seasonal-badge:hover {
  transform: scale(1.04);
  box-shadow: 0 10px 28px rgba(0, 0, 0, 0.4);
}

#nabeng-seasonal-badge span.icon {
  font-size: 16px;
}

@media (max-width: 480px) {
  .nabeng-seasonal-card {
    padding: 28px 20px 22px;
  }
  .nabeng-seasonal-card h2 {
    font-size: 19px;
  }
  #nabeng-seasonal-badge {
    bottom: 12px;
    right: 12px;
    font-size: 11px;
    padding: 6px 12px;
  }
}
`;

  const style = document.createElement("style");
  style.id = "nabeng-seasonal-css";
  style.textContent = css;
  document.head.appendChild(style);
}

function createSnow() {
  if (document.getElementById("nabeng-snow-layer")) return;

  const layer = document.createElement("div");
  layer.id = "nabeng-snow-layer";
  layer.setAttribute("aria-hidden", "true");

  const flakes = ["❄", "❅", "❆", "•"];
  for (let i = 0; i < SNOWFLAKE_COUNT; i++) {
    const flake = document.createElement("span");
    flake.className = "nabeng-snowflake";
    flake.textContent = flakes[i % flakes.length];
    const size = 10 + Math.random() * 14;
    flake.style.left = Math.random() * 100 + "%";
    flake.style.fontSize = size + "px";
    flake.style.animationDuration = 8 + Math.random() * 12 + "s";
    flake.style.animationDelay = Math.random() * 10 + "s";
    flake.style.opacity = String(0.4 + Math.random() * 0.55);
    layer.appendChild(flake);
  }
  document.body.appendChild(layer);
}

function removeSnow() {
  const layer = document.getElementById("nabeng-snow-layer");
  if (layer) layer.remove();
}

function showGreetingModal() {
  if (document.getElementById("nabeng-seasonal-modal")) return;

  const year = new Date().getFullYear();
  const modal = document.createElement("div");
  modal.id = "nabeng-seasonal-modal";
  modal.setAttribute("role", "dialog");
  modal.setAttribute("aria-modal", "true");
  modal.setAttribute("aria-labelledby", "nabeng-seasonal-title");

  modal.innerHTML = `
    <div class="nabeng-seasonal-card">
      <div class="nabeng-seasonal-emoji" aria-hidden="true">🎄✨</div>
      <h2 id="nabeng-seasonal-title">Season's Greetings!</h2>
      <p>
        From all of us at <strong>Nabeng SBA</strong> — wishing you a joyful December,
        a restful holiday break, and a bright new year ahead.
        Thank you for trusting us with your school management this year.
      </p>
      <div class="seasonal-actions">
        <button type="button" class="nabeng-seasonal-btn primary" id="nabeng-seasonal-ok">
          Continue to Nabeng SBA
        </button>
        <button type="button" class="nabeng-seasonal-btn ghost" id="nabeng-seasonal-dismiss">
          Don't show again this season
        </button>
      </div>
      <div class="nabeng-seasonal-footer">Merry Christmas &amp; Happy New Year ${year} → ${year + 1}</div>
    </div>
  `;

  document.body.appendChild(modal);

  // Force reflow then open
  requestAnimationFrame(() => {
    modal.classList.add("open");
  });

  const close = (remember) => {
    modal.classList.remove("open");
    setTimeout(() => modal.remove(), 360);
    if (remember) {
      try {
        localStorage.setItem(SEASON_KEY, "1");
      } catch (e) {}
    }
  };

  modal.querySelector("#nabeng-seasonal-ok").addEventListener("click", () => close(false));
  modal.querySelector("#nabeng-seasonal-dismiss").addEventListener("click", () => close(true));

  // Click outside card closes (but does not permanently dismiss)
  modal.addEventListener("click", (e) => {
    if (e.target === modal) close(false);
  });

  // Escape key
  const onKey = (e) => {
    if (e.key === "Escape") {
      close(false);
      document.removeEventListener("keydown", onKey);
    }
  };
  document.addEventListener("keydown", onKey);
}

function addSeasonalBadge() {
  if (document.getElementById("nabeng-seasonal-badge")) return;

  const badge = document.createElement("button");
  badge.id = "nabeng-seasonal-badge";
  badge.type = "button";
  badge.title = "Toggle festive snow";
  badge.innerHTML = `<span class="icon">❄</span> Festive mode`;

  let snowOn = true;
  badge.addEventListener("click", () => {
    snowOn = !snowOn;
    if (snowOn) {
      createSnow();
      badge.innerHTML = `<span class="icon">❄</span> Festive mode`;
    } else {
      removeSnow();
      badge.innerHTML = `<span class="icon">🎄</span> Snow off`;
    }
  });

  document.body.appendChild(badge);
}

/**
 * Public API
 */
export function initSeasonalMode(options = {}) {
  if (!isDecember()) return;

  const {
    showPopup = true,
    snow = true,
    badge = true,
  } = options;

  document.body.classList.add("nabeng-seasonal-december");
  injectSeasonalStyles();

  if (snow) createSnow();
  if (badge) addSeasonalBadge();

  if (showPopup) {
    let alreadySeen = false;
    try {
      alreadySeen = localStorage.getItem(SEASON_KEY) === "1";
    } catch (e) {}

    if (!alreadySeen) {
      // Small delay so the app shell can paint first
      setTimeout(() => showGreetingModal(), 900);
    }
  }
}

// Auto-run when imported as a side-effect module
if (typeof window !== "undefined") {
  // Wait for DOM
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => initSeasonalMode());
  } else {
    // Give Vite shell a moment to mount
    setTimeout(() => initSeasonalMode(), 100);
  }
}

export default { initSeasonalMode, isDecember };
