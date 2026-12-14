    (function () {
"use strict";

const VALID_ROUTES = ["about", "chapters", "lab", "hobbies", "visitors", "cv"];
let cvUnlocked = false;
let selectedChapterIdx = PROFILE_DATA.chapters.length - 1;
let globeInitialized = false;

/* =======================================================
   1. ROUTING (#/about, #/chapters, #/lab, #/hobbies, #/visitors, #/cv)
   ======================================================= */
function getRouteFromHash() {
  const raw = (window.location.hash || "").replace(/^#\/?/, "").toLowerCase().trim();
  return VALID_ROUTES.includes(raw) ? raw : "about";
}

function unlockCvTab() {
  if (cvUnlocked) return;
  cvUnlocked = true;
  const cvTab = document.getElementById("nav-cv");
  const visitorsTab = document.getElementById("nav-visitors");
  if (cvTab) cvTab.classList.remove("hidden");
  if (visitorsTab) visitorsTab.classList.remove("is-last-visible");
}

function renderRoute() {
  const route = getRouteFromHash();
  if (route === "cv") {
    unlockCvTab();
  }

  document.querySelectorAll("[data-view]").forEach((el) => {
    el.classList.toggle("hidden", el.dataset.view !== route);
  });

  document.querySelectorAll(".nav-tab").forEach((tab) => {
    const isActive = tab.dataset.route === route;
    tab.classList.toggle("active", isActive);
    if (isActive) {
      tab.setAttribute("aria-current", "page");
    } else {
      tab.removeAttribute("aria-current");
    }
  });

  if (route === "visitors" && !globeInitialized) {
    initGlobe();
    globeInitialized = true;
  }
}

window.addEventListener("hashchange", renderRoute);

/* =======================================================
   2. ABOUT VIEW
   ======================================================= */
function initAvatar() {
  const img = document.getElementById("hero-avatar");
  const fallback = document.getElementById("avatar-fallback");
  if (!img || !fallback) return;

  function showFallback() {
    img.style.display = "none";
    fallback.style.display = "block";
  }

  img.addEventListener("error", showFallback);
  img.addEventListener("load", () => {
    img.style.display = "block";
    fallback.style.display = "none";
  });
  if (img.complete && img.naturalWidth === 0) {
    showFallback();
  }
}

function renderAbout() {
  document.getElementById("brand-name").textContent = PROFILE_DATA.name;
  document.getElementById("hero-badge").textContent = PROFILE_DATA.badge;
  document.getElementById("hero-headline").textContent = PROFILE_DATA.headline;
  document.getElementById("hero-bio").textContent = PROFILE_DATA.bio;

  // NOW // header + list with 1-bit icons
  const nowTitleEl = document.getElementById("now-heading");
  if (nowTitleEl) {
    nowTitleEl.innerHTML = `${ICONS.pulse}<span>NOW //</span>`;
  }

  const nowIconMap = {
    FROM: ICONS.pin,
    WORK: ICONS.briefcase,
    BUILDING: ICONS.code
  };

  const nowList = document.getElementById("now-list");
  nowList.innerHTML = "";
  Object.entries(PROFILE_DATA.now).forEach(([key, val]) => {
    const li = document.createElement("li");
    li.className = "now-row";
    const rowIcon = nowIconMap[key] || "";
    li.innerHTML = `<span class="now-key">${rowIcon}<span>${escapeHtml(key)}</span></span><span class="now-val">${escapeHtml(val)}</span>`;
    nowList.appendChild(li);
  });

  // Spotify fallback + icons + rotation
  const nowHeading = document.getElementById("now-playing-heading");
  if (nowHeading) {
    nowHeading.innerHTML = `${ICONS.spotify}<span>NOW PLAYING</span>`;
  }
  const playIconEl = document.getElementById("spotify-play-icon");
  if (playIconEl) {
    playIconEl.innerHTML = ICONS.play;
  }

  renderSpotifyTrack(PROFILE_DATA.spotify.fallbackTrack, false);
  bindInteractiveTrack(document.getElementById("spotify-now-link"), () => currentSpotifyTrack);

  const rotList = document.getElementById("rotation-list");
  rotList.innerHTML = "";
  PROFILE_DATA.spotify.recommendations.forEach((track, i) => {
    const li = document.createElement("li");
    li.className = "rotation-item";
    const idx = String(i + 1).padStart(2, "0");
    li.innerHTML = `
      <div class="rotation-link" role="button" tabindex="0" aria-label="Play ${escapeAttr(track.title)} by ${escapeAttr(track.artist)} inline">
        <span class="rotation-info">
          <span class="rotation-index">${idx}</span>
          <span class="rotation-play" aria-hidden="true">${ICONS.play}</span>
          <span class="rotation-text"><span class="rotation-title">${escapeHtml(track.title)}</span> — ${escapeHtml(track.artist)}</span>
        </span>
        <span class="tag">${escapeHtml(track.tag)}</span>
      </div>
    `;
    const rowEl = li.querySelector(".rotation-link");
    bindInteractiveTrack(rowEl, () => track);
    rotList.appendChild(li);
  });

  // Links & Dossier
  const linksGrid = document.getElementById("links-grid");
  linksGrid.innerHTML = "";
  PROFILE_DATA.links.forEach((item) => {
    const safeUrl = sanitizeHref(item.href, Boolean(item.external));
    if (!safeUrl) return;
    const a = document.createElement("a");
    a.className = "btn";
    a.href = safeUrl;
    const iconSvg = item.icon && ICONS[item.icon] ? ICONS[item.icon] : "";
    const extArrow = item.external ? ICONS.arrowUpRight : "";
    a.innerHTML = `${iconSvg}<span>${escapeHtml(item.label)}</span>${extArrow}`;
    if (item.external) {
      a.target = "_blank";
      a.rel = "noopener noreferrer";
    }
    if (safeUrl === "#cv" || safeUrl === "#/cv") {
      a.href = "#/cv";
      a.addEventListener("click", unlockCvTab);
    }
    linksGrid.appendChild(a);
  });
}

const SPOTIFY_ID_RE = /^[a-zA-Z0-9]{22}$/;
const trackIdCache = new Map();
let currentSpotifyTrack = null;
let playbackRequestToken = 0;

function extractSpotifyTrackId(track) {
  if (!track) return null;
  if (typeof track.id === "string" && SPOTIFY_ID_RE.test(track.id.trim())) {
    return track.id.trim();
  }
  if (typeof track.url === "string") {
    const match = track.url.match(/track\/([a-zA-Z0-9]{22})/);
    if (match && SPOTIFY_ID_RE.test(match[1])) {
      return match[1];
    }
  }
  return null;
}

function setActiveTrackRow(activeEl) {
  document.querySelectorAll(".spotify-now, .rotation-link").forEach((el) => {
    el.classList.toggle("is-playing", el === activeEl);
  });
}

function closeInlinePlayer() {
  playbackRequestToken++;
  const playerEl = document.getElementById("inline-spotify-player");
  if (playerEl) {
    playerEl.textContent = "";
    playerEl.hidden = true;
  }
  setActiveTrackRow(null);
}

function renderInlinePlayerHeader(playerEl, labelText) {
  const bar = document.createElement("div");
  bar.className = "inline-player-bar";

  const titleSpan = document.createElement("span");
  titleSpan.className = "inline-player-title";
  titleSpan.textContent = labelText;

  const closeBtn = document.createElement("button");
  closeBtn.type = "button";
  closeBtn.className = "inline-player-close";
  closeBtn.setAttribute("aria-label", "Close inline Spotify player");
  closeBtn.innerHTML = ICONS.close;
  closeBtn.addEventListener("click", (e) => {
    e.preventDefault();
    closeInlinePlayer();
  });

  bar.appendChild(titleSpan);
  bar.appendChild(closeBtn);
  playerEl.appendChild(bar);
}

async function playTrackInline(track, activeEl) {
  if (!track) return;
  const { title = "", artist = "", url = "", id = "" } = track;
  const playerEl = document.getElementById("inline-spotify-player");
  if (!playerEl) return;

  const requestId = ++playbackRequestToken;
  const displayTitle = (title || "TRACK").toUpperCase();
  setActiveTrackRow(activeEl || null);

  let trackId = extractSpotifyTrackId({ id, url });
  const cacheKey = `${title}::${artist}`.toLowerCase();

  if (!trackId && trackIdCache.has(cacheKey)) {
    trackId = trackIdCache.get(cacheKey);
  }

  if (!trackId) {
    const workerUrl = (PROFILE_DATA.spotify.workerUrl || "").trim().replace(/\/$/, "");
    playerEl.textContent = "";
    renderInlinePlayerHeader(playerEl, `LOADING // ${displayTitle}`);
    playerEl.hidden = false;

    if (workerUrl) {
      try {
        const query = encodeURIComponent(`${title} ${artist}`.trim());
        const res = await fetch(`${workerUrl}/track-id?q=${query}`);
        if (res.ok) {
          const data = await res.json();
          const candidate = data && typeof data.id === "string" ? data.id.trim() : "";
          if (SPOTIFY_ID_RE.test(candidate)) {
            trackId = candidate;
            trackIdCache.set(cacheKey, trackId);
          }
        }
      } catch (_err) {
        // Handled below if trackId remains null
      }
    }
  }

  if (requestId !== playbackRequestToken) return;

  playerEl.textContent = "";
  if (!trackId) {
    renderInlinePlayerHeader(playerEl, `UNAVAILABLE // ${displayTitle}`);
    playerEl.hidden = false;
    return;
  }

  renderInlinePlayerHeader(playerEl, `PREVIEW // ${displayTitle}`);

  const iframe = document.createElement("iframe");
  iframe.src = `https://open.spotify.com/embed/track/${trackId}?utm_source=generator&theme=0`;
  iframe.width = "100%";
  iframe.height = "80";
  iframe.setAttribute("frameborder", "0");
  iframe.allow = "autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture";
  iframe.loading = "lazy";
  iframe.title = `Spotify preview: ${title || "Track"}`;

  playerEl.appendChild(iframe);
  playerEl.hidden = false;
}

function bindInteractiveTrack(el, getTrack) {
  if (!el || el.dataset.inlineBound === "true") return;
  el.dataset.inlineBound = "true";

  const activate = (e) => {
    e.preventDefault();
    const track = getTrack();
    if (track) playTrackInline(track, el);
  };

  el.addEventListener("click", activate);
  el.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " " || e.key === "Spacebar") {
      activate(e);
    }
  });
}

