// =========================================================================
// DEVORA PORTFOLIO — INTERACTIVE UI & ANIMATIONS
// Data globals (PROFILE, STATS, SKILLS, PROJECTS, etc.) loaded from js/data.js
// =========================================================================

// ---------- Crisp inline SVG icon library ----------
const TECH_SVGS = {
  html: `<svg viewBox="0 0 32 32"><path fill="#E44D26" d="M6 28L4 3h24l-2 25-10 3z"/><path fill="#F16529" d="M16 5v23.8l8.1-2.4L25.7 5z"/><path fill="#EBEBEB" d="M16 13H11.5l-.3-3.2H16V6.7H7.8l.9 9.5H16zm0 8.2l-3.6-1-.2-2.6H9.1l.4 5 6.5 1.8z"/><path fill="#fff" d="M16 13v3.2h4.1l-.4 4.1-3.7 1v3.2l6.5-1.8.8-9.7zm0-6.3v3.1h7.9l.3-3.1z"/></svg>`,
  css: `<svg viewBox="0 0 32 32"><path fill="#264DE4" d="M6 28L4 3h24l-2 25-10 3z"/><path fill="#2965F1" d="M16 5v23.8l8.1-2.4L25.7 5z"/><path fill="#EBEBEB" d="M16 13h-4.4l-.3-3.1H16V6.8H7.9l.9 9.3H16zm0 8.2l-3.6-1-.2-2.5H9.1l.4 4.9 6.5 1.8z"/><path fill="#fff" d="M16 13v3.1h4.1l-.4 4.1-3.7 1v3.2l6.5-1.8.8-9.6zm0-6.2v3.1h7.9l.3-3.1z"/></svg>`,
  js: `<svg viewBox="0 0 32 32"><rect width="26" height="26" x="3" y="3" rx="4" fill="#F7DF1E"/><path fill="#111827" d="M18.6 22.8c.5.9 1.2 1.5 2.4 1.5 1 0 1.7-.5 1.7-1.2 0-.8-.7-1.1-1.8-1.6l-.6-.3c-1.8-.8-3-1.7-3-3.7 0-1.9 1.4-3.3 3.6-3.3 1.6 0 2.7.5 3.5 2l-1.9 1.2c-.4-.8-.9-1.1-1.6-1.1-.7 0-1.2.5-1.2 1.1 0 .8.5 1.1 1.6 1.6l.6.3c2.1.9 3.3 1.8 3.3 3.9 0 2.2-1.8 3.5-4.1 3.5-2.3 0-3.8-1.1-4.5-2.5zm-7.8.2c.4.7.7 1.3 1.6 1.3.8 0 1.3-.3 1.3-1.6v-8.3h2.5v8.4c0 2.5-1.5 3.7-3.6 3.7-2 0-3.1-1-3.7-2.2z"/></svg>`,
  ts: `<svg viewBox="0 0 32 32"><rect width="26" height="26" x="3" y="3" rx="4" fill="#3178C6"/><path fill="#fff" d="M17.3 16.4H14v9h-2.5v-9H8.2v-2.1h9.1zm1.3 6.3c.6.5 1.5.9 2.5.9 1 0 1.6-.4 1.6-1 0-.6-.5-1-1.7-1.4-1.7-.6-2.9-1.5-2.9-3.1 0-1.8 1.5-3.1 3.8-3.1 1.2 0 2.1.3 2.8.6l-.6 2c-.5-.3-1.2-.6-2.1-.6-.9 0-1.5.4-1.5.9 0 .6.5.9 1.8 1.4 1.8.7 2.8 1.6 2.8 3.2 0 1.8-1.4 3.2-4 3.2-1.3 0-2.5-.3-3.2-.8z"/></svg>`,
  react: `<svg viewBox="0 0 32 32" fill="none"><circle cx="16" cy="16" r="2.6" fill="#61DAFB"/><ellipse cx="16" cy="16" rx="12" ry="4.8" stroke="#61DAFB" stroke-width="1.6"/><ellipse cx="16" cy="16" rx="12" ry="4.8" stroke="#61DAFB" stroke-width="1.6" transform="rotate(60 16 16)"/><ellipse cx="16" cy="16" rx="12" ry="4.8" stroke="#61DAFB" stroke-width="1.6" transform="rotate(120 16 16)"/></svg>`,
  nextjs: `<svg viewBox="0 0 32 32"><circle cx="16" cy="16" r="13" fill="#0f172a" stroke="#e2e8f0" stroke-width="1.5"/><path d="M11 21V11h2l7.2 10.5M20 11v6.2" stroke="#fff" stroke-width="2" stroke-linecap="round"/></svg>`,
  tailwind: `<svg viewBox="0 0 32 32"><path fill="#38BDF8" d="M16 9.5c-3.4 0-5.5 1.7-6.4 5.1 1.3-1.7 2.8-2.3 4.5-1.9 1 .2 1.7 1 2.4 1.8 1.2 1.3 2.7 2.7 5.8 2.7 3.4 0 5.5-1.7 6.4-5.1-1.3 1.7-2.8 2.3-4.5 1.9-1-.2-1.7-1-2.4-1.8C20.6 10.9 19.1 9.5 16 9.5zm-6.4 7.7c-3.4 0-5.5 1.7-6.4 5.1 1.3-1.7 2.8-2.3 4.5-1.9 1 .2 1.7 1 2.4 1.8 1.2 1.3 2.7 2.7 5.8 2.7 3.4 0 5.5-1.7 6.4-5.1-1.3 1.7-2.8 2.3-4.5 1.9-1-.2-1.7-1-2.4-1.8-1.2-1.3-2.7-2.7-5.8-2.7z"/></svg>`,
  node: `<svg viewBox="0 0 32 32"><path fill="#68A063" d="M16 3l11.2 6.5v13L16 29 4.8 22.5v-13z"/><text x="16" y="19.5" text-anchor="middle" fill="#fff" font-size="9.5" font-weight="700" font-family="sans-serif">JS</text></svg>`,
  python: `<svg viewBox="0 0 32 32"><path fill="#3776AB" d="M15.8 4c-5 0-4.7 2.2-4.7 2.2v2.9h4.8v1H9.2S5 9.6 5 15.1s3.6 5.3 3.6 5.3h2.2v-2.6s-.1-3.6 3.5-3.6h4.8s3.3 0 3.3-3.2V7.2S23 4 15.8 4zm-2.4 2.1a.9.9 0 1 1 0 1.8.9.9 0 0 1 0-1.8z"/><path fill="#FFD43B" d="M16.2 28c5 0 4.7-2.2 4.7-2.2v-2.9h-4.8v-1h6.7s4.2.5 4.2-5-3.6-5.3-3.6-5.3h-2.2v2.6s.1 3.6-3.5 3.6h-4.8s-3.3 0-3.3 3.2v3.8S9 28 16.2 28zm2.4-2.1a.9.9 0 1 1 0-1.8.9.9 0 0 1 0 1.8z"/></svg>`,
  git: `<svg viewBox="0 0 32 32"><path fill="#F05032" d="M28.4 14.7L17.3 3.6a1.9 1.9 0 0 0-2.6 0l-2.3 2.3 2.9 2.9a2.2 2.2 0 0 1 2.8 2.8l2.8 2.8a2.2 2.2 0 1 1-1.3 1.2l-2.6-2.6v6.9a2.2 2.2 0 1 1-1.8-.1V12.8a2.2 2.2 0 0 1-1.2-2.9L11.1 7 3.6 14.7a1.9 1.9 0 0 0 0 2.6l11.1 11.1a1.9 1.9 0 0 0 2.6 0l11.1-11.1a1.9 1.9 0 0 0 0-2.6z"/></svg>`,
  mongodb: `<svg viewBox="0 0 32 32"><path fill="#47A248" d="M16.2 3s7.2 7.2 7.2 14.5c0 5.3-3.1 8.5-6.5 9.8v2.2h-1.4v-2.2c-3.4-1.3-6.5-4.5-6.5-9.8C9 10.2 16.2 3 16.2 3z"/><path fill="#A7F3D0" opacity=".45" d="M16.2 4.5v22.2c3.1-1.2 5.7-4.1 5.7-9.1 0-6.2-5.7-13.1-5.7-13.1z"/></svg>`,
  postgres: `<svg viewBox="0 0 32 32"><ellipse cx="16" cy="9" rx="9" ry="3.8" fill="#336791"/><path fill="#336791" d="M7 9v14c0 2.1 4 3.8 9 3.8s9-1.7 9-3.8V9c0 2.1-4 3.8-9 3.8S7 11.1 7 9z"/><ellipse cx="16" cy="9" rx="9" ry="3.8" fill="#60A5FA" opacity=".55"/><path d="M7 16c0 2.1 4 3.8 9 3.8s9-1.7 9-3.8" fill="none" stroke="#dbeafe" stroke-width="1.2"/></svg>`,
  api: `<svg viewBox="0 0 32 32" fill="none"><rect x="4" y="6" width="24" height="20" rx="4" stroke="#a78bfa" stroke-width="2"/><path d="M10 13l3 3-3 3M16 19h6" stroke="#c4b5fd" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  ml: `<svg viewBox="0 0 32 32" fill="none"><circle cx="8" cy="10" r="2.6" fill="#a78bfa"/><circle cx="8" cy="22" r="2.6" fill="#a78bfa"/><circle cx="16" cy="16" r="3" fill="#38bdf8"/><circle cx="24" cy="10" r="2.6" fill="#34d399"/><circle cx="24" cy="22" r="2.6" fill="#34d399"/><path d="M10.4 11.5L13.5 14.3M10.4 20.5l3.1-2.8M18.5 14.3l3.1-2.8M18.5 17.7l3.1 2.8" stroke="#94a3b8" stroke-width="1.6"/></svg>`,
  sklearn: `<svg viewBox="0 0 32 32"><circle cx="16" cy="16" r="12" fill="#F7931E" opacity=".92"/><circle cx="12" cy="15" r="3" fill="#3499CD"/><circle cx="20" cy="18" r="2.2" fill="#fff"/></svg>`,
  tensorflow: `<svg viewBox="0 0 32 32"><path fill="#FF6F00" d="M16 4l11 6.3v4.4l-5.5-3.2v13.2l-3.8 2.2v-15l-1.7-1-1.7 1v15l-3.8-2.2V11.5L5 14.7v-4.4z"/></svg>`,
  pandas: `<svg viewBox="0 0 32 32"><rect x="7" y="6" width="3.5" height="9" rx="1" fill="#818cf8"/><rect x="7" y="18" width="3.5" height="8" rx="1" fill="#f472b6"/><rect x="14.2" y="10" width="3.5" height="16" rx="1" fill="#e2e8f0"/><rect x="21.5" y="6" width="3.5" height="13" rx="1" fill="#fbbf24"/><rect x="21.5" y="21" width="3.5" height="5" rx="1" fill="#34d399"/></svg>`,
  opencv: `<svg viewBox="0 0 32 32" fill="none"><circle cx="16" cy="9.5" r="4.5" stroke="#ef4444" stroke-width="2.8"/><circle cx="10.2" cy="21" r="4.5" stroke="#22c55e" stroke-width="2.8"/><circle cx="21.8" cy="21" r="4.5" stroke="#3b82f6" stroke-width="2.8"/></svg>`,
  fastapi: `<svg viewBox="0 0 32 32"><circle cx="16" cy="16" r="12.5" fill="#05998B"/><path fill="#fff" d="M17.5 6.5L9.5 17.5h6l-1 8 8-11h-6z"/></svg>`,
};

const STAT_SVGS = {
  briefcase: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/></svg>`,
  code: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>`,
  award: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/></svg>`,
  sparkles: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2z"/></svg>`,
};

