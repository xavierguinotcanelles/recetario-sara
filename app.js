/* ==========================================================================
   Diez sellos · Edición v4 (Interactividad de cocina)
   - Galería filtrable + modal/drawer de receta con acordiones y créditos
   - Temporizadores Crispi a 1 toque + barra inferior fija + aviso Web Audio API
   - Menús para dos + lista de compra del súper persistida en localStorage
   - Despensa de 18 botes con búsqueda, filtro nevera/alacena y popover [Nº]
   ========================================================================== */

(function () {
  "use strict";

  const DATA = window.RECETARIO_DATA;
  if (!DATA) return;

  const STORAGE_SHOPPING = "diez_sellos_shopping_v4";
  const STORAGE_SOUND = "diez_sellos_sound_v4";

  const state = {
    dishFilter: "all",
    activeMenuId: DATA.menus[0].id,
    pantryFilter: "all",
    pantryQuery: "",
    activeRecipeId: null,
    activeJarId: null,
    shoppingChecked: loadJSON(STORAGE_SHOPPING, {}),
    soundEnabled: loadJSON(STORAGE_SOUND, true),
    timer: {
      recipeId: null,
      stageIndex: 0,
      pass: 1,
      repeatTotal: 1,
      mode: "",
      dishTitle: "",
      stageLabel: "",
      totalSec: 0,
      remainingSec: 0,
      endAt: null,
      status: "idle", // idle | running | paused | done
      intervalId: null
    }
  };

  let audioCtx = null;
  let toastTimer = null;
  let lastFocusedEl = null;

  // --------------------------------------------------------------------------
  // Helpers
  // --------------------------------------------------------------------------

  function loadJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (_) {
      return fallback;
    }
  }

  function saveJSON(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (_) {
      // ignore storage quota / private mode failures
    }
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function getRecipe(id) {
    return DATA.recipes.find((r) => r.id === Number(id)) || null;
  }

  function getJar(id) {
    return DATA.pantry.find((j) => j.id === Number(id)) || null;
  }

  /**
   * Formats inline recipe text: turns [NºX] into clickable jar buttons
   * and highlights Ninja CRISPi mode names in parentheses.
   */
  function formatRecipeText(text) {
    let html = escapeHtml(text);

    // Highlight Crispi modes in parentheses e.g. (Air Fry), (Max Crisp), (Recrisp)
    html = html.replace(
      /\((Air Fry|Max Crisp|Recrisp|Keep Warm|Roast)\)/g,
      '(<span class="inline-mode">$1</span>)'
    );

    // Turn [NºX] into clickable buttons
    html = html.replace(/\[Nº\s?(\d+)\]/g, (_, num) => {
      const jar = getJar(num);
      const label = jar ? `Ver bote Nº${num}: ${escapeHtml(jar.name)}` : `Ver bote Nº${num}`;
      return `<button type="button" class="jar-ref-btn" data-jar-id="${num}" aria-label="${label}">Nº${num}</button>`;
    });

    return html;
  }

  function formatMMSS(totalSec) {
    const clamped = Math.max(0, Math.ceil(totalSec));
    const mins = Math.floor(clamped / 60);
    const secs = clamped % 60;
    return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
  }

  function showToast(msg) {
    const el = document.getElementById("toast");
    if (!el) return;
    el.textContent = msg;
    el.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      el.hidden = true;
    }, 2400);
  }

  function spiceBadgeClass(level) {
    if (level === "hot") return "is-hot";
    if (level === "mild") return "is-mild";
    return "is-none";
  }

  // --------------------------------------------------------------------------
  // Web Audio API gentle chime (unlocked on user interaction)
  // --------------------------------------------------------------------------

  function unlockAudio() {
    try {
      const AudioContextCtor = window.AudioContext || window.webkitAudioContext;
      if (!AudioContextCtor) return;
      if (!audioCtx) {
        audioCtx = new AudioContextCtor();
      }
      if (audioCtx.state === "suspended") {
        audioCtx.resume();
      }
    } catch (_) {
      // Web Audio not available
    }
  }

  function playGentleChime() {
    if (!state.soundEnabled) return;
    try {
      const AudioContextCtor = window.AudioContext || window.webkitAudioContext;
      if (!AudioContextCtor) return;
      if (!audioCtx) audioCtx = new AudioContextCtor();
      if (audioCtx.state === "suspended") audioCtx.resume();

      const now = audioCtx.currentTime;
      // Warm ascending bell motif played twice gently
      const notes = [
        { freq: 523.25, delay: 0.0, dur: 0.8 },   // C5
        { freq: 659.25, delay: 0.16, dur: 0.85 }, // E5
        { freq: 783.99, delay: 0.32, dur: 1.05 }, // G5
        { freq: 523.25, delay: 1.15, dur: 0.8 },  // C5
        { freq: 659.25, delay: 1.31, dur: 0.85 }, // E5
        { freq: 1046.5, delay: 1.47, dur: 1.2 }   // C6
      ];

      notes.forEach(({ freq, delay, dur }) => {
        const osc = audioCtx.createOscillator();
        const overtone = audioCtx.createOscillator();
        const gain = audioCtx.createGain();

        osc.type = "sine";
        osc.frequency.setValueAtTime(freq, now + delay);

        overtone.type = "triangle";
        overtone.frequency.setValueAtTime(freq * 2, now + delay);

        const overtoneGain = audioCtx.createGain();
        overtoneGain.gain.setValueAtTime(0.08, now + delay);

        gain.gain.setValueAtTime(0.0001, now + delay);
        gain.gain.exponentialRampToValueAtTime(0.18, now + delay + 0.025);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + delay + dur);

        osc.connect(gain);
        overtone.connect(overtoneGain);
        overtoneGain.connect(gain);
        gain.connect(audioCtx.destination);

        osc.start(now + delay);
        overtone.start(now + delay);
        osc.stop(now + delay + dur + 0.03);
        overtone.stop(now + delay + dur + 0.03);
      });
    } catch (_) {
      // Ignore audio errors
    }
  }

  // --------------------------------------------------------------------------
  // Render: Hero Strip & Dish Gallery
  // --------------------------------------------------------------------------

  function renderHeroStrip() {
    const container = document.getElementById("hero-strip-grid");
    if (!container) return;
    container.innerHTML = DATA.recipes
      .map(
        (r) => `
      <button type="button" class="hero-thumb" data-open-recipe="${r.id}" aria-label="Abrir receta ${r.id}: ${escapeHtml(r.title)}">
        <img src="${r.img}" alt="${escapeHtml(r.shortTitle)}" loading="eager">
        <span>${r.id}</span>
      </button>`
      )
      .join("");
  }

  function filterDishes(recipes) {
    switch (state.dishFilter) {
      case "japon":
        return recipes.filter((r) => r.regionGroup === "japon");
      case "corea":
        return recipes.filter((r) => r.regionGroup === "corea");
      case "sudeste-china":
        return recipes.filter((r) => r.regionGroup === "sudeste" || r.regionGroup === "china");
      case "no-spice":
        return recipes.filter((r) => r.spiceLevel === "none");
      case "quick":
        return recipes.filter((r) => r.timeMinutes <= 30);
      default:
        return recipes;
    }
  }

  function renderDishGallery() {
    const grid = document.getElementById("dish-grid");
    if (!grid) return;

    const list = filterDishes(DATA.recipes);
    if (!list.length) {
      grid.innerHTML = `<div class="empty-state">No hay platos con ese filtro.</div>`;
      return;
    }

    grid.innerHTML = list
      .map((r) => {
        const timerCount = r.timers.length;
        return `
        <button type="button" class="dish-card" data-open-recipe="${r.id}" aria-label="Abrir receta ${r.id}: ${escapeHtml(r.title)}">
          <div class="dish-photo-wrap">
            <img src="${r.img}" alt="${escapeHtml(r.title)}" loading="lazy">
            <span class="dish-num">${r.id}</span>
            <span class="dish-hanko" lang="ja">${escapeHtml(r.hanko)}</span>
          </div>
          <div class="dish-card-body">
            <h3 class="dish-card-title">${escapeHtml(r.title)}</h3>
            <div class="dish-card-meta">
              <span>${escapeHtml(r.country)}</span>
              <span aria-hidden="true">·</span>
              <span>${escapeHtml(r.time)}</span>
            </div>
            <div class="dish-card-tags">
              <span class="spice-badge ${spiceBadgeClass(r.spiceLevel)}">${escapeHtml(r.spice)}</span>
              <span class="timer-count-pill">⏱ ${timerCount} ${timerCount === 1 ? "fase" : "fases"}</span>
            </div>
          </div>
        </button>`;
      })
      .join("");
  }

  // --------------------------------------------------------------------------
  // Render: Menus & Interactive Shopping List
  // --------------------------------------------------------------------------

  function renderMenuTabs() {
    const tabsEl = document.getElementById("menu-tabs");
    if (!tabsEl) return;

    tabsEl.innerHTML = DATA.menus
      .map((m) => {
        const active = m.id === state.activeMenuId;
        return `
        <button type="button"
          class="menu-tab ${active ? "is-active" : ""}"
          role="tab"
          aria-selected="${active ? "true" : "false"}"
          data-menu-tab="${m.id}">
          <span class="menu-tab-kicker">${escapeHtml(m.number)}</span>
          <span class="menu-tab-title">${escapeHtml(m.title)}</span>
          <span class="menu-tab-origin">${escapeHtml(m.origin)}</span>
        </button>`;
      })
      .join("");
  }

  function renderMenuPanel() {
    const panel = document.getElementById("menu-panel");
    if (!panel) return;
    const menu = DATA.menus.find((m) => m.id === state.activeMenuId) || DATA.menus[0];

    const allItems = menu.shoppingList.flatMap((g) => g.items);
    const totalItems = allItems.length;
    const checkedCount = allItems.filter((it) => Boolean(state.shoppingChecked[it.id])).length;
    const pct = totalItems ? Math.round((checkedCount / totalItems) * 100) : 0;

    const dishChipsHtml = menu.dishIds
      .map((id) => {
        const r = getRecipe(id);
        if (!r) return "";
        return `
        <button type="button" class="dish-jump-chip" data-open-recipe="${r.id}">
          <span class="chip-num">${r.id}</span>
          <span>${escapeHtml(r.shortTitle)}</span>
        </button>`;
      })
      .join("");

    const timelineHtml = menu.timeline
      .map(
        (step) => `
      <li class="menu-step">
        <span class="menu-order">${escapeHtml(step.order)}</span>
        <div>
          <button type="button" class="menu-step-title" data-open-recipe="${step.recipeId}">
            ${escapeHtml(step.label)}
          </button>
          <p class="menu-step-detail">${formatRecipeText(step.detail)}</p>
        </div>
      </li>`
      )
      .join("");

    const pantryChipsHtml = menu.pantryIds
      .map((id) => {
        const jar = getJar(id);
        if (!jar) return "";
        return `<button type="button" class="jar-ref-btn" data-jar-id="${jar.id}">Nº${jar.id} · ${escapeHtml(jar.name)}</button>`;
      })
      .join("");

    const shoppingGroupsHtml = menu.shoppingList
      .map((grp) => {
        const itemsHtml = grp.items
          .map((item) => {
            const isChecked = Boolean(state.shoppingChecked[item.id]);
            return `
            <li class="shopping-item ${isChecked ? "is-checked" : ""}">
              <label>
                <input type="checkbox" data-shop-item="${item.id}" ${isChecked ? "checked" : ""}>
                <span>${formatRecipeText(item.text)}</span>
              </label>
            </li>`;
          })
          .join("");
        return `
          <h5 class="shopping-group-title">${escapeHtml(grp.group)}</h5>
          <ul class="shopping-list">${itemsHtml}</ul>`;
      })
      .join("");

    panel.innerHTML = `
      <div class="menu-header">
        <h3>${escapeHtml(menu.number)} · ${escapeHtml(menu.title)}</h3>
        <p class="menu-summary">${escapeHtml(menu.summary)}</p>
        <div class="menu-dish-chips" aria-label="Platos de este menú">
          ${dishChipsHtml}
        </div>
      </div>

      <div class="menu-columns">
        <div>
          <h4 class="menu-subhead">Orden en la Crispi</h4>
          <div class="menu-prep-callout">${escapeHtml(menu.prepNote)}</div>
          <ol class="menu-timeline">${timelineHtml}</ol>
          <p class="menu-drink"><strong>Para beber:</strong> ${escapeHtml(menu.drink)}</p>
          <div class="menu-pantry-ref">
            <span class="menu-pantry-label">De tu despensa (toca para ver el bote):</span>
            <div class="menu-jar-pills">${pantryChipsHtml}</div>
          </div>
        </div>

        <div>
          <div class="shopping-box">
            <div class="shopping-top">
              <h4 class="menu-subhead" style="margin:0">Lista de compra del súper</h4>
              <span class="shopping-progress" id="shopping-progress">${checkedCount} de ${totalItems} marcados</span>
            </div>
            <div class="shopping-bar-track" aria-hidden="true">
              <div class="shopping-bar-fill" style="width:${pct}%"></div>
            </div>
            ${shoppingGroupsHtml}
            <div class="shopping-actions">
              <button type="button" class="btn-outline" id="copy-shopping-btn">📋 Copiar pendientes</button>
              <button type="button" class="btn-outline" id="reset-shopping-btn">Desmarcar todo</button>
            </div>
          </div>
        </div>
      </div>`;
  }

  function copyActiveShoppingList() {
    const menu = DATA.menus.find((m) => m.id === state.activeMenuId) || DATA.menus[0];
    const allItems = menu.shoppingList.flatMap((g) => g.items);
    const pending = allItems.filter((it) => !state.shoppingChecked[it.id]);
    const toCopy = pending.length ? pending : allItems;
    const header = `${menu.number} · ${menu.title} — Lista del súper:\n`;
    const body = toCopy.map((it) => `- ${it.text}`).join("\n");
    const fullText = header + body;

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(fullText).then(
        () => showToast("Lista copiada para llevar al súper"),
        () => fallbackCopy(fullText)
      );
    } else {
      fallbackCopy(fullText);
    }
  }

  function fallbackCopy(text) {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
      showToast("Lista copiada para llevar al súper");
    } catch (_) {
      showToast("No se pudo copiar automáticamente");
    }
    document.body.removeChild(ta);
  }

  // --------------------------------------------------------------------------
  // Render: La despensa (18 botes)
  // --------------------------------------------------------------------------

  function filterPantry() {
    let list = DATA.pantry;
    if (state.pantryFilter === "nevera") {
      list = list.filter((j) => j.storage === "nevera");
    } else if (state.pantryFilter === "alacena") {
      list = list.filter((j) => j.storage === "alacena");
    }

    const q = state.pantryQuery.trim().toLowerCase();
    if (q) {
      list = list.filter((j) => {
        const recipeNames = j.recipes
          .map((rid) => getRecipe(rid)?.title || "")
          .join(" ")
          .toLowerCase();
        return (
          j.name.toLowerCase().includes(q) ||
          j.brand.toLowerCase().includes(q) ||
          j.description.toLowerCase().includes(q) ||
          String(j.id) === q ||
          `nº${j.id}` === q ||
          recipeNames.includes(q)
        );
      });
    }
    return list;
  }

  function renderPantry() {
    const grid = document.getElementById("pantry-grid");
    if (!grid) return;

    const list = filterPantry();
    if (!list.length) {
      grid.innerHTML = `<div class="empty-state">Ningún bote coincide con «${escapeHtml(state.pantryQuery)}».</div>`;
      return;
    }

    grid.innerHTML = list
      .map((jar) => {
        const recipeBtns = jar.recipes
          .map((rid) => {
            const r = getRecipe(rid);
            if (!r) return "";
            const note = jar.recipeNotes && jar.recipeNotes[rid] ? ` (${jar.recipeNotes[rid]})` : "";
            return `
            <button type="button" class="mini-recipe-btn" data-open-recipe="${r.id}">
              ${r.id} · ${escapeHtml(r.shortTitle)}${escapeHtml(note)}
            </button>`;
          })
          .join("");

        return `
        <article class="jar-card" id="jar-card-${jar.id}">
          <div class="jar-media">
            <img src="${jar.img}" alt="${escapeHtml(jar.name)}" loading="lazy">
            <span class="jar-seal" aria-label="Bote número ${jar.id}">${jar.id}</span>
            <span class="storage-badge is-${jar.storage}">${escapeHtml(jar.storageLabel)}</span>
          </div>
          <div>
            <h3 class="jar-title">${escapeHtml(jar.name)}</h3>
            <div class="jar-brand">${escapeHtml(jar.brand)}</div>
          </div>
          <p class="jar-desc">${escapeHtml(jar.description)}</p>
          <div class="jar-recipes">
            <span class="jar-recipes-label">Recetas:</span>
            ${recipeBtns}
          </div>
          <a class="jar-link" href="${jar.url}" target="_blank" rel="noopener noreferrer">
            <span>Reponer en Oriental Market</span>
            <span aria-hidden="true">↗</span>
          </a>
        </article>`;
      })
      .join("");
  }

  // --------------------------------------------------------------------------
  // Render: Crispi Guide
  // --------------------------------------------------------------------------

  function renderCrispiGuide() {
    const root = document.getElementById("crispi-guide");
    if (!root) return;
    const g = DATA.crispiGuide;

    const modesHtml = g.modes
      .map(
        (m) => `
      <div class="mode-row">
        <div><span class="mode-pill ${m.accent ? "is-shu" : ""}">${escapeHtml(m.name)}</span></div>
        <div class="mode-desc">
          ${escapeHtml(m.purpose)}
          <span class="mode-book">En este libro: ${escapeHtml(m.inBook)}</span>
        </div>
      </div>`
      )
      .join("");

    const tempsHtml = g.temperatures
      .map(
        (t) => `
      <div class="temp-box">
        <span class="temp-num">${escapeHtml(t.temp)}</span>
        <div>
          <strong>${escapeHtml(t.what)}</strong>
          <p>${escapeHtml(t.detail)}</p>
        </div>
      </div>`
      )
      .join("");

    const listItems = (arr) => arr.map((x) => `<li>${escapeHtml(x)}</li>`).join("");

    const errorsHtml = g.errors
      .map(
        (e) => `
      <li>
        <span class="error-code">${escapeHtml(e.code)}</span>
        <span>${escapeHtml(e.fix)}</span>
      </li>`
      )
      .join("");

    root.innerHTML = `
      <div class="crispi-top-grid">
        <article class="crispi-card">
          <h3>Qué modo para qué</h3>
          <div class="modes-list">${modesHtml}</div>
        </article>
        <article class="crispi-card">
          <h3>Temperaturas internas (pincho)</h3>
          <div class="temp-boxes">${tempsHtml}</div>
          <p style="margin:12px 0 0;font-size:15px;color:var(--muted)">
            La Crispi no permite elegir grados: el modo fija la temperatura y manda el punto al terminar.
          </p>
        </article>
      </div>

      <div class="crispi-cards-grid">
        <article class="crispi-card">
          <h3>Botones y antes de empezar</h3>
          <ul class="crispi-list">${listItems(g.buttonsAndSetup)}</ul>
        </article>
        <article class="crispi-card">
          <h3>Reglas de oro</h3>
          <ul class="crispi-list">${listItems(g.goldenRules)}</ul>
        </article>
        <article class="crispi-card">
          <h3>El cristal y limpieza</h3>
          <ul class="crispi-list">${listItems(g.glassAndCleaning)}</ul>
        </article>
        <article class="crispi-card">
          <h3>Si algo va mal</h3>
          <ul class="errors-list">${errorsHtml}</ul>
        </article>
      </div>`;
  }

  // --------------------------------------------------------------------------
  // Recipe Modal / Drawer
  // --------------------------------------------------------------------------

  function openRecipeModal(id, pushHash = true) {
    const r = getRecipe(id);
    if (!r) return;

    if (!state.activeRecipeId) {
      lastFocusedEl = document.activeElement;
    }

    state.activeRecipeId = r.id;
    renderRecipeModalContent(r);

    const backdrop = document.getElementById("recipe-modal");
    backdrop.hidden = false;
    document.body.classList.add("modal-open");

    const scrollArea = document.getElementById("modal-body");
    if (scrollArea) scrollArea.scrollTop = 0;

    const sheet = backdrop.querySelector(".modal-sheet");
    if (sheet) sheet.focus();

    if (pushHash) {
      try {
        history.replaceState(null, "", `#plato-${r.id}`);
      } catch (_) {}
    }
  }

  function closeRecipeModal(clearHash = true) {
    const backdrop = document.getElementById("recipe-modal");
    if (!backdrop || backdrop.hidden) return;
    backdrop.hidden = true;
    state.activeRecipeId = null;

    if (document.getElementById("jar-modal")?.hidden) {
      document.body.classList.remove("modal-open");
    }

    if (clearHash && location.hash.startsWith("#plato-")) {
      try {
        history.replaceState(null, "", "#platos");
      } catch (_) {}
    }

    if (lastFocusedEl && typeof lastFocusedEl.focus === "function") {
      lastFocusedEl.focus();
    }
  }

  function renderRecipeModalContent(r) {
    const counter = document.getElementById("modal-counter");
    if (counter) counter.textContent = `${r.id} / ${DATA.recipes.length}`;

    const totalIngredientsCount = r.ingredients.reduce((sum, g) => sum + g.items.length, 0);

    const timersHtml = r.timers
      .map((t, idx) => {
        const isCurrent =
          state.timer.recipeId === r.id &&
          state.timer.stageIndex === idx &&
          (state.timer.status === "running" || state.timer.status === "paused");

        const passBadge = t.repeatTotal ? ` ×${t.repeatTotal}` : "";
        return `
        <button type="button"
          class="stage-timer-btn ${isCurrent ? "is-running" : ""}"
          data-start-timer="${r.id}:${idx}">
          <div class="stage-timer-top">
            <span class="stage-mins">${t.minutes} min${passBadge}</span>
            <span class="stage-mode">${escapeHtml(t.mode)}</span>
          </div>
          <span class="stage-label">${escapeHtml(t.label)}</span>
          <span class="stage-note">${escapeHtml(t.note)}</span>
        </button>`;
      })
      .join("");

    const ingredientsHtml = r.ingredients
      .map(
        (grp) => `
      <div class="ing-group">
        <h4 class="ing-group-title">${escapeHtml(grp.group)}</h4>
        <ul class="ing-list">
          ${grp.items.map((item) => `<li>${formatRecipeText(item)}</li>`).join("")}
        </ul>
      </div>`
      )
      .join("");

    const beforeHtml = r.beforeStart.map((b) => `<li>${formatRecipeText(b)}</li>`).join("");
    const stepsHtml = r.steps.map((s) => `<li><div>${formatRecipeText(s)}</div></li>`).join("");
    const tipsHtml = r.tips.map((t) => `<p>${formatRecipeText(t)}</p>`).join("");

    const body = document.getElementById("modal-body");
    body.innerHTML = `
      <div class="modal-hero">
        <div class="modal-photo-frame">
          <img src="${r.img}" alt="${escapeHtml(r.title)}">
          <span class="modal-hanko" lang="ja">${escapeHtml(r.hanko)}</span>
        </div>

        <div>
          <div class="modal-num-row">
            <span class="modal-num-circle">${r.id}</span>
            <span class="modal-country">${escapeHtml(r.country)}</span>
          </div>
          <h2 class="modal-title" id="modal-title">${escapeHtml(r.title)}</h2>
          <div class="ficha-grid">
            <span class="ficha-pill">${escapeHtml(r.servings)}</span>
            <span class="ficha-pill">⏱ ${escapeHtml(r.time)}</span>
            <span class="ficha-pill">${escapeHtml(r.difficulty)}</span>
            <span class="ficha-pill spice-badge ${spiceBadgeClass(r.spiceLevel)}">${escapeHtml(r.spice)} · ${escapeHtml(r.spiceNote)}</span>
            <span class="ficha-pill">Crispi ${escapeHtml(r.container)}</span>
          </div>
          <p class="ficha-detail">${escapeHtml(r.timeDetail)}</p>
        </div>
      </div>

      <!-- 1-Tap Crispi Timers -->
      <section class="crispi-timers-box" aria-label="Temporizadores Ninja CRISPi">
        <div class="crispi-timers-head">
          <h3>Temporizadores Crispi (1 toque)</h3>
          <span>Pulsa una fase para iniciar la cuenta atrás abajo</span>
        </div>
        <div class="timers-row">${timersHtml}</div>
      </section>

      <!-- Historia y mesa -->
      <section class="culture-card" aria-label="Historia y contexto">
        <p class="story-lead">${escapeHtml(r.story)}</p>
        <dl class="culture-dl">
          <dt>Cómo se come allí</dt>
          <dd>${escapeHtml(r.howEaten)}</dd>
          <dt>Para beber</dt>
          <dd>${escapeHtml(r.drink)}</dd>
          <dt>${escapeHtml(r.leftoversTitle)}</dt>
          <dd>${formatRecipeText(r.leftovers)}</dd>
        </dl>
        <div class="word-box">
          <span class="word-script">${escapeHtml(r.word.script)} · <span class="word-reading">${escapeHtml(r.word.reading)}</span></span>
          <p class="word-meaning">${escapeHtml(r.word.meaning)}</p>
          ${r.word.proverb ? `<p class="word-proverb">${escapeHtml(r.word.proverb)}</p>` : ""}
        </div>
      </section>

      <!-- Acordiones expandibles: Ingredientes y Pasos -->
      <div class="accordion-tools">
        <button type="button" class="btn-outline" data-accordion-toggle="expand">Expandir ingredientes y pasos</button>
      </div>

      <details class="rec-accordion" id="acc-ing">
        <summary>
          <span>Lo que necesitas <span class="summary-sub">(${totalIngredientsCount} líneas · toca cualquier [Nº] para ver el bote)</span></span>
        </summary>
        <div class="accordion-body">
          ${ingredientsHtml}
        </div>
      </details>

      <details class="rec-accordion" id="acc-steps">
        <summary>
          <span>Antes de empezar y paso a paso <span class="summary-sub">(${r.steps.length} pasos)</span></span>
        </summary>
        <div class="accordion-body">
          <div class="before-box">
            <h4>Antes de empezar</h4>
            <ul>${beforeHtml}</ul>
          </div>
          <ol class="steps-list">${stepsHtml}</ol>
          <div class="extras-split">
            ${tipsHtml}
            <p><strong>Emplatado:</strong> ${escapeHtml(r.plating)}</p>
          </div>
        </div>
      </details>

      <!-- Crédito receta original -->
      <div class="modal-credit">
        <span>Receta base: <strong>${escapeHtml(r.baseCredit)}</strong></span>
        <a href="${r.baseUrl}" target="_blank" rel="noopener noreferrer">Ver receta original ↗</a>
      </div>`;
  }

  // --------------------------------------------------------------------------
  // Jar Popover / Quick-View
  // --------------------------------------------------------------------------

  function openJarModal(jarId) {
    const jar = getJar(jarId);
    if (!jar) return;
    state.activeJarId = jar.id;

    const recipeChips = jar.recipes
      .map((rid) => {
        const r = getRecipe(rid);
        if (!r) return "";
        return `<button type="button" class="mini-recipe-btn" data-jump-recipe="${r.id}">${r.id} · ${escapeHtml(r.shortTitle)}</button>`;
      })
      .join("");

    const body = document.getElementById("jar-modal-body");
    body.innerHTML = `
      <div class="jar-dialog-head">
        <img class="jar-dialog-img" src="${jar.img}" alt="${escapeHtml(jar.name)}">
        <div>
          <span class="jar-dialog-seal">Bote Nº${jar.id} · ${escapeHtml(jar.storageLabel)}</span>
          <h3 id="jar-modal-title" style="font-size:25px">${escapeHtml(jar.name)}</h3>
          <div class="jar-brand">${escapeHtml(jar.brand)}</div>
        </div>
      </div>
      <p class="jar-desc" style="margin-bottom:12px">${escapeHtml(jar.description)}</p>
      <div class="jar-recipes">
        <span class="jar-recipes-label">Se usa en:</span>
        ${recipeChips}
      </div>
      <div class="jar-dialog-actions">
        <a class="btn-shu" href="${jar.url}" target="_blank" rel="noopener noreferrer">Reponer en Oriental Market ↗</a>
        <button type="button" class="btn-outline" data-goto-pantry="${jar.id}">Ver en La despensa</button>
      </div>`;

    const backdrop = document.getElementById("jar-modal");
    backdrop.hidden = false;
    document.body.classList.add("modal-open");
    backdrop.querySelector(".jar-dialog")?.focus();
  }

  function closeJarModal() {
    const backdrop = document.getElementById("jar-modal");
    if (!backdrop || backdrop.hidden) return;
    backdrop.hidden = true;
    state.activeJarId = null;

    if (document.getElementById("recipe-modal")?.hidden) {
      document.body.classList.remove("modal-open");
    }
  }

  // --------------------------------------------------------------------------
  // Live Crispi Timer Bar
  // --------------------------------------------------------------------------

  function startStageTimer(recipeId, stageIndex, passNumber = 1) {
    const r = getRecipe(recipeId);
    if (!r) return;
    const stage = r.timers[stageIndex];
    if (!stage) return;

    unlockAudio();
    clearInterval(state.timer.intervalId);

    const totalSec = stage.minutes * 60;
    state.timer = {
      recipeId: r.id,
      stageIndex,
      pass: passNumber,
      repeatTotal: stage.repeatTotal || 1,
      mode: stage.mode,
      dishTitle: r.shortTitle,
      stageLabel: stage.label,
      totalSec,
      remainingSec: totalSec,
      endAt: Date.now() + totalSec * 1000,
      status: "running",
      intervalId: null
    };

    state.timer.intervalId = setInterval(tickTimer, 250);
    renderTimerBar();
    refreshActiveRecipeTimerButtons();
  }

  function tickTimer() {
    const t = state.timer;
    if (t.status !== "running" || !t.endAt) return;

    const rem = Math.max(0, Math.ceil((t.endAt - Date.now()) / 1000));
    t.remainingSec = rem;

    if (rem <= 0) {
      clearInterval(t.intervalId);
      t.intervalId = null;
      t.status = "done";
      t.endAt = null;
      renderTimerBar();
      refreshActiveRecipeTimerButtons();
      playGentleChime();
      if (navigator.vibrate) {
        try {
          navigator.vibrate([220, 100, 220, 100, 260]);
        } catch (_) {}
      }
      document.title = `⏰ ¡Listo! ${t.dishTitle} · Diez sellos`;
    } else {
      updateTimerClockDOM();
    }
  }

  function toggleTimerPlayPause() {
    const t = state.timer;
    unlockAudio();
    if (t.status === "running") {
      clearInterval(t.intervalId);
      t.intervalId = null;
      t.remainingSec = Math.max(0, Math.ceil((t.endAt - Date.now()) / 1000));
      t.endAt = null;
      t.status = "paused";
      renderTimerBar();
    } else if (t.status === "paused") {
      t.endAt = Date.now() + t.remainingSec * 1000;
      t.status = "running";
      t.intervalId = setInterval(tickTimer, 250);
      renderTimerBar();
    } else if (t.status === "done") {
      resetTimer();
    }
    refreshActiveRecipeTimerButtons();
  }

  function resetTimer() {
    const t = state.timer;
    if (!t.recipeId) return;
    clearInterval(t.intervalId);
    t.intervalId = null;
    t.remainingSec = t.totalSec;
    t.endAt = null;
    t.status = "paused";
    document.title = "Diez sellos — Recetario Crispi para Sara";
    renderTimerBar();
    refreshActiveRecipeTimerButtons();
  }

  function nudgeTimer(deltaSec) {
    const t = state.timer;
    if (t.status === "idle") return;
    if (t.status === "done") {
      t.status = "paused";
      t.remainingSec = Math.max(30, deltaSec);
      t.totalSec = Math.max(t.totalSec, t.remainingSec);
      document.title = "Diez sellos — Recetario Crispi para Sara";
      renderTimerBar();
      return;
    }

    const nextRem = Math.max(10, t.remainingSec + deltaSec);
    t.remainingSec = nextRem;
    if (nextRem > t.totalSec) t.totalSec = nextRem;
    if (t.status === "running") {
      t.endAt = Date.now() + nextRem * 1000;
    }
    renderTimerBar();
  }

  function dismissTimer() {
    clearInterval(state.timer.intervalId);
    state.timer.intervalId = null;
    state.timer.status = "idle";
    state.timer.recipeId = null;
    document.title = "Diez sellos — Recetario Crispi para Sara";
    renderTimerBar();
    refreshActiveRecipeTimerButtons();
  }

  function triggerNextTimerAction() {
    const t = state.timer;
    const r = getRecipe(t.recipeId);
    if (!r) return;

    if (t.pass < t.repeatTotal) {
      startStageTimer(r.id, t.stageIndex, t.pass + 1);
      return;
    }
    const nextIdx = t.stageIndex + 1;
    if (nextIdx < r.timers.length) {
      startStageTimer(r.id, nextIdx, 1);
    }
  }

  function updateTimerClockDOM() {
    const t = state.timer;
    const clock = document.getElementById("timer-clock");
    const fill = document.getElementById("timer-progress-fill");
    if (clock) clock.textContent = formatMMSS(t.remainingSec);
    if (fill && t.totalSec > 0) {
      const donePct = Math.min(100, Math.max(0, ((t.totalSec - t.remainingSec) / t.totalSec) * 100));
      fill.style.width = `${donePct}%`;
    }
  }

  function renderTimerBar() {
    const bar = document.getElementById("timer-bar");
    if (!bar) return;
    const t = state.timer;

    if (t.status === "idle") {
      bar.hidden = true;
      bar.classList.remove("is-done");
      document.body.classList.remove("has-timer");
      return;
    }

    bar.hidden = false;
    document.body.classList.add("has-timer");
    bar.classList.toggle("is-done", t.status === "done");

    document.getElementById("timer-mode").textContent = t.mode;
    document.getElementById("timer-dish").textContent = t.dishTitle;
    document.getElementById("timer-stage").textContent =
      t.status === "done" ? `¡Listo! · ${t.stageLabel}` : t.stageLabel;

    const passEl = document.getElementById("timer-pass");
    if (t.repeatTotal > 1) {
      passEl.hidden = false;
      passEl.textContent = `Pasada ${t.pass}/${t.repeatTotal}`;
    } else {
      passEl.hidden = true;
    }

    const toggleBtn = document.getElementById("timer-toggle");
    if (t.status === "running") toggleBtn.textContent = "Pausar";
    else if (t.status === "paused") toggleBtn.textContent = "Reanudar";
    else toggleBtn.textContent = "Repetir";

    const soundBtn = document.getElementById("timer-sound");
    soundBtn.textContent = state.soundEnabled ? "🔔" : "🔕";
    soundBtn.title = state.soundEnabled ? "Aviso sonoro activado" : "Aviso silenciado";

    const nextBtn = document.getElementById("timer-next-stage");
    const r = getRecipe(t.recipeId);
    if (t.status === "done" && r) {
      if (t.pass < t.repeatTotal) {
        nextBtn.hidden = false;
        nextBtn.textContent = `Pasada ${t.pass + 1}/${t.repeatTotal} ▶`;
      } else if (t.stageIndex + 1 < r.timers.length) {
        const nextStage = r.timers[t.stageIndex + 1];
        nextBtn.hidden = false;
        nextBtn.textContent = `Siguiente: ${nextStage.minutes}m ${nextStage.mode}`;
      } else {
        nextBtn.hidden = true;
      }
    } else {
      nextBtn.hidden = true;
    }

    updateTimerClockDOM();
  }

  function refreshActiveRecipeTimerButtons() {
    if (!state.activeRecipeId) return;
    const buttons = document.querySelectorAll("[data-start-timer]");
    buttons.forEach((btn) => {
      const [rid, idx] = btn.getAttribute("data-start-timer").split(":").map(Number);
      const isCurrent =
        state.timer.recipeId === rid &&
        state.timer.stageIndex === idx &&
        (state.timer.status === "running" || state.timer.status === "paused");
      btn.classList.toggle("is-running", isCurrent);
    });
  }

  // --------------------------------------------------------------------------
  // Events & Navigation
  // --------------------------------------------------------------------------

  function bindEvents() {
    // Global click delegation
    document.addEventListener("click", (ev) => {
      const target = ev.target;

      // Open recipe modal
      const recipeBtn = target.closest("[data-open-recipe]");
      if (recipeBtn) {
        openRecipeModal(recipeBtn.getAttribute("data-open-recipe"));
        return;
      }

      // Jump from jar modal directly to another recipe
      const jumpBtn = target.closest("[data-jump-recipe]");
      if (jumpBtn) {
        closeJarModal();
        openRecipeModal(jumpBtn.getAttribute("data-jump-recipe"));
        return;
      }

      // Open jar quick-view popover
      const jarRefBtn = target.closest("[data-jar-id]");
      if (jarRefBtn) {
        openJarModal(jarRefBtn.getAttribute("data-jar-id"));
        return;
      }

      // Jump from jar modal to pantry grid
      const gotoPantry = target.closest("[data-goto-pantry]");
      if (gotoPantry) {
        const jid = Number(gotoPantry.getAttribute("data-goto-pantry"));
        closeJarModal();
        closeRecipeModal();
        state.pantryFilter = "all";
        state.pantryQuery = "";
        const searchInput = document.getElementById("pantry-search");
        if (searchInput) searchInput.value = "";
        document.querySelectorAll("[data-pantry-filter]").forEach((p) => {
          p.classList.toggle("is-active", p.getAttribute("data-pantry-filter") === "all");
        });
        renderPantry();
        const card = document.getElementById(`jar-card-${jid}`);
        if (card) {
          card.scrollIntoView({ behavior: "smooth", block: "center" });
          card.classList.add("is-highlighted");
          setTimeout(() => card.classList.remove("is-highlighted"), 2400);
        }
        return;
      }

      // Dish filter pills
      const dishFilterBtn = target.closest("[data-dish-filter]");
      if (dishFilterBtn) {
        state.dishFilter = dishFilterBtn.getAttribute("data-dish-filter");
        document.querySelectorAll("[data-dish-filter]").forEach((p) => {
          p.classList.toggle("is-active", p === dishFilterBtn);
        });
        renderDishGallery();
        return;
      }

      // Menu tabs
      const menuTabBtn = target.closest("[data-menu-tab]");
      if (menuTabBtn) {
        state.activeMenuId = menuTabBtn.getAttribute("data-menu-tab");
        renderMenuTabs();
        renderMenuPanel();
        return;
      }

      // Copy / Reset shopping list
      if (target.closest("#copy-shopping-btn")) {
        copyActiveShoppingList();
        return;
      }

      if (target.closest("#reset-shopping-btn")) {
        const menu = DATA.menus.find((m) => m.id === state.activeMenuId);
        if (menu) {
          menu.shoppingList.flatMap((g) => g.items).forEach((it) => {
            delete state.shoppingChecked[it.id];
          });
          saveJSON(STORAGE_SHOPPING, state.shoppingChecked);
          renderMenuPanel();
          showToast("Lista desmarcada");
        }
        return;
      }

      // Pantry filter pills
      const pantryFilterBtn = target.closest("[data-pantry-filter]");
      if (pantryFilterBtn) {
        state.pantryFilter = pantryFilterBtn.getAttribute("data-pantry-filter");
        document.querySelectorAll("[data-pantry-filter]").forEach((p) => {
          p.classList.toggle("is-active", p === pantryFilterBtn);
        });
        renderPantry();
        return;
      }

      // Start Crispi timer stage
      const timerBtn = target.closest("[data-start-timer]");
      if (timerBtn) {
        const [rid, idx] = timerBtn.getAttribute("data-start-timer").split(":").map(Number);
        startStageTimer(rid, idx, 1);
        return;
      }

      // Expand / collapse both accordions in recipe modal
      const accToggle = target.closest("[data-accordion-toggle]");
      if (accToggle) {
        const ing = document.getElementById("acc-ing");
        const steps = document.getElementById("acc-steps");
        const bothOpen = ing?.open && steps?.open;
        if (ing) ing.open = !bothOpen;
        if (steps) steps.open = !bothOpen;
        accToggle.textContent = bothOpen
          ? "Expandir ingredientes y pasos"
          : "Contraer ingredientes y pasos";
        return;
      }

      // Click backdrop to close recipe modal or jar modal
      if (target.id === "recipe-modal") {
        closeRecipeModal();
        return;
      }
      if (target.id === "jar-modal") {
        closeJarModal();
        return;
      }
    });

    // Shopping checkboxes
    document.addEventListener("change", (ev) => {
      const cb = ev.target.closest("[data-shop-item]");
      if (!cb) return;
      const itemId = cb.getAttribute("data-shop-item");
      if (cb.checked) {
        state.shoppingChecked[itemId] = true;
      } else {
        delete state.shoppingChecked[itemId];
      }
      saveJSON(STORAGE_SHOPPING, state.shoppingChecked);
      renderMenuPanel();
    });

    // Pantry search
    const pantrySearch = document.getElementById("pantry-search");
    if (pantrySearch) {
      pantrySearch.addEventListener("input", (ev) => {
        state.pantryQuery = ev.target.value;
        renderPantry();
      });
    }

    // Modal controls
    document.getElementById("modal-close")?.addEventListener("click", () => closeRecipeModal());
    document.getElementById("jar-close")?.addEventListener("click", () => closeJarModal());

    document.getElementById("modal-prev")?.addEventListener("click", () => {
      if (!state.activeRecipeId) return;
      const prev = state.activeRecipeId === 1 ? DATA.recipes.length : state.activeRecipeId - 1;
      openRecipeModal(prev);
    });

    document.getElementById("modal-next")?.addEventListener("click", () => {
      if (!state.activeRecipeId) return;
      const next = state.activeRecipeId === DATA.recipes.length ? 1 : state.activeRecipeId + 1;
      openRecipeModal(next);
    });

    // Keyboard Escape
    document.addEventListener("keydown", (ev) => {
      if (ev.key === "Escape") {
        if (!document.getElementById("jar-modal").hidden) {
          closeJarModal();
        } else if (!document.getElementById("recipe-modal").hidden) {
          closeRecipeModal();
        }
      }
    });

    // Timer bar controls
    document.getElementById("timer-toggle")?.addEventListener("click", toggleTimerPlayPause);
    document.getElementById("timer-reset")?.addEventListener("click", resetTimer);
    document.getElementById("timer-minus")?.addEventListener("click", () => nudgeTimer(-60));
    document.getElementById("timer-plus")?.addEventListener("click", () => nudgeTimer(60));
    document.getElementById("timer-dismiss")?.addEventListener("click", dismissTimer);
    document.getElementById("timer-next-stage")?.addEventListener("click", triggerNextTimerAction);
    document.getElementById("timer-sound")?.addEventListener("click", () => {
      unlockAudio();
      state.soundEnabled = !state.soundEnabled;
      saveJSON(STORAGE_SOUND, state.soundEnabled);
      renderTimerBar();
      showToast(state.soundEnabled ? "Aviso sonoro activado" : "Aviso silenciado");
    });

    // Active nav section tracking via IntersectionObserver
    if ("IntersectionObserver" in window) {
      const navLinks = Array.from(document.querySelectorAll("[data-nav]"));
      const sections = navLinks
        .map((a) => document.getElementById(a.getAttribute("data-nav")))
        .filter(Boolean);

      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const id = entry.target.id;
              navLinks.forEach((a) => {
                a.classList.toggle("is-current", a.getAttribute("data-nav") === id);
              });
            }
          });
        },
        { rootMargin: "-30% 0px -60% 0px", threshold: 0 }
      );
      sections.forEach((s) => obs.observe(s));
    }

    // Hash deep link (#plato-X)
    window.addEventListener("hashchange", handleHashRoute);
  }

  function handleHashRoute() {
    const m = location.hash.match(/^#plato-(\d+)$/);
    if (m) {
      const rid = Number(m[1]);
      if (getRecipe(rid)) {
        openRecipeModal(rid, false);
      }
    }
  }

  // --------------------------------------------------------------------------
  // Init
  // --------------------------------------------------------------------------

  function init() {
    renderHeroStrip();
    renderDishGallery();
    renderMenuTabs();
    renderMenuPanel();
    renderPantry();
    renderCrispiGuide();
    bindEvents();
    handleHashRoute();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