function renderSpotifyTrack(track, isLive) {
  const statusEl = document.getElementById("spotify-status");
  const titleEl = document.getElementById("spotify-title");
  const artistEl = document.getElementById("spotify-artist");
  const eqEl = document.getElementById("spotify-eq");

  currentSpotifyTrack = {
    title: track.title || "Unknown Track",
    artist: track.artist || "Unknown Artist",
    url: track.url || "",
    id: track.id || ""
  };

  statusEl.textContent = isLive ? "LIVE // PLAYING" : "LAST PLAYED";
  titleEl.textContent = currentSpotifyTrack.title;
  artistEl.textContent = currentSpotifyTrack.artist;
  eqEl.classList.toggle("is-live", Boolean(isLive));
}

async function fetchSpotifyNowPlaying() {
  const workerUrl = (PROFILE_DATA.spotify.workerUrl || "").trim();
  if (!workerUrl) return;
  try {
    const res = await fetch(workerUrl);
    if (!res.ok) throw new Error("Spotify worker error");
    const data = await res.json();
    if (data && data.title) {
      renderSpotifyTrack(
        {
          title: data.title,
          artist: data.artist || "",
          url: data.url || PROFILE_DATA.spotify.fallbackTrack.url,
          id: data.id || ""
        },
        Boolean(data.isPlaying)
      );
    }
  } catch (_err) {
    // Graceful fallback already rendered
  }
}

let setWeatherFxMode = null;

function wmoCodeToCondition(code, isDay) {
  const c = Number(code);
  if (c === 0 || c === 1) {
    return { label: "CLEAR", mode: isDay === 0 ? "stars" : "sun" };
  }
  if (c === 2 || c === 3) {
    return { label: "CLOUDY", mode: "clouds" };
  }
  if (c === 45 || c === 48) {
    return { label: "HAZE", mode: "haze" };
  }
  if ((c >= 51 && c <= 67) || (c >= 80 && c <= 82)) {
    return { label: "RAIN", mode: "rain" };
  }
  if (c >= 95 && c <= 99) {
    return { label: "STORM", mode: "storm" };
  }
  return { label: "FAIR", mode: isDay === 0 ? "stars" : "sun" };
}

async function fetchWithTimeout(url, options, timeoutMs) {
  const controller = typeof AbortController !== "undefined" ? new AbortController() : null;
  const timer = controller ? setTimeout(() => controller.abort(), timeoutMs) : null;
  try {
    const fetchOpts = controller ? { ...options, signal: controller.signal } : options;
    return await fetch(url, fetchOpts);
  } finally {
    if (timer) clearTimeout(timer);
  }
}

async function fetchWeather() {
  const { city, lat, lon } = PROFILE_DATA.weather;
  const badge = document.getElementById("weather-badge");
  const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,weather_code,is_day`;
  try {
    const res = await fetchWithTimeout(url, {}, 4000);
    if (!res.ok) throw new Error("Weather request failed");
    const data = await res.json();
    const cur = data && data.current;
    if (!cur || typeof cur.temperature_2m !== "number") throw new Error("Missing current weather");
    const temp = Math.round(cur.temperature_2m);
    const isDay = Number(cur.is_day) === 0 ? 0 : 1;
    const { label, mode } = wmoCodeToCondition(cur.weather_code, isDay);
    if (badge) {
      badge.textContent = `${city.toUpperCase()}: ${temp}°C // ${label}`;
    }
    if (typeof setWeatherFxMode === "function") {
      setWeatherFxMode(mode);
    }
  } catch (_err) {
    if (badge) {
      badge.textContent = "DUBAI, UAE";
    }
    if (typeof setWeatherFxMode === "function") {
      setWeatherFxMode("ambient");
    }
  }
}

/* =======================================================
   3. CHAPTERS VIEW (Horizontal Timeline + Detail Cards)
   ======================================================= */