// Custom dark-mode mini UI mockup renderer for each project card
function renderMockup(type) {
  const templates = {
    campuscore: `
      <div class="mockup-canvas m-campuscore">
        <div class="mock-window">
          <div class="mock-topbar"><span class="mock-dots"><span></span><span></span><span></span></span><span>campuscore.app</span></div>
          <div class="mock-grid">
            <div class="mock-stat"><b>87</b><small>Past FYPs</small></div>
            <div class="mock-stat"><b>4</b><small>Roles</small></div>
            <div class="mock-stat"><b>94%</b><small>AI Match</small></div>
          </div>
          <div class="mock-line-row"><span>Proposal Similarity Check</span><span class="mock-tag green">Passed</span></div>
          <div class="mock-line-row"><span>Supervisor Review</span><span class="mock-tag">Active</span></div>
        </div>
      </div>`,
    homerescue: `
      <div class="mockup-canvas m-homerescue">
        <div class="mock-window">
          <div class="mock-topbar"><span class="mock-dots"><span></span><span></span><span></span></span><span>home-rescue-os</span></div>
          <div class="mock-grid">
            <div class="mock-stat"><b>24</b><small>Booked</small></div>
            <div class="mock-stat"><b>99%</b><small>Uptime</small></div>
            <div class="mock-stat"><b>3</b><small>Portals</small></div>
          </div>
          <div class="mock-line-row"><span>Electrician · Emergency</span><span class="mock-tag green">Confirmed</span></div>
          <div class="mock-line-row"><span>Cloudinary Media Sync</span><span class="mock-tag blue">Live</span></div>
        </div>
      </div>`,
    employeeplus: `
      <div class="mockup-canvas m-employeeplus">
        <div class="mock-window">
          <div class="mock-topbar"><span class="mock-dots"><span></span><span></span><span></span></span><span>employeeplus.io</span></div>
          <div class="mock-grid">
            <div class="mock-stat"><b>0%</b><small>Exposed</small></div>
            <div class="mock-stat"><b>+250</b><small>Points</small></div>
            <div class="mock-stat"><b>8.9</b><small>Pulse</small></div>
          </div>
          <div class="mock-line-row"><span>Anonymous Feed Guard</span><span class="mock-tag green">Locked</span></div>
          <div class="mock-line-row"><span>Rewards Store</span><span class="mock-tag amber">5 Perks</span></div>
        </div>
      </div>`,
    cricket: `
      <div class="mockup-canvas m-cricket">
        <div class="mock-window">
          <div class="mock-topbar"><span class="mock-dots"><span></span><span></span><span></span></span><span>cricket-ai.flask</span></div>
          <div class="mock-grid">
            <div class="mock-stat"><b>2.4k</b><small>ODIs</small></div>
            <div class="mock-stat"><b>68%</b><small>PAK</small></div>
            <div class="mock-stat"><b>32%</b><small>AUS</small></div>
          </div>
          <div class="mock-bars">
            <span style="height:68%"></span><span style="height:35%"></span><span style="height:84%"></span><span style="height:52%"></span><span style="height:76%"></span><span style="height:60%"></span>
          </div>
        </div>
      </div>`,
    jobportal: `
      <div class="mockup-canvas m-jobportal">
        <div class="mock-window">
          <div class="mock-topbar"><span class="mock-dots"><span></span><span></span><span></span></span><span>smart-job-portal</span></div>
          <div class="mock-line-row"><span>Software Engineer</span><span class="mock-tag green">18 Open</span></div>
          <div class="mock-line-row"><span>Education &amp; Faculty</span><span class="mock-tag blue">12 Open</span></div>
          <div class="mock-line-row"><span>Healthcare Roles</span><span class="mock-tag amber">15 Open</span></div>
        </div>
      </div>`,
    weather: `
      <div class="mockup-canvas m-weather">
        <div class="mock-window">
          <div class="mock-topbar"><span class="mock-dots"><span></span><span></span><span></span></span><span>weather-outfit.app</span></div>
          <div class="mock-grid">
            <div class="mock-stat"><b>26°C</b><small>Sunny</small></div>
            <div class="mock-stat"><b>38%</b><small>Humid</small></div>
            <div class="mock-stat"><b>12km</b><small>Wind</small></div>
          </div>
          <div class="mock-line-row"><span>Outfit: Light Linen + Shades</span><span class="mock-tag blue">AI Pick</span></div>
          <div class="mock-line-row"><span>OpenWeather Live Sync</span><span class="mock-tag green">200 OK</span></div>
        </div>
      </div>`,
    kavo: `
      <div class="mockup-canvas m-kavo">
        <div class="mock-window">
          <div class="mock-topbar"><span class="mock-dots"><span></span><span></span><span></span></span><span>kavo.store</span></div>
          <div class="mock-grid">
            <div class="mock-stat"><b>19</b><small>Currencies</small></div>
            <div class="mock-stat"><b>Cart</b><small>Synced</small></div>
            <div class="mock-stat"><b>Fast</b><small>Checkout</small></div>
          </div>
          <div class="mock-line-row"><span>Urban Minimal Jacket</span><span class="mock-tag">$89.00</span></div>
          <div class="mock-line-row"><span>Auto Currency Convert</span><span class="mock-tag green">Active</span></div>
        </div>
      </div>`,
    eda: `
      <div class="mockup-canvas m-data">
        <div class="mock-window">
          <div class="mock-topbar"><span class="mock-dots"><span></span><span></span><span></span></span><span>retail_eda.ipynb</span></div>
          <div class="mock-bars">
            <span style="height:40%"></span><span style="height:75%"></span><span style="height:55%"></span><span style="height:95%"></span><span style="height:64%"></span><span style="height:82%"></span>
          </div>
          <div class="mock-line-row"><span>Category Heatmap &amp; Trends</span><span class="mock-tag blue">Seaborn</span></div>
        </div>
      </div>`,
    stock: `
      <div class="mockup-canvas m-data">
        <div class="mock-window">
          <div class="mock-topbar"><span class="mock-dots"><span></span><span></span><span></span></span><span>stock_forecast.ipynb</span></div>
          <div class="mock-line-row"><span>Forecast Trend</span><span class="mock-tag green">+12.4%</span></div>
          <div class="mock-bars">
            <span style="height:35%"></span><span style="height:48%"></span><span style="height:60%"></span><span style="height:56%"></span><span style="height:78%"></span><span style="height:92%"></span>
          </div>
        </div>
      </div>`,
    clusters: `
      <div class="mockup-canvas m-data">
        <div class="mock-window">
          <div class="mock-topbar"><span class="mock-dots"><span></span><span></span><span></span></span><span>kmeans_segments.ipynb</span></div>
          <div class="mock-grid">
            <div class="mock-stat"><b>K=5</b><small>Clusters</small></div>
            <div class="mock-stat"><b>VIP</b><small>High Spend</small></div>
            <div class="mock-stat"><b>Elbow</b><small>Optimal</small></div>
          </div>
          <div class="mock-line-row"><span>Behavioral Profiling</span><span class="mock-tag">Sklearn</span></div>
        </div>
      </div>`,
    movie: `
      <div class="mockup-canvas m-data">
        <div class="mock-window">
          <div class="mock-topbar"><span class="mock-dots"><span></span><span></span><span></span></span><span>movie_rating.ipynb</span></div>
          <div class="mock-line-row"><span>Feature Pipeline</span><span class="mock-tag amber">Encoded</span></div>
          <div class="mock-line-row"><span>Predicted Rating</span><span class="mock-tag green">★ 8.2 / 10</span></div>
          <div class="mock-bars">
            <span style="height:52%"></span><span style="height:68%"></span><span style="height:86%"></span><span style="height:74%"></span>
          </div>
        </div>
      </div>`,
    titanic: `
      <div class="mockup-canvas m-data">
        <div class="mock-window">
          <div class="mock-topbar"><span class="mock-dots"><span></span><span></span><span></span></span><span>titanic_ml.ipynb</span></div>
          <div class="mock-grid">
            <div class="mock-stat"><b>891</b><small>Rows</small></div>
            <div class="mock-stat"><b>0/1</b><small>Binary</small></div>
            <div class="mock-stat"><b>CV</b><small>Scored</small></div>
          </div>
          <div class="mock-line-row"><span>Survival Classification</span><span class="mock-tag green">Evaluated</span></div>
        </div>
      </div>`,
  };
  return templates[type] || templates.data;
}

// ---------- Toast Helper ----------
const toastEl = document.getElementById("toast");
let toastTimer;
function showToast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove("show"), 3200);
}

// ---------- Populate Static Content ----------
function populateContent() {
  document.getElementById("aboutText").textContent = PROFILE.aboutText;
  document.getElementById("aboutExtra").textContent = PROFILE.aboutExtra;
  document.getElementById("yearNow").textContent = new Date().getFullYear();

  // Hero tech icons
  document.getElementById("heroTechRow").innerHTML = HERO_TECH_ICONS.map(
    (t) => `<div class="hero-tech-item" data-tooltip="${t.label}" aria-label="${t.label}">${TECH_SVGS[t.id] || ""}</div>`
  ).join("");

  // Stats 2x2
  document.getElementById("statsGrid").innerHTML = STATS.map(
    (s) => `
      <div class="stat-card">
        <div class="stat-icon">${STAT_SVGS[s.icon] || ""}</div>
        <div>
          <div class="stat-number" data-target="${s.value}" data-suffix="${s.suffix}">0${s.suffix}</div>
          <div class="stat-label">${s.label}</div>
        </div>
      </div>`
  ).join("");

  // Extra tools pills
  document.getElementById("extraTools").innerHTML = EXTRA_TOOLS.map(
    (t) => `<span class="tool-pill">${t}</span>`
  ).join("");

  // Experience timeline
  document.getElementById("experienceTimeline").innerHTML = EXPERIENCE.map(
    (item) => `
      <article class="timeline-item">
        <div class="tl-top">
          <h3 class="tl-role">${item.role}</h3>
          <span class="tl-period">${item.period}</span>
        </div>
        <div class="tl-org">${item.org} · ${item.type}</div>
        <ul class="tl-points">
          ${item.points.map((pt) => `<li>${pt}</li>`).join("")}
        </ul>
      </article>`
  ).join("");

  // Leadership
  document.getElementById("leadershipList").innerHTML = LEADERSHIP.map(
    (l) => `
      <div class="leader-item">
        <h4>${l.role}</h4>
        <div class="leader-meta">${l.org} · ${l.period}</div>
        <p>${l.detail}</p>
      </div>`
  ).join("");

  // Certifications
  document.getElementById("certsGrid").innerHTML = CERTIFICATIONS.map(
    (c) => `
      <div class="cert-card">
        <div>
          <div class="cert-name">${c.name}</div>
          <div class="cert-issuer">${c.issuer}</div>
        </div>
        <span class="cert-year">${c.year}</span>
      </div>`
  ).join("");
}