function parseDateFraction(token) {
  const clean = token.trim();
  if (/present/i.test(clean)) return 2026.95;
  const months = {
    jan: 0, feb: 1, mar: 2, apr: 3, may: 4, jun: 5,
    jul: 6, aug: 7, sep: 8, oct: 9, nov: 10, dec: 11
  };
  const mMatch = clean.match(/^([A-Za-z]{3})\s+(\d{4})$/);
  if (mMatch) {
    const mo = months[mMatch[1].toLowerCase()] ?? 0;
    return parseInt(mMatch[2], 10) + mo / 12;
  }
  const yMatch = clean.match(/(\d{4})/);
  if (yMatch) return parseInt(yMatch[1], 10);
  return 2020;
}

function parsePeriodRange(period) {
  const parts = period.split(/[–-]/);
  const start = parseDateFraction(parts[0] || "2016");
  let end = parseDateFraction(parts[1] || "2026");
  if (parts[1] && /^\s*\d{4}\s*$/.test(parts[1])) {
    end += 0.5;
  }
  return { start, end };
}

function renderChapters() {
  const rowsEl = document.getElementById("timeline-rows");
  const logEl = document.getElementById("chapters-log");
  const upCloseTitle = document.getElementById("up-close-title");
  const upCloseMeta = document.getElementById("up-close-meta");
  const upCloseSummary = document.getElementById("up-close-summary");

  if (rowsEl) rowsEl.innerHTML = "";
  if (logEl) logEl.innerHTML = "";

  const MIN_YEAR = 2016;
  const MAX_YEAR = 2027;
  const SPAN = MAX_YEAR - MIN_YEAR;

  // 1. ABOUT tab interactive horizontal timeline (oldest -> newest)
  PROFILE_DATA.chapters.forEach((ch, idx) => {
    const { start, end } = parsePeriodRange(ch.period);
    const leftPct = Math.max(0, ((start - MIN_YEAR) / SPAN) * 100);
    const widthPct = Math.max(6, Math.min(100 - leftPct, ((end - start) / SPAN) * 100));

    if (rowsEl) {
      const row = document.createElement("div");
      row.className = "timeline-row";
      row.innerHTML = `
        <div class="timeline-row-label">
          <span>${String(idx + 1).padStart(2, "0")} // ${escapeHtml(ch.title)}</span>
          <span>${escapeHtml(ch.period)}</span>
        </div>
        <div class="timeline-track">
          <button
            type="button"
            class="timeline-bar ${idx === selectedChapterIdx ? "is-selected" : ""}"
            data-chapter-bar="${idx}"
            aria-label="Inspect ${escapeAttr(ch.title)} (${escapeAttr(ch.period)})"
          ></button>
        </div>
      `;
      const barEl = row.querySelector(".timeline-bar");
      if (barEl) {
        barEl.style.left = `${leftPct.toFixed(2)}%`;
        barEl.style.width = `${widthPct.toFixed(2)}%`;
      }
      rowsEl.appendChild(row);
    }
  });

  function updateUpClose(idx) {
    const ch = PROFILE_DATA.chapters[idx];
    if (!ch) return;
    selectedChapterIdx = idx;
    document.querySelectorAll("[data-chapter-bar]").forEach((el) => {
      el.classList.toggle("is-selected", Number(el.dataset.chapterBar) === idx);
    });
    if (upCloseTitle) upCloseTitle.textContent = ch.title;
    if (upCloseMeta) upCloseMeta.textContent = `${ch.period.toUpperCase()} // ${ch.org}`;
    if (upCloseSummary) upCloseSummary.textContent = ch.summary;
  }

  updateUpClose(selectedChapterIdx);

  if (rowsEl) {
    rowsEl.addEventListener("click", (e) => {
      const bar = e.target.closest("[data-chapter-bar]");
      if (bar) updateUpClose(Number(bar.dataset.chapterBar));
    });
    rowsEl.addEventListener("pointerover", (e) => {
      const bar = e.target.closest("[data-chapter-bar]");
      if (bar) updateUpClose(Number(bar.dataset.chapterBar));
    });
    rowsEl.addEventListener("focusin", (e) => {
      const bar = e.target.closest("[data-chapter-bar]");
      if (bar) updateUpClose(Number(bar.dataset.chapterBar));
    });
  }

  // 2. CHAPTERS tab detailed reverse-chronological log (newest first)
  if (logEl) {
    const newestFirst = [...PROFILE_DATA.chapters].reverse();
    newestFirst.forEach((ch) => {
      const article = document.createElement("article");
      article.className = "chapter-entry";
      const badgeText = ch.badge || ch.period;
      const highlightsHtml = Array.isArray(ch.highlights) && ch.highlights.length > 0
        ? `<ul class="chapter-highlights">${ch.highlights
            .map((h) => `<li>${escapeHtml(h)}</li>`)
            .join("")}</ul>`
        : "";

      article.innerHTML = `
        <div class="chapter-entry-head">
          <span class="chapter-badge">${escapeHtml(badgeText)}</span>
          <h2 class="chapter-entry-title">${escapeHtml(ch.title)}</h2>
        </div>
        <div class="chapter-entry-meta">${escapeHtml(ch.period.toUpperCase())} // ${escapeHtml(ch.org)}</div>
        <p class="chapter-entry-summary">${escapeHtml(ch.summary)}</p>
        ${highlightsHtml}
      `;
      logEl.appendChild(article);
    });
  }

  // 3. ABOUT directory index smooth scroll-to-top on click
  document.querySelectorAll("[data-dir-route]").forEach((link) => {
    link.addEventListener("click", () => {
      if (link.dataset.dirRoute === "cv") {
        unlockCvTab();
      }
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  });
}

/* =======================================================
   4. LAB VIEW (Clickable Bullet Drawers)
   ======================================================= */
function renderLab() {
  const list = document.getElementById("lab-list");
  if (!list) return;
  list.innerHTML = "";
  PROFILE_DATA.lab.forEach((item, idx) => {
    const article = document.createElement("article");
    article.className = "lab-card";
    const bullets = Array.isArray(item.bullets) ? item.bullets : [];
    const bulletsHtml = bullets
      .map((b) => `<li>${escapeHtml(b)}</li>`)
      .join("");

    article.innerHTML = `
      <div class="lab-trigger" role="button" tabindex="0" aria-expanded="false">
        <div class="lab-head">
          <span class="lab-title">${String(idx + 1).padStart(2, "0")} // ${escapeHtml(item.title)}</span>
          <span class="lab-subtitle">${escapeHtml(item.subtitle)}</span>
        </div>
        <span class="lab-toggle-badge" aria-hidden="true">[ + ]</span>
      </div>
      <div class="lab-detail">
        <ul class="lab-bullets">${bulletsHtml}</ul>
      </div>
    `;

    const trigger = article.querySelector(".lab-trigger");
    const badge = article.querySelector(".lab-toggle-badge");
    const toggle = (e) => {
      if (e) e.preventDefault();
      const nowOpen = article.classList.toggle("is-open");
      trigger.setAttribute("aria-expanded", nowOpen ? "true" : "false");
      badge.textContent = nowOpen ? "[ - ]" : "[ + ]";
    };

    trigger.addEventListener("click", toggle);
    trigger.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " " || e.key === "Spacebar") {
        toggle(e);
      }
    });

    list.appendChild(article);
  });
}

/* =======================================================
   5. HOBBIES VIEW
   ======================================================= */