// ---------- Render Skills with animated bars ----------
let currentSkillFilter = "all";
let skillsAnimated = false;

function renderSkills(filter = "all") {
  currentSkillFilter = filter;
  const grid = document.getElementById("skillsGrid");
  const filtered = filter === "all" ? SKILLS : SKILLS.filter((s) => s.category === filter);

  grid.innerHTML = filtered
    .map(
      (s) => `
      <div class="skill-item">
        <div class="skill-head">
          <div class="skill-name-wrap">
            <span class="skill-icon">${TECH_SVGS[s.icon] || TECH_SVGS.api}</span>
            <span class="skill-name">${s.name}</span>
          </div>
          <span class="skill-pct">${s.level}%</span>
        </div>
        <div class="skill-track">
          <div class="skill-fill" data-level="${s.level}"></div>
        </div>
      </div>`
    )
    .join("");

  if (skillsAnimated) {
    requestAnimationFrame(() => animateSkillBars());
  }
}

function animateSkillBars() {
  document.querySelectorAll(".skill-fill").forEach((bar) => {
    bar.style.width = `${bar.dataset.level}%`;
  });
}

// ---------- Render Projects (Carousel for Featured + Grid for Filters) ----------
let projectFilter = "featured";
let slideIndex = 0;
const SLIDE_SIZE = 3;