function renderHobbies() {
  const grid = document.getElementById("hobbies-grid");
  if (!grid) return;
  grid.innerHTML = "";

  const items = Array.isArray(PROFILE_DATA.hobbies) ? PROFILE_DATA.hobbies : [];
  items.forEach((cat) => {
    const card = document.createElement("article");
    card.className = "card hobby-pill-card";
    const iconSvg = cat.icon && ICONS[cat.icon] ? ICONS[cat.icon] : "";
    card.innerHTML = `${iconSvg}<span class="hobby-pill-title">${escapeHtml(cat.title)}</span>`;
    grid.appendChild(card);
  });
}

/* =======================================================
   6. VISITORS VIEW (Full 1-bit Telemetry Dashboard + Globe)
   ======================================================= */
let visitorTelemetry =
  (PROFILE_DATA.visitors && PROFILE_DATA.visitors.fallbackData) || {
    totalVisits: 2,
    todayVisits: 2,
    countryCount: 2,
    cityCount: 2,
    latestVisit: { city: "Dubai", country: "United Arab Emirates", ts: Date.now() },
    cities: [
      { city: "Dubai", country: "United Arab Emirates", code: "AE", lat: 25.2, lon: 55.27, count: 1 },
      { city: "Kochi", country: "India", code: "IN", lat: 9.93, lon: 76.27, count: 1 }
    ],
    recent: [
      { city: "Dubai", country: "United Arab Emirates", ts: Date.now() },
      { city: "Kochi", country: "India", ts: Date.now() - 600000 }
    ],
    topCountries: [
      { name: "United Arab Emirates", count: 1 },
      { name: "India", count: 1 }
    ]
  };

let globeFocusCallback = null;

function formatRelativeTime(ts) {
  const num = Number(ts);
  if (!Number.isFinite(num)) return "just now";
  const diffSec = Math.max(0, Math.floor((Date.now() - num) / 1000));
  if (diffSec < 60) return "just now";
  const diffMin = Math.floor(diffSec / 60);
  if (diffMin < 60) return `${diffMin}m ago`;
  const diffHr = Math.floor(diffMin / 60);
  if (diffHr < 24) return `${diffHr}h ago`;
  const diffDay = Math.floor(diffHr / 24);
  return `${diffDay}d ago`;
}

function formatLocalHHMM(ts) {
  const d = new Date(Number(ts));
  if (Number.isNaN(d.getTime())) return "--:--";
  const hh = String(d.getHours()).padStart(2, "0");
  const mm = String(d.getMinutes()).padStart(2, "0");
  return `${hh}:${mm}`;
}

function renderVisitorDashboard() {
  const t = visitorTelemetry;
  const total = Number(t.totalVisits) || 0;
  const today = Number(t.todayVisits) || 0;
  const countries = Number(t.countryCount) || 0;
  const citiesCount = Number(t.cityCount) || (Array.isArray(t.cities) ? t.cities.length : 0);

  const totalEl = document.getElementById("stat-total-visits");
  const todayEl = document.getElementById("stat-today-visits");
  const countriesEl = document.getElementById("stat-country-count");
  const citiesEl = document.getElementById("stat-city-count");
  const latestPlaceEl = document.getElementById("stat-latest-place");
  const latestMetaEl = document.getElementById("stat-latest-meta");

  if (totalEl) totalEl.textContent = total.toLocaleString();
  if (todayEl) todayEl.textContent = today.toLocaleString();
  if (countriesEl) countriesEl.textContent = countries.toLocaleString();
  if (citiesEl) citiesEl.textContent = citiesCount.toLocaleString();

  const latest = t.latestVisit || (Array.isArray(t.recent) && t.recent[0]) || null;
  if (latestPlaceEl) {
    latestPlaceEl.textContent = latest
      ? `${latest.city || "Unknown"}, ${latest.country || ""}`.replace(/,\s*$/, "")
      : "—";
  }
  if (latestMetaEl) {
    latestMetaEl.textContent = latest
      ? `${formatRelativeTime(latest.ts)} · visit #${total.toLocaleString()}`
      : "waiting for arrival...";
  }

  // Recent visits (up to 8)
  const recentList = document.getElementById("recent-visits-list");
  const recentCountEl = document.getElementById("recent-visits-count");
  const recentItems = Array.isArray(t.recent) ? t.recent.slice(0, 8) : [];
  if (recentCountEl) {
    recentCountEl.textContent = `[${String(recentItems.length).padStart(2, "0")}]`;
  }
  if (recentList) {
    recentList.innerHTML = "";
    if (recentItems.length === 0) {
      const li = document.createElement("li");
      li.className = "recent-visit-row";
      li.textContent = "No visits logged yet.";
      recentList.appendChild(li);
    } else {
      recentItems.forEach((item) => {
        const li = document.createElement("li");
        li.className = "recent-visit-row";
        const place = `${item.city || "Unknown"}${item.country ? ", " + item.country : ""}`;
        li.innerHTML = `<span class="recent-visit-time">${escapeHtml(formatLocalHHMM(item.ts))}</span><span class="recent-visit-place">${escapeHtml(place)}</span>`;
        recentList.appendChild(li);
      });
    }
  }

  // Top countries
  const countriesList = document.getElementById("top-countries-list");
  const topCountriesCountEl = document.getElementById("top-countries-count");
  const topCountries = Array.isArray(t.topCountries) ? t.topCountries.slice(0, 8) : [];
  if (topCountriesCountEl) {
    topCountriesCountEl.textContent = `[${String(topCountries.length).padStart(2, "0")}]`;
  }
  if (countriesList) {
    countriesList.innerHTML = "";
    const maxCount = topCountries.reduce((m, c) => Math.max(m, Number(c.count) || 0), 1);
    if (topCountries.length === 0) {
      const li = document.createElement("li");
      li.className = "top-country-row";
      li.textContent = "No country data yet.";
      countriesList.appendChild(li);
    } else {
      topCountries.forEach((c) => {
        const count = Number(c.count) || 0;
        const pct = Math.max(8, Math.round((count / maxCount) * 100));
        const li = document.createElement("li");
        li.className = "top-country-row";
        li.innerHTML = `
          <div class="top-country-head">
            <span class="top-country-name">${escapeHtml(c.name || "Unknown")}</span>
            <span class="top-country-count">${escapeHtml(count.toLocaleString())}</span>
          </div>
          <div class="top-country-track"><span class="top-country-bar"></span></div>
        `;
        const barSpan = li.querySelector(".top-country-bar");
        if (barSpan) barSpan.style.width = `${pct}%`;
        countriesList.appendChild(li);
      });
    }
  }
}

function applyVisitorPayload(data) {
  if (!data || !Array.isArray(data.cities)) return;
  const validCities = data.cities
    .filter(
      (item) =>
        item &&
        typeof item.city === "string" &&
        item.city.trim().length > 0 &&
        Number.isFinite(Number(item.lat)) &&
        Number.isFinite(Number(item.lon))
    )
    .map((item) => ({
      city: item.city.trim().slice(0, 40),
      country: typeof item.country === "string" ? item.country.trim().slice(0, 48) : "",
      code: typeof item.code === "string" ? item.code.trim().slice(0, 4) : "",
      lat: Number(item.lat),
      lon: Number(item.lon),
      count: Math.max(1, Number(item.count) || 1)
    }));

  const edgeYou =
    data.you &&
    typeof data.you.lat === "number" &&
    typeof data.you.lon === "number" &&
    Number.isFinite(data.you.lat) &&
    Number.isFinite(data.you.lon)
      ? { lat: data.you.lat, lon: data.you.lon }
      : null;

  visitorTelemetry = {
    totalVisits: Number(data.totalVisits) || validCities.length,
    todayVisits: Number(data.todayVisits) || 0,
    countryCount: Number(data.countryCount) || 0,
    cityCount: Number(data.cityCount) || validCities.length,
    latestVisit: data.latestVisit || null,
    you: edgeYou,
    cities: validCities.length > 0 ? validCities : visitorTelemetry.cities,
    recent: Array.isArray(data.recent) ? data.recent : [],
    topCountries: Array.isArray(data.topCountries) ? data.topCountries : []
  };

  renderVisitorDashboard();

  const focusTarget = resolveYouCoord(visitorTelemetry);
  if (globeFocusCallback && focusTarget) {
    globeFocusCallback(focusTarget.lat, focusTarget.lon);
  }
}