function getFilteredProjects() {
  if (projectFilter === "featured") return PROJECTS.filter((p) => p.featured);
  if (projectFilter === "all") return PROJECTS;
  return PROJECTS.filter((p) => p.category === projectFilter);
}

function renderProjects() {
  const grid = document.getElementById("projectsGrid");
  const dotsWrap = document.getElementById("carouselDots");
  const controls = document.getElementById("carouselControls");

  const list = getFilteredProjects();
  const isCarousel = projectFilter === "featured" && list.length > SLIDE_SIZE;
  const totalPages = Math.ceil(list.length / SLIDE_SIZE);

  if (slideIndex >= totalPages) slideIndex = 0;

  let visible = list;
  if (isCarousel) {
    const start = slideIndex * SLIDE_SIZE;
    visible = list.slice(start, start + SLIDE_SIZE);
    controls.style.display = "flex";
    dotsWrap.innerHTML = Array.from({ length: totalPages })
      .map(
        (_, i) =>
          `<button class="carousel-dot ${i === slideIndex ? "active" : ""}" data-slide="${i}" aria-label="Show slide ${i + 1}"></button>`
      )
      .join("");
    dotsWrap.querySelectorAll(".carousel-dot").forEach((btn) =>
      btn.addEventListener("click", () => {
        slideIndex = Number(btn.dataset.slide);
        renderProjects();
      })
    );
  } else {
    controls.style.display = "none";
    dotsWrap.innerHTML = "";
  }

  grid.innerHTML = visible
    .map(
      (p, idx) => `
      <article class="project-card" style="animation: fadeIn 0.45s var(--ease) ${idx * 0.06}s both">
        <div class="project-preview">
          <span class="project-num">${p.number}</span>
          ${p.liveUrl ? `<span class="live-badge"><i></i>Live</span>` : ""}
          ${renderMockup(p.mockup)}
        </div>
        <div class="project-body">
          <div class="project-category">${p.categoryLabel}</div>
          <h3 class="project-title">${p.title}</h3>
          <p class="project-desc">${p.description}</p>
          <div class="project-tags">
            ${p.tech.slice(0, 4).map((t) => `<span class="project-tag">${t}</span>`).join("")}
          </div>
          <div class="project-links">
            <div style="display:flex; gap:14px; align-items:center;">
              <a href="${p.githubUrl}" target="_blank" rel="noopener noreferrer" class="p-link">
                GitHub <span aria-hidden="true">↗</span>
              </a>
              ${
                p.liveUrl
                  ? `<a href="${p.liveUrl}" target="_blank" rel="noopener noreferrer" class="p-link live">Live Demo <span aria-hidden="true">↗</span></a>`
                  : ""
              }
            </div>
            <button class="p-link details" data-open-project="${p.id}">Details →</button>
          </div>
        </div>
      </article>`
    )
    .join("");

  attachCardTilt();
  grid.querySelectorAll("[data-open-project]").forEach((btn) =>
    btn.addEventListener("click", () => openProjectModal(btn.dataset.openProject))
  );
}