function scheduleHumanVisitPost(endpoint) {
  try {
    if (sessionStorage.getItem("visit_logged") === "1") return;
  } catch (_err) {
    // Continue if storage is blocked
  }

  let delayElapsed = false;
  let hasInteracted = false;
  let postSent = false;

  const interactionEvents = ["pointerdown", "keydown", "scroll", "touchstart"];

  function cleanupListeners() {
    interactionEvents.forEach((evt) => {
      window.removeEventListener(evt, onInteraction);
    });
    document.removeEventListener("visibilitychange", tryPostVisit);
  }

  async function tryPostVisit() {
    if (postSent || !delayElapsed || !hasInteracted) return;
    if (document.visibilityState !== "visible") return;
    postSent = true;
    cleanupListeners();

    try {
      const res = await fetchWithTimeout(endpoint, { method: "POST" }, 5000);
      if (!res.ok) return;
      try {
        sessionStorage.setItem("visit_logged", "1");
      } catch (_err) {
        // Ignore storage errors
      }
      const data = await res.json();
      applyVisitorPayload(data);
    } catch (_err) {
      // Keep GET telemetry silently
    }
  }

  function onInteraction() {
    hasInteracted = true;
    tryPostVisit();
  }

  interactionEvents.forEach((evt) => {
    window.addEventListener(evt, onInteraction, { passive: true });
  });
  document.addEventListener("visibilitychange", tryPostVisit);

  setTimeout(() => {
    delayElapsed = true;
    tryPostVisit();
  }, 2500);
}

async function loadVisitorCities() {
  renderVisitorDashboard();
  const endpoint =
    (PROFILE_DATA.visitors && PROFILE_DATA.visitors.endpoint) ||
    "https://spotify-1bit.ananthakr1620.workers.dev/visit";

  // 1. Immediately GET existing telemetry so globe & counters populate right away
  try {
    const res = await fetchWithTimeout(endpoint, { method: "GET" }, 5000);
    if (!res.ok) throw new Error("Visit endpoint failed");
    const data = await res.json();
    applyVisitorPayload(data);
  } catch (_err) {
    const latestMetaEl = document.getElementById("stat-latest-meta");
    if (latestMetaEl) {
      latestMetaEl.textContent = "telemetry unavailable on current network";
    }
  }

  // 2. Gate POST /visit on visible tab + 2500ms dwell + real human interaction
  scheduleHumanVisitPost(endpoint);
}

const TIMEZONE_COORDS = {
  "Asia/Dubai": { lat: 25.2, lon: 55.27 },
  "Asia/Kolkata": { lat: 9.93, lon: 76.27 },
  "Asia/Calcutta": { lat: 9.93, lon: 76.27 },
  "Asia/Riyadh": { lat: 24.71, lon: 46.68 },
  "Asia/Qatar": { lat: 25.29, lon: 51.53 },
  "Asia/Muscat": { lat: 23.59, lon: 58.38 },
  "Asia/Singapore": { lat: 1.35, lon: 103.82 },
  "Asia/Tokyo": { lat: 35.68, lon: 139.65 },
  "Europe/London": { lat: 51.51, lon: -0.13 },
  "Europe/Berlin": { lat: 52.52, lon: 13.41 },
  "Europe/Paris": { lat: 48.86, lon: 2.35 },
  "America/New_York": { lat: 40.71, lon: -74.01 },
  "America/Chicago": { lat: 41.88, lon: -87.63 },
  "America/Los_Angeles": { lat: 34.05, lon: -118.24 },
  "Australia/Sydney": { lat: -33.87, lon: 151.21 }
};

function getOfflineTimezoneCoord() {
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
    if (tz && TIMEZONE_COORDS[tz]) {
      return TIMEZONE_COORDS[tz];
    }
  } catch (_err) {
    // Ignore Intl errors
  }
  return null;
}

function resolveYouCoord(telemetry) {
  if (
    telemetry &&
    telemetry.you &&
    typeof telemetry.you.lat === "number" &&
    typeof telemetry.you.lon === "number" &&
    Number.isFinite(telemetry.you.lat) &&
    Number.isFinite(telemetry.you.lon)
  ) {
    return { lat: telemetry.you.lat, lon: telemetry.you.lon };
  }
  const tzCoord = getOfflineTimezoneCoord();
  if (tzCoord) return tzCoord;
  return findLatestCityCoord(telemetry) || { lat: 25.2, lon: 55.27 };
}

function findLatestCityCoord(telemetry) {
  const cities = Array.isArray(telemetry.cities) ? telemetry.cities : [];
  if (cities.length === 0) return null;
  const lv = telemetry.latestVisit;
  if (lv && lv.city) {
    const lvCity = String(lv.city).trim().toLowerCase();
    const match = cities.find((c) => c.city.toLowerCase() === lvCity);
    if (match) return match;
  }
  return cities[0];
}

const FALLBACK_LAND_POINTS = [
  [25.2, 55.3], [24.7, 46.7], [9.9, 76.3], [19.1, 72.9], [28.6, 77.2],
  [51.5, -0.1], [48.9, 2.3], [52.5, 13.4], [40.7, -74.0], [34.0, -118.2],
  [35.7, 139.7], [1.3, 103.8], [-33.9, 151.2], [-23.5, -46.6], [30.0, 31.2]
];