// ---------- 3D Tilt hover on Project Cards ----------
function attachCardTilt() {
  if (window.matchMedia("(pointer: coarse)").matches) return;
  document.querySelectorAll(".project-card").forEach((card) => {
    card.addEventListener("mousemove", (e) => {
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      card.style.transform = `perspective(900px) rotateY(${x * 6}deg) rotateX(${-y * 6}deg) translateY(-6px)`;
    });
    card.addEventListener("mouseleave", () => {
      card.style.transform = "";
    });
  });
}

// ---------- Project Detail Modal ----------
const modal = document.getElementById("projectModal");
const modalContent = document.getElementById("modalContent");

function openProjectModal(id) {
  const p = PROJECTS.find((item) => item.id === id);
  if (!p) return;

  modalContent.innerHTML = `
    <div class="modal-cat">${p.number} · ${p.categoryLabel}</div>
    <h2 class="modal-title" id="modalTitle">${p.title}</h2>
    <p class="modal-sub">${p.subtitle}</p>
    <p class="modal-desc">${p.description}</p>
    <ul class="modal-highlights">
      ${p.highlights.map((h) => `<li>${h}</li>`).join("")}
    </ul>
    <div class="project-tags">
      ${p.tech.map((t) => `<span class="project-tag">${t}</span>`).join("")}
    </div>
    <div class="modal-actions">
      ${
        p.liveUrl
          ? `<a href="${p.liveUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">Open Live Demo ↗</a>`
          : `<span class="btn btn-outline btn-sm" style="opacity:0.65; cursor:default;">Live Demo Coming Soon</span>`
      }
      <a href="${p.githubUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm">View Source on GitHub ↗</a>
    </div>
  `;

  modal.hidden = false;
  document.body.style.overflow = "hidden";
}

function closeProjectModal() {
  modal.hidden = true;
  document.body.style.overflow = "";
}

document.getElementById("modalClose").addEventListener("click", closeProjectModal);
modal.addEventListener("click", (e) => {
  if (e.target === modal) closeProjectModal();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !modal.hidden) closeProjectModal();
});

// ---------- Typing Animation ----------
function initTyping() {
  const el = document.getElementById("typingText");
  const roles = PROFILE.typingRoles;
  let roleIdx = 0;
  let charIdx = roles[0].length;
  let deleting = true;

  function tick() {
    const word = roles[roleIdx];
    if (!deleting) {
      charIdx++;
      el.textContent = word.slice(0, charIdx);
      if (charIdx === word.length) {
        deleting = true;
        setTimeout(tick, 1900);
        return;
      }
      setTimeout(tick, 68);
    } else {
      charIdx--;
      el.textContent = word.slice(0, charIdx);
      if (charIdx === 0) {
        deleting = false;
        roleIdx = (roleIdx + 1) % roles.length;
        setTimeout(tick, 280);
        return;
      }
      setTimeout(tick, 38);
    }
  }
  setTimeout(tick, 2200);
}

// ---------- Hero Particle Canvas ----------
function initParticles() {
  const canvas = document.getElementById("heroParticles");
  if (!canvas || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const ctx = canvas.getContext("2d");
  let w, h, dots;

  function resize() {
    w = canvas.width = canvas.offsetWidth;
    h = canvas.height = canvas.offsetHeight;
    const count = Math.min(48, Math.floor((w * h) / 26000));
    dots = Array.from({ length: count }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: Math.random() * 1.8 + 0.6,
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.35,
      alpha: Math.random() * 0.5 + 0.2,
    }));
  }

  function frame() {
    ctx.clearRect(0, 0, w, h);
    for (let i = 0; i < dots.length; i++) {
      const a = dots[i];
      a.x += a.vx;
      a.y += a.vy;
      if (a.x < 0 || a.x > w) a.vx *= -1;
      if (a.y < 0 || a.y > h) a.vy *= -1;

      ctx.beginPath();
      ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(56, 189, 248, ${a.alpha * 0.65})`;
          ctx.fill();

          for (let j = i + 1; j < dots.length; j++) {
            const b = dots[j];
            const dist = Math.hypot(a.x - b.x, a.y - b.y);
            if (dist < 110) {
              ctx.beginPath();
              ctx.moveTo(a.x, a.y);
              ctx.lineTo(b.x, b.y);
              ctx.strokeStyle = `rgba(56, 189, 248, ${(1 - dist / 110) * 0.09})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }
    }
    requestAnimationFrame(frame);
  }

  resize();
  frame();
  window.addEventListener("resize", resize);
}

// ---------- Counters ----------
let countersStarted = false;
function animateCounters() {
  if (countersStarted) return;
  countersStarted = true;
  document.querySelectorAll(".stat-number").forEach((el) => {
    const target = Number(el.dataset.target);
    const suffix = el.dataset.suffix || "";
    const duration = 1200;
    const start = performance.now();

    function step(now) {
      const p = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = `${Math.floor(target * eased)}${suffix}`;
      if (p < 1) requestAnimationFrame(step);
      else el.textContent = `${target}${suffix}`;
    }
    requestAnimationFrame(step);
  });
}