function initGlobe() {
  const canvas = document.getElementById("globe-canvas");
  const ctx = canvas.getContext("2d");

  const W = canvas.width;
  const H = canvas.height;
  const CX = W / 2;
  const CY = H / 2;
  const R = 140;
  const DEG2RAD = Math.PI / 180;

  // Precompute trig for Natural Earth 110m bitmap land coordinates (~3,165 points)
  const rawLand =
    typeof WORLD_LAND_POINTS !== "undefined" && Array.isArray(WORLD_LAND_POINTS) && WORLD_LAND_POINTS.length > 0
      ? WORLD_LAND_POINTS
      : FALLBACK_LAND_POINTS;

  const landPoints = rawLand.map(([lat, lon]) => {
    const latRad = lat * DEG2RAD;
    return {
      cosLat: Math.cos(latRad),
      sinLat: Math.sin(latRad),
      lonRad: lon * DEG2RAD
    };
  });

  // Precompute dotted graticule points (30 deg lat/lon intervals)
  const graticuleDots = [];
  for (let lat = -60; lat <= 60; lat += 30) {
    const latRad = lat * DEG2RAD;
    const cosLat = Math.cos(latRad);
    const sinLat = Math.sin(latRad);
    for (let lon = -180; lon < 180; lon += 4) {
      graticuleDots.push({ cosLat, sinLat, lonRad: lon * DEG2RAD });
    }
  }
  for (let lon = -180; lon < 180; lon += 30) {
    const lonRad = lon * DEG2RAD;
    for (let lat = -84; lat <= 84; lat += 4) {
      const latRad = lat * DEG2RAD;
      graticuleDots.push({ cosLat: Math.cos(latRad), sinLat: Math.sin(latRad), lonRad });
    }
  }

  // Initial rotation centered on Worker edge coords (data.you), timezone fallback, or Dubai
  const initialTarget = resolveYouCoord(visitorTelemetry);
  let rotLon = initialTarget.lon * DEG2RAD;
  let rotLat = initialTarget.lat * DEG2RAD;
  let targetLon = null;
  let targetLat = null;
  let isDragging = false;
  let lastX = 0;
  let lastY = 0;
  let tick = 0;

  globeFocusCallback = (lat, lon) => {
    targetLon = lon * DEG2RAD;
    targetLat = lat * DEG2RAD;
  };

  let cachedThemeKey = null;
  let cachedSurface = "#141414";
  let cachedText = "#f4f4f0";

  function getThemeColors() {
    const themeKey = document.documentElement.getAttribute("data-theme") || "dark";
    if (themeKey !== cachedThemeKey) {
      const cs = getComputedStyle(document.documentElement);
      cachedSurface = cs.getPropertyValue("--surface").trim() || (themeKey === "light" ? "#ffffff" : "#141414");
      cachedText = cs.getPropertyValue("--text").trim() || (themeKey === "light" ? "#111111" : "#f4f4f0");
      cachedThemeKey = themeKey;
    }
    return { surfaceColor: cachedSurface, inkColor: cachedText };
  }

  function projectLatLon(latDeg, lonDeg, cosRotLat, sinRotLat) {
    const latRad = latDeg * DEG2RAD;
    const dLon = lonDeg * DEG2RAD - rotLon;
    const cosLat = Math.cos(latRad);
    const sinLat = Math.sin(latRad);
    const cosDLon = Math.cos(dLon);
    const z = sinRotLat * sinLat + cosRotLat * cosLat * cosDLon;
    return {
      x: CX + R * cosLat * Math.sin(dLon),
      y: CY - R * (cosRotLat * sinLat - sinRotLat * cosLat * cosDLon),
      z
    };
  }

  function draw() {
    tick++;
    if (targetLon !== null && targetLat !== null) {
      let dLon = targetLon - rotLon;
      while (dLon > Math.PI) dLon -= Math.PI * 2;
      while (dLon < -Math.PI) dLon += Math.PI * 2;
      rotLon += dLon * 0.08;
      rotLat += (targetLat - rotLat) * 0.08;
      if (Math.abs(dLon) < 0.004 && Math.abs(targetLat - rotLat) < 0.004) {
        targetLon = null;
        targetLat = null;
      }
    } else if (!isDragging) {
      rotLon += 0.0022;
    }

    const cosRotLat = Math.cos(rotLat);
    const sinRotLat = Math.sin(rotLat);
    const { surfaceColor, inkColor } = getThemeColors();

    // Clear canvas using active theme surface token
    ctx.fillStyle = surfaceColor;
    ctx.fillRect(0, 0, W, H);

    // Subtle dotted latitude/longitude graticule (30° intervals, ~20% opacity)
    ctx.fillStyle = inkColor;
    ctx.globalAlpha = 0.2;
    for (let i = 0; i < graticuleDots.length; i++) {
      const g = graticuleDots[i];
      const dLon = g.lonRad - rotLon;
      const cosDLon = Math.cos(dLon);
      const z = sinRotLat * g.sinLat + cosRotLat * g.cosLat * cosDLon;
      if (z <= 0) continue;
      const px = CX + R * g.cosLat * Math.sin(dLon);
      const py = CY - R * (cosRotLat * g.sinLat - sinRotLat * g.cosLat * cosDLon);
      ctx.fillRect(Math.round(px), Math.round(py), 1, 1);
    }

    // Sharp 1px outer globe circle
    ctx.globalAlpha = 0.7;
    ctx.strokeStyle = inkColor;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(CX, CY, R, 0, Math.PI * 2);
    ctx.stroke();

    // Dense 1-bit Natural Earth bitmap landmass (~80% opacity, 2x2 sharp squares)
    ctx.globalAlpha = 0.8;
    ctx.fillStyle = inkColor;
    for (let i = 0; i < landPoints.length; i++) {
      const pt = landPoints[i];
      const dLon = pt.lonRad - rotLon;
      const cosDLon = Math.cos(dLon);
      const z = sinRotLat * pt.sinLat + cosRotLat * pt.cosLat * cosDLon;
      if (z <= 0) continue;
      const px = CX + R * pt.cosLat * Math.sin(dLon);
      const py = CY - R * (cosRotLat * pt.sinLat - sinRotLat * pt.cosLat * cosDLon);
      ctx.fillRect(Math.round(px) - 1, Math.round(py) - 1, 2, 2);
    }

    // Visitor city squares & "you, roughly" target reticle at full contrast
    ctx.globalAlpha = 1;
    const cities = Array.isArray(visitorTelemetry.cities) ? visitorTelemetry.cities : [];
    const youCoord = resolveYouCoord(visitorTelemetry);

    cities.forEach((entry) => {
      const p = projectLatLon(entry.lat, entry.lon, cosRotLat, sinRotLat);
      if (p.z <= 0.04) return;

      const px = Math.round(p.x);
      const py = Math.round(p.y);
      const count = Math.max(1, Number(entry.count) || 1);
      const size = Math.min(7, Math.max(4, 3 + Math.round(Math.log2(count + 1))));
      const half = Math.floor(size / 2);
      ctx.fillStyle = surfaceColor;
      ctx.fillRect(px - half - 1, py - half - 1, size + 2, size + 2);
      ctx.fillStyle = inkColor;
      ctx.fillRect(px - half, py - half, size, size);
    });

    if (youCoord) {
      const yp = projectLatLon(youCoord.lat, youCoord.lon, cosRotLat, sinRotLat);
      if (yp.z > 0.04) {
        const px = Math.round(yp.x);
        const py = Math.round(yp.y);
        const outer = Math.floor(tick / 20) % 2 === 0 ? 12 : 14;
        const halfOuter = Math.floor(outer / 2);
        ctx.fillStyle = surfaceColor;
        ctx.fillRect(px - halfOuter - 1, py - halfOuter - 1, outer + 2, outer + 2);
        ctx.strokeStyle = inkColor;
        ctx.lineWidth = 1.5;
        ctx.strokeRect(px - halfOuter, py - halfOuter, outer, outer);
        ctx.fillStyle = inkColor;
        ctx.fillRect(px - 2, py - 2, 4, 4);
      }
    }

    requestAnimationFrame(draw);
  }

  // Pointer drag handlers (mouse + touch)
  canvas.addEventListener("pointerdown", (e) => {
    isDragging = true;
    targetLon = null;
    targetLat = null;
    lastX = e.clientX;
    lastY = e.clientY;
    canvas.setPointerCapture(e.pointerId);
  });

  canvas.addEventListener("pointermove", (e) => {
    if (!isDragging) return;
    const dx = e.clientX - lastX;
    const dy = e.clientY - lastY;
    lastX = e.clientX;
    lastY = e.clientY;
    rotLon -= dx * 0.008;
    rotLat = Math.max(-1.35, Math.min(1.35, rotLat + dy * 0.008));
  });

  function endDrag() {
    isDragging = false;
  }
  canvas.addEventListener("pointerup", endDrag);
  canvas.addEventListener("pointercancel", endDrag);

  requestAnimationFrame(draw);
}