// ---------- Observers & Scroll ----------
function initScrollUI() {
  const navbar = document.getElementById("navbar");
  const progress = document.getElementById("scrollProgress");
  const navLinks = document.querySelectorAll(".nav-link");
  const sections = document.querySelectorAll("main section[id]");

  window.addEventListener("scroll", () => {
    const y = window.scrollY;
    navbar.classList.toggle("scrolled", y > 24);

    const max = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.width = `${max > 0 ? (y / max) * 100 : 0}%`;

    // Active scroll spy
    let current = "home";
    sections.forEach((sec) => {
      if (y >= sec.offsetTop - 150) current = sec.id;
    });
    navLinks.forEach((link) => {
      link.classList.toggle("active", link.dataset.section === current);
    });
  });

  // Reveal observer
  const revealObs = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          revealObs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.14 }
  );
  document.querySelectorAll(".reveal").forEach((el) => revealObs.observe(el));

  // Stats observer
  const statsObs = new IntersectionObserver(
    (entries) => {
      if (entries[0].isIntersecting) {
        animateCounters();
        statsObs.disconnect();
      }
    },
    { threshold: 0.25 }
  );
  statsObs.observe(document.getElementById("statsGrid"));

  // Skills observer
  const skillObs = new IntersectionObserver(
    (entries) => {
      if (entries[0].isIntersecting) {
        skillsAnimated = true;
        animateSkillBars();
        skillObs.disconnect();
      }
    },
    { threshold: 0.18 }
  );
  skillObs.observe(document.getElementById("skillsGrid"));
}

// ---------- Soft Mouse Glow ----------
function initCursorGlow() {
  const glow = document.getElementById("cursorGlow");
  if (!glow || window.matchMedia("(pointer: coarse)").matches) return;
  document.addEventListener("mousemove", (e) => {
    glow.style.opacity = "1";
    glow.style.left = `${e.clientX}px`;
    glow.style.top = `${e.clientY}px`;
  });
  document.addEventListener("mouseleave", () => {
    glow.style.opacity = "0";
  });
}

// ---------- Mobile Nav Toggle ----------
function initMobileNav() {
  const toggle = document.getElementById("menuToggle");
  const links = document.getElementById("navLinks");
  toggle.addEventListener("click", () => {
    const open = links.classList.toggle("open");
    toggle.classList.toggle("open", open);
    toggle.setAttribute("aria-expanded", String(open));
  });
  links.querySelectorAll("a").forEach((a) =>
    a.addEventListener("click", () => {
      links.classList.remove("open");
      toggle.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    })
  );
}

// ---------- Contact Form (FormSubmit AJAX + graceful mailto fallback) ----------
function initContactForm() {
  const form = document.getElementById("contactForm");
  const btn = document.getElementById("submitBtn");
  const btnText = document.getElementById("submitBtnText");
  const status = document.getElementById("formStatus");

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const subject = form.subject.value.trim();
    const message = form.message.value.trim();

    if (!name || !email || !subject || !message) {
      status.className = "form-status err";
      status.textContent = "Please fill in all fields before sending.";
      return;
    }

    btn.disabled = true;
    btnText.textContent = "Sending...";
    status.className = "form-status";
    status.textContent = "";

    try {
      const res = await fetch(PROFILE.formSubmitEndpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name,
          email,
          _subject: `[devora portfolio] ${subject}`,
          message,
          _captcha: "false",
        }),
      });

      if (!res.ok) throw new Error("Request failed");
      form.reset();
      status.className = "form-status ok";
      status.textContent = "✓ Message sent! Shivani will reply soon.";
      showToast("Thanks for reaching out! Message sent.");
    } catch {
      const mailto = `mailto:${PROFILE.contactEmail}?subject=${encodeURIComponent(
        `[devora] ${subject}`
      )}&body=${encodeURIComponent(`From: ${name} (${email})\n\n${message}`)}`;
      status.className = "form-status ok";
      status.innerHTML = `Opening your email app… <a href="${mailto}" style="text-decoration:underline; color:#a78bfa;">Click here</a> if it didn't open.`;
      window.location.href = mailto;
    } finally {
      btn.disabled = false;
      btnText.textContent = "Send Message";
    }
  });
}

// ---------- Filter & Carousel Events ----------
function initFilters() {
  document.querySelectorAll("[data-skill-filter]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-skill-filter]").forEach((b) => {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");
      renderSkills(btn.dataset.skillFilter);
    });
  });

  document.querySelectorAll("[data-project-filter]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-project-filter]").forEach((b) => {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");
      projectFilter = btn.dataset.projectFilter;
      slideIndex = 0;
      renderProjects();
    });
  });

  document.getElementById("prevSlide").addEventListener("click", () => {
    const pages = Math.ceil(getFilteredProjects().length / SLIDE_SIZE);
    slideIndex = (slideIndex - 1 + pages) % pages;
    renderProjects();
  });

  document.getElementById("nextSlide").addEventListener("click", () => {
    const pages = Math.ceil(getFilteredProjects().length / SLIDE_SIZE);
    slideIndex = (slideIndex + 1) % pages;
    renderProjects();
  });
}

// ---------- Boot ----------
populateContent();
renderSkills("all");
renderProjects();
initTyping();
initParticles();
initScrollUI();
initCursorGlow();
initMobileNav();
initFilters();
initContactForm();