/* =======================================================
   7. CV VIEW (Executive Summary + LinkedIn Route)
   ======================================================= */
function renderCv() {
  const cv = PROFILE_DATA.cv;
  const nameEl = document.getElementById("cv-header-name");
  const roleEl = document.getElementById("cv-header-role");
  const summaryEl = document.getElementById("cv-summary");
  const skillsEl = document.getElementById("cv-skills");
  const snapshotEl = document.getElementById("cv-snapshot");
  const linkedinBtn = document.getElementById("cv-linkedin-btn");
  const emailBtn = document.getElementById("cv-email-btn");

  if (nameEl) nameEl.textContent = PROFILE_DATA.name;
  if (roleEl && cv.role) roleEl.textContent = cv.role.toUpperCase();
  if (summaryEl) summaryEl.textContent = cv.summary || "";

  if (skillsEl && Array.isArray(cv.skills)) {
    skillsEl.innerHTML = cv.skills
      .map((s) => `<span class="tag">${escapeHtml(s)}</span>`)
      .join("");
  }

  if (snapshotEl && Array.isArray(cv.snapshot)) {
    snapshotEl.innerHTML = cv.snapshot
      .map((line) => `<li>${escapeHtml(line)}</li>`)
      .join("");
  }

  if (linkedinBtn) {
    const safeLinkedin = sanitizeHref(cv.linkedin, true);
    if (safeLinkedin) linkedinBtn.href = safeLinkedin;
  }

  if (emailBtn && cv.email) {
    const safeMail = sanitizeHref(`mailto:${cv.email}`, false);
    if (safeMail) emailBtn.href = safeMail;
    emailBtn.textContent = `[ EMAIL // ${cv.email} ]`;
  }
}

/* =======================================================
   8. UTILITIES & BOOTSTRAP
   ======================================================= */
function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function escapeAttr(str) {
  return escapeHtml(str);
}

function sanitizeHref(url, requireHttps) {
  if (typeof url !== "string") return "";
  const trimmed = url.trim();
  if (requireHttps) {
    return /^https:\/\//i.test(trimmed) ? trimmed : "";
  }
  if (/^(#|(\.\/)|https:\/\/|mailto:)/i.test(trimmed)) {
    return trimmed;
  }
  return "";
}

function initThemeToggle() {
  const icons = typeof ICONS !== "undefined" ? ICONS : {};

  function syncThemeUi(theme) {
    const isLight = theme === "light";
    const btn = document.getElementById("theme-toggle");
    if (btn) {
      const iconSvg = isLight ? (icons.moon || "") : (icons.sun || "");
      const label = isLight ? "[ DARK ]" : "[ LIGHT ]";
      btn.innerHTML = `${iconSvg}<span>${label}</span>`;
      btn.setAttribute("aria-pressed", isLight ? "true" : "false");
    }
    const heroAvatar = document.getElementById("hero-avatar");
    if (heroAvatar) {
      heroAvatar.src = isLight ? "avatar-light.png" : "avatar-dark.png";
    }
  }

  const current = document.documentElement.getAttribute("data-theme") === "light" ? "light" : "dark";
  document.documentElement.setAttribute("data-theme", current);
  syncThemeUi(current);

  document.addEventListener("click", (e) => {
    const toggleBtn = e.target.closest("#theme-toggle");
    if (!toggleBtn) return;
    const active = document.documentElement.getAttribute("data-theme") === "light" ? "light" : "dark";
    const nextTheme = active === "light" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", nextTheme);
    try {
      localStorage.setItem("theme", nextTheme);
    } catch (_err) {
      // Ignore storage errors in private browsing
    }
    syncThemeUi(nextTheme);
  });
}

function initWeatherFx() {
  const canvas = document.getElementById("seasonal-canvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  let rafId = null;
  let particles = [];
  let cachedTheme = null;
  let cachedInk = "#f4f4f0";
  let weatherMode = "ambient";
  let tick = 0;
  let nextLightningTick = 220;

  function getInitialPref() {
    try {
      const saved = localStorage.getItem("seasonal_fx");
      if (saved === "on" || saved === "off") return saved;
    } catch (_err) {
      // Ignore storage errors
    }
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return "off";
    }
    return "on";
  }

  let fxState = getInitialPref();

  function syncButton() {
    const btn = document.getElementById("fx-toggle");
    if (!btn) return;
    const isOn = fxState === "on";
    btn.textContent = isOn ? "[ FX: ON ]" : "[ FX: OFF ]";
    btn.setAttribute("aria-pressed", isOn ? "true" : "false");
  }

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  function buildParticles() {
    const W = canvas.width || window.innerWidth;
    const H = canvas.height || window.innerHeight;

    if (weatherMode === "stars") {
      const count = Math.min(64, Math.max(30, Math.floor(W / 24)));
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * W,
        y: Math.random() * (H * 0.58),
        phase: Math.random() * Math.PI * 2,
        speed: 0.02 + Math.random() * 0.04,
        cross: Math.random() > 0.78
      }));
      return;
    }

    if (weatherMode === "sun") {
      const count = Math.min(44, Math.max(22, Math.floor(W / 32)));
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * W,
        y: Math.random() * H,
        w: Math.random() > 0.6 ? 4 : 2,
        h: 2,
        vx: (Math.random() - 0.5) * 0.25,
        vy: -(0.18 + Math.random() * 0.32),
        phase: Math.random() * Math.PI * 2,
        alpha: 0.22 + Math.random() * 0.25
      }));
      return;
    }

    if (weatherMode === "clouds") {
      const count = Math.min(18, Math.max(10, Math.floor(W / 90)));
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * W,
        y: Math.random() * (H * 0.65),
        w: 24 + Math.floor(Math.random() * 28),
        vx: 0.14 + Math.random() * 0.22,
        alpha: 0.2 + Math.random() * 0.18
      }));
      return;
    }

    if (weatherMode === "haze") {
      const count = Math.min(34, Math.max(18, Math.floor(H / 28)));
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * W,
        y: Math.random() * H,
        w: 14 + Math.floor(Math.random() * 22),
        vx: 0.25 + Math.random() * 0.35,
        alpha: 0.18 + Math.random() * 0.2
      }));
      return;
    }

    if (weatherMode === "rain" || weatherMode === "storm") {
      const count = Math.min(72, Math.max(36, Math.floor(W / 20)));
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * W,
        y: Math.random() * H,
        vx: -1.1 - Math.random() * 0.6,
        vy: 4.5 + Math.random() * 2.8,
        alpha: 0.28 + Math.random() * 0.28
      }));
      return;
    }

    // Offline / ambient fallback: gentle 1-bit pixel drift
    const count = Math.min(44, Math.max(24, Math.floor(W / 32)));
    particles = Array.from({ length: count }, () => ({
      x: Math.random() * W,
      y: Math.random() * H,
      w: 2,
      h: Math.random() > 0.65 ? 4 : 2,
      vy: 0.3 + Math.random() * 0.5,
      vx: (Math.random() - 0.5) * 0.22,
      alpha: 0.22 + Math.random() * 0.25
    }));
  }

  function getInkColor() {
    const theme = document.documentElement.getAttribute("data-theme") || "dark";
    if (theme !== cachedTheme) {
      const cs = getComputedStyle(document.documentElement);
      cachedInk = cs.getPropertyValue("--text").trim() || (theme === "light" ? "#111111" : "#f4f4f0");
      cachedTheme = theme;
    }
    return cachedInk;
  }

  function frame() {
    if (fxState !== "on") return;
    tick++;
    const W = canvas.width;
    const H = canvas.height;
    ctx.clearRect(0, 0, W, H);
    const ink = getInkColor();
    ctx.fillStyle = ink;

    if (weatherMode === "stars") {
      for (let i = 0; i < particles.length; i++) {
        const s = particles[i];
        s.phase += s.speed;
        const a = 0.16 + ((Math.sin(s.phase) + 1) * 0.5) * 0.42;
        const px = Math.round(s.x);
        const py = Math.round(s.y);
        ctx.globalAlpha = a;
        ctx.fillRect(px, py, 2, 2);
        if (s.cross && a > 0.44) {
          ctx.fillRect(px - 2, py, 6, 2);
          ctx.fillRect(px, py - 2, 2, 6);
        }
      }
    } else if (weatherMode === "sun") {
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx + Math.sin(tick * 0.02 + p.phase) * 0.12;
        p.y += p.vy;
        if (p.y < -6) {
          p.y = H + 4;
          p.x = Math.random() * W;
        }
        if (p.x < -6) p.x = W + 4;
        if (p.x > W + 6) p.x = -4;
        ctx.globalAlpha = p.alpha;
        ctx.fillRect(Math.round(p.x), Math.round(p.y), p.w, p.h);
      }
    } else if (weatherMode === "clouds") {
      for (let i = 0; i < particles.length; i++) {
        const c = particles[i];
        c.x += c.vx;
        if (c.x > W + 40) {
          c.x = -c.w - 16;
          c.y = Math.random() * (H * 0.65);
        }
        ctx.globalAlpha = c.alpha;
        const bx = Math.round(c.x);
        const by = Math.round(c.y);
        for (let dx = 0; dx < c.w; dx += 4) {
          ctx.fillRect(bx + dx, by, 2, 2);
          if (dx > 2 && dx < c.w - 4) {
            ctx.fillRect(bx + dx + 2, by - 4, 2, 2);
          }
          if (dx < c.w - 2) {
            ctx.fillRect(bx + dx + 2, by + 4, 2, 2);
          }
        }
      }
    } else if (weatherMode === "haze") {
      for (let i = 0; i < particles.length; i++) {
        const h = particles[i];
        h.x += h.vx;
        if (h.x > W + 24) {
          h.x = -h.w - 12;
          h.y = Math.random() * H;
        }
        ctx.globalAlpha = h.alpha;
        const bx = Math.round(h.x);
        const by = Math.round(h.y);
        for (let dx = 0; dx < h.w; dx += 4) {
          ctx.fillRect(bx + dx, by, 2, 2);
        }
      }
    } else if (weatherMode === "rain" || weatherMode === "storm") {
      for (let i = 0; i < particles.length; i++) {
        const r = particles[i];
        r.x += r.vx;
        r.y += r.vy;
        if (r.y > H + 12 || r.x < -12) {
          r.y = -10;
          r.x = Math.random() * (W + 80);
        }
        ctx.globalAlpha = r.alpha;
        const px = Math.round(r.x);
        const py = Math.round(r.y);
        ctx.fillRect(px, py, 2, 2);
        ctx.fillRect(px - 1, py + 3, 2, 2);
        ctx.fillRect(px - 2, py + 6, 2, 2);
      }
      if (weatherMode === "storm" && tick >= nextLightningTick) {
        if (tick < nextLightningTick + 3) {
          ctx.globalAlpha = 0.08;
          ctx.fillRect(0, 0, W, H);
        } else {
          nextLightningTick = tick + 180 + Math.floor(Math.random() * 240);
        }
      }
    } else {
      for (let i = 0; i < particles.length; i++) {
        const f = particles[i];
        f.y += f.vy;
        f.x += f.vx;
        if (f.y > H + 6) {
          f.y = -6;
          f.x = Math.random() * W;
        }
        if (f.x < -6) f.x = W + 4;
        if (f.x > W + 6) f.x = -4;
        ctx.globalAlpha = f.alpha;
        ctx.fillRect(Math.round(f.x), Math.round(f.y), f.w, f.h);
      }
    }

    ctx.globalAlpha = 1;
    rafId = requestAnimationFrame(frame);
  }

  function startFx() {
    canvas.hidden = false;
    resizeCanvas();
    if (particles.length === 0) buildParticles();
    if (rafId !== null) cancelAnimationFrame(rafId);
    rafId = requestAnimationFrame(frame);
  }

  function stopFx() {
    if (rafId !== null) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    canvas.hidden = true;
  }

  setWeatherFxMode = (nextMode) => {
    const valid = ["sun", "stars", "clouds", "haze", "rain", "storm", "ambient"];
    const resolved = valid.includes(nextMode) ? nextMode : "ambient";
    if (resolved === weatherMode && particles.length > 0) return;
    weatherMode = resolved;
    if (fxState === "on") {
      resizeCanvas();
      buildParticles();
    } else {
      particles = [];
    }
  };

  window.addEventListener("resize", () => {
    if (fxState !== "on") return;
    resizeCanvas();
    buildParticles();
  });

  document.addEventListener("click", (e) => {
    const btn = e.target.closest("#fx-toggle");
    if (!btn) return;
    fxState = fxState === "on" ? "off" : "on";
    try {
      localStorage.setItem("seasonal_fx", fxState);
    } catch (_err) {
      // Ignore storage errors
    }
    syncButton();
    if (fxState === "on") {
      startFx();
    } else {
      stopFx();
    }
  });

  syncButton();
  if (fxState === "on") {
    startFx();
  } else {
    stopFx();
  }
}

function initKeyboardShortcuts() {
  const KEY_ROUTE_MAP = {
    "1": "#/about",
    "2": "#/chapters",
    "3": "#/lab",
    "4": "#/hobbies",
    "5": "#/visitors"
  };

  document.addEventListener("keydown", (e) => {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    const target = e.target;
    if (
      target &&
      (target.tagName === "INPUT" ||
        target.tagName === "TEXTAREA" ||
        target.tagName === "SELECT" ||
        target.isContentEditable)
    ) {
      return;
    }
    const nextHash = KEY_ROUTE_MAP[e.key];
    if (nextHash && window.location.hash !== nextHash) {
      window.location.hash = nextHash;
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  });
}

function init() {
  document.getElementById("footer-year").textContent = String(new Date().getFullYear());
  const updatedEl = document.getElementById("footer-updated");
  if (updatedEl && PROFILE_DATA.lastUpdated) {
    updatedEl.textContent = PROFILE_DATA.lastUpdated.toUpperCase();
  }
  initThemeToggle();
  initWeatherFx();
  initKeyboardShortcuts();
  initAvatar();
  renderAbout();
  renderChapters();
  renderLab();
  renderHobbies();
  renderCv();
  renderRoute();

  // Async live data hooks
  fetchWeather();
  fetchSpotifyNowPlaying();
  loadVisitorCities();
}

init();
    })();
  