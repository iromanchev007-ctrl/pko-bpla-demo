"use strict";

const icons = {
  cube: '<path d="m12 2 9 5v10l-9 5-9-5V7l9-5Z"/><path d="m3 7 9 5 9-5m-9 5v10"/>',
  terrain: '<path d="m2 20 7-10 4 5 4-9 5 14H2Z"/>',
  radio: '<circle cx="12" cy="10" r="2"/><path d="m7 22 5-10 5 10m-7-5h4M7.8 6.1a5.4 5.4 0 0 0 0 7.8m8.4-7.8a5.4 5.4 0 0 1 0 7.8M5 3a9.7 9.7 0 0 0 0 14m14-14a9.7 9.7 0 0 1 0 14"/>',
  network: '<circle cx="12" cy="4.5" r="2.7"/><circle cx="4.5" cy="18.5" r="2.7"/><circle cx="19.5" cy="18.5" r="2.7"/><path d="m10.7 7-5 9m7.6-9 5 9M7.3 18.5h9.4"/>',
  layers: '<path d="m12 3 10 5.5L12 14 2 8.5 12 3Zm-10 9.5L12 18l10-5.5M2 16.5 12 22l10-5.5"/>',
  settings: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1a2 2 0 0 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.6v.2a2 2 0 0 1-4 0V21a1.7 1.7 0 0 0-1-1.6 1.7 1.7 0 0 0-1.9.3l-.1.1a2 2 0 0 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.9A1.7 1.7 0 0 0 3 14h-.2a2 2 0 0 1 0-4H3a1.7 1.7 0 0 0 1.6-1 1.7 1.7 0 0 0-.3-1.9l-.1-.1A2 2 0 0 1 7 4.2l.1.1a1.7 1.7 0 0 0 1.9.3A1.7 1.7 0 0 0 10 3v-.2a2 2 0 0 1 4 0V3a1.7 1.7 0 0 0 1 1.6 1.7 1.7 0 0 0 1.9-.3l.1-.1A2 2 0 0 1 19.8 7l-.1.1a1.7 1.7 0 0 0-.3 1.9 1.7 1.7 0 0 0 1.6 1h.2a2 2 0 0 1 0 4H21a1.7 1.7 0 0 0-1.6 1Z"/>',
  clipboard: '<rect x="4" y="4" width="16" height="18" rx="2"/><path d="M9 4V2h6v2M8 9h8m-8 4h8m-8 4h5"/>',
  file: '<path d="M6 2h8l5 5v15H5V3a1 1 0 0 1 1-1Zm8 0v6h5M8 12h8m-8 4h5"/>',
  bell: '<path d="M18 8a6 6 0 0 0-12 0c0 7-2.5 8-2.5 9.5h17C20.5 16 18 15 18 8Zm-8.2 12a2.5 2.5 0 0 0 4.4 0"/>',
  help: '<circle cx="12" cy="12" r="9.5"/><path d="M9.2 9a2.9 2.9 0 0 1 5.6 1c0 2-2.8 2.4-2.8 4m0 3h.01"/>',
  user: '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="9" r="3"/><path d="M5.8 19a6.4 6.4 0 0 1 12.4 0"/>',
  chevron: '<path d="m6 9 6 6 6-6"/>',
  upload: '<path d="M12 16V3m-5.5 5.5L12 3l5.5 5.5M3 14v6a1 1 0 0 0 1 1h16a1 1 0 0 0 1-1v-6"/>',
  download: '<path d="M12 3v13m-5.5-5.5L12 16l5.5-5.5M3 15v5a1 1 0 0 0 1 1h16a1 1 0 0 0 1-1v-5"/>',
  play: '<path d="M7 4.5 20 12 7 19.5v-15Z"/>',
  check: '<path d="m5 12 4.5 4.5L19 7"/>',
  checkCircle: '<circle cx="12" cy="12" r="10"/><path d="m7.5 12.2 3 3 6-6.4"/>',
  cursor: '<path d="m5 3 15 11-7 1-3.5 5L5 3Zm8 12 3 5"/>',
  hand: '<path d="M7.5 12V6.5a1.5 1.5 0 0 1 3 0V11m0-2V4.5a1.5 1.5 0 0 1 3 0V11m0-4.5a1.5 1.5 0 0 1 3 0V12m0-3.5a1.5 1.5 0 0 1 3 0V15a6 6 0 0 1-6 6h-1c-2.2 0-3.9-1.4-5.1-3L4 13.7a1.5 1.5 0 0 1 2.3-1.9L8 14"/>',
  expand: '<path d="M8 3H5a2 2 0 0 0-2 2v3m13-5h3a2 2 0 0 1 2 2v3m0 8v3a2 2 0 0 1-2 2h-3m-8 0H5a2 2 0 0 1-2-2v-3"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  minus: '<path d="M5 12h14"/>',
  center: '<circle cx="12" cy="12" r="7"/><circle cx="12" cy="12" r="2"/><path d="M12 2v3m0 14v3M2 12h3m14 0h3"/>',
  target: '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',
  compare: '<path d="M3 7h16m-4-4 4 4-4 4M21 17H5m4-4-4 4 4 4"/>',
  shield: '<path d="M12 22c5-2.6 8-6 8-10V5a14 14 0 0 1-8-3 14 14 0 0 1-8 3v7c0 4 3 7.4 8 10Z"/>',
  calculator: '<rect x="4" y="2" width="16" height="20" rx="2"/><path d="M8 7h8m-8 5h1m3 0h1m3 0h.1M8 16h1m3 0h1m3 0h.1"/>',
  warning: '<path d="M11 3 2 19a1 1 0 0 0 1 1.5h18a1 1 0 0 0 1-1.5L13 3a1.2 1.2 0 0 0-2 0Zm1 6v4m0 4h.01"/>',
  close: '<path d="m6 6 12 12M18 6 6 18"/>',
  menu: '<path d="M4 6h16M4 12h16M4 18h16"/>'
};

function icon(name) {
  return `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[name]}</svg>`;
}

const pages = {
  inputs: { label: "Входные данные", title: "Входные данные", icon: "cube", render: renderInputs },
  scene: { label: "Анализ сцены", title: "Анализ сцены", icon: "network", render: renderScene },
  coverage: { label: "Оценка покрытия", title: "Оценка покрытия", icon: "layers", render: renderCoverage },
  configuration: { label: "Конфигурация", title: "Проверка конфигурации", icon: "settings", render: renderConfiguration },
  results: { label: "Результаты", title: "Результаты и журнал", icon: "clipboard", render: renderResults }
};

const projects = {
  north: {
    name: "Промышленный комплекс «Северный»",
    files: ["complex_v3.gltf", "relief_site.tif", "sensors_config.xlsx"],
    current: [62, 25, 13], proposed: [81, 15, 4], variant: 0
  },
  east: {
    name: "Промышленный парк «Восточный»",
    files: ["east_demo.glb", "east_relief.tif", "east_sensors.xlsx"],
    current: [58, 29, 13], proposed: [77, 18, 5], variant: 1
  },
  forest: {
    name: "Производственная площадка «Лесная»",
    files: ["forest_demo.gltf", "forest_relief.tif", "forest_sensors.xlsx"],
    current: [66, 23, 11], proposed: [86, 11, 3], variant: 2
  }
};

const fileTypes = [
  { id: "model", title: "Цифровая модель предприятия", icon: "cube", formats: [".gltf", ".glb", ".obj"], demoSize: 1847000 },
  { id: "terrain", title: "Рельеф местности", icon: "terrain", formats: [".tif", ".tiff", ".png", ".jpg", ".jpeg"], demoSize: 4280000 },
  { id: "sensors", title: "Параметры датчиков", icon: "radio", fileIcon: "file", formats: [".xlsx", ".xls", ".csv", ".json"], demoSize: 28600 }
];
const sceneLayers = [
  { id: "buildings", title: "Здания", icon: "cube" },
  { id: "terrain", title: "Рельеф", icon: "terrain" },
  { id: "sensors", title: "Датчики", icon: "radio" },
  { id: "bounds", title: "Границы", icon: "expand" }
];
const coverageLayers = [
  { id: "base", title: "Подложка", icon: "terrain" },
  { id: "heat", title: "Покрытие", icon: "layers" },
  { id: "bounds", title: "Границы", icon: "expand" }
];
const legend = [
  { id: "good", title: "Хорошее", color: "#207ef3" },
  { id: "fair", title: "Среднее", color: "#58ed3a" },
  { id: "low", title: "Недостаточное", color: "#c1def8" }
];
const recommendations = [
  { icon: "shield", label: "Утвердить конфигурацию покрытия." },
  { icon: "settings", label: "Расширить зоны наблюдения." },
  { icon: "layers", label: "Добавить резервные датчики." }
];
const journal = [
  { time: "14:32", label: "Неполные параметры датчика", status: "Предупреждение", warning: true },
  { time: "14:33", label: "Отсутствует слой рельефа", status: "Исправлено" },
  { time: "14:35", label: "Проверка завершена", status: "Успешно" }
];
const views = { iso: "Изометрический вид", top: "Вид сверху", diagram: "Схематический вид" };
const keys = { project: "pko-project", files: "pko-files", notices: "pko-notices" };
const imagePaths = {
  site: "./assets/site-map.webp",
  scene: "./assets/site-scene.webp",
  terrain: "./assets/scene-terrain.webp",
  terrainTop: "./assets/map-terrain.webp"
};

const screen = document.querySelector("#screen");
const dialog = document.querySelector("#detail-dialog");
const headerPopover = document.querySelector("#header-popover");
const nav = document.querySelector("#navigation");
const selectProject = document.querySelector("#project-select");
const toast = document.querySelector("#message");
const images = {};
const pendingFiles = new Set();
let fileDatabase;
let route;
let map;
let headerPanel;
let toastTimer;

function readStore(key, fallback) {
  try { return JSON.parse(localStorage.getItem(key)) ?? fallback; }
  catch { return fallback; }
}

function writeStore(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)); }
  catch { /* Browser storage can be disabled. The active session remains usable. */ }
}

const savedProject = readStore(keys.project, "north");
const state = {
  project: Object.hasOwn(projects, savedProject) ? savedProject : "north",
  files: readStore(keys.files, {}),
  readNotices: readStore(keys.notices, false),
  sceneLayers: { buildings: true, terrain: true, sensors: false, bounds: false },
  coverageLayers: { base: true, heat: true, bounds: true },
  legend: { good: true, fair: true, low: true },
  sceneView: "iso"
};

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);
}

function project() { return projects[state.project]; }

function demoFile(type) {
  return { name: project().files[fileTypes.indexOf(type)], size: type.demoSize, demo: true };
}

function fileFor(type) {
  const overrides = state.files[state.project] ?? {};
  return Object.hasOwn(overrides, type.id) ? overrides[type.id] : demoFile(type);
}

function updateFile(type, file, key = state.project) {
  state.files[key] ??= {};
  if (file?.demo) delete state.files[key][type.id];
  else state.files[key][type.id] = file;
  writeStore(keys.files, state.files);
}

function getFileDatabase() {
  fileDatabase ??= new Promise((resolve, reject) => {
    const request = indexedDB.open("pko-demo-files", 1);
    request.onupgradeneeded = () => request.result.createObjectStore("files");
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
  return fileDatabase;
}

async function localFile(operation, key, value) {
  const database = await getFileDatabase();
  return new Promise((resolve, reject) => {
    const transaction = database.transaction("files", operation === "get" ? "readonly" : "readwrite");
    const store = transaction.objectStore("files");
    const request = operation === "put" ? store.put(value, key) : store[operation](key);
    transaction.oncomplete = () => resolve(request.result);
    transaction.onabort = () => reject(transaction.error);
  });
}

function tile(name, size = "small") {
  return `<span class="tile-icon ${size}">${icon(name)}</span>`;
}

function button(label, action, name, className = "primary-button", extra = "") {
  return `<button type="button" class="${className}" data-action="${action}" ${extra}>${name ? icon(name) : ""}<span>${label}</span></button>`;
}

function smallIconButton(label, action, name, className = "icon-button", extra = "") {
  return `<button type="button" class="${className}" data-action="${action}" aria-label="${label}" title="${label}" ${extra}>${icon(name)}</button>`;
}

function heading(title, extra = "", className = "") {
  return `<div class="page-heading ${className}"><h1>${title}</h1>${extra}</div>`;
}

function renderInputs() {
  const ready = fileTypes.every(type => fileFor(type));
  const files = fileTypes.map(type => {
    const file = fileFor(type);
    return file ? `<li><button type="button" class="file-row" data-action="file-detail" data-file-type="${type.id}">${tile(type.fileIcon ?? type.icon)}<span class="filename">${escapeHtml(file.name)}</span></button></li>` : "";
  }).join("");

  return `${heading(pages.inputs.title)}
    <div class="upload-grid">
      ${fileTypes.map(type => `<section class="panel upload-card">
        <div class="upload-heading">${tile(type.icon, "large")}<h2>${type.title}</h2></div>
        <button class="drop-zone" type="button" data-action="upload" data-file-type="${type.id}" aria-label="Загрузить файл — ${type.title}" title="Форматы ${type.formats.join(", ")}. Можно перетащить файл.">
          ${icon("upload")}<span>Загрузить файл</span>
        </button>
        <input type="file" data-file-type="${type.id}" accept="${type.formats.join(",")}" hidden>
      </section>`).join("")}
    </div>
    <div class="input-summary">
      <section class="panel files-panel"><h2>Загруженные файлы</h2>
        <ul class="files-list">${files || '<li class="empty-files">Добавьте файлы или восстановите демонстрационный набор.</li>'}</ul>
        ${ready ? "" : button("Восстановить демоданные", "restore-files", "", "secondary-button compact-button rest-button")}
      </section>
      <section class="panel ready-panel" aria-label="Готовность данных">
        <div class="status-banner ${ready ? "" : "incomplete"}" role="status">
          ${icon(ready ? "check" : "warning")}<span>${ready ? "Данные готовы" : "Нужны входные данные"}</span>
        </div>
        ${button("Перейти к анализу сцены", "go-scene", "play", "primary-button", ready ? "" : "disabled")}
      </section>
    </div>`;
}

function layerList(kind) {
  const layers = kind === "scene" ? sceneLayers : coverageLayers;
  const active = kind === "scene" ? state.sceneLayers : state.coverageLayers;
  return `<ul class="layer-list">${layers.map(layer => `<li><button class="layer-switch" type="button" role="switch" aria-checked="${active[layer.id]}" data-action="layer" data-layer-kind="${kind}" data-layer-id="${layer.id}">${icon(layer.icon)}<span>${layer.title}</span><span class="switch-ui" aria-hidden="true"></span></button></li>`).join("")}</ul>`;
}

function interactiveMap(kind) {
  const isScene = kind === "scene";
  return `<div class="panel map-panel">
    <div class="map-stage select" data-map="${kind}" role="region" aria-label="${isScene ? "Интерактивная сцена демонстрационного объекта" : "Интерактивная карта демонстрационного покрытия"}" tabindex="0">
      <div class="map-world">
        <canvas class="map-terrain" width="1100" height="700" aria-hidden="true"></canvas>
        <img class="map-raster" src="${isScene ? imagePaths.scene : imagePaths.site}" alt="" draggable="false">
        <canvas class="map-overlay" width="1100" height="700" aria-hidden="true"></canvas>
        <div class="map-markers" aria-hidden="true"></div>
      </div>
      <div class="map-toolbar" aria-label="Инструменты карты">
        ${smallIconButton("Выбор точки", "map-select", "cursor", "map-button", 'aria-pressed="true"')}
        ${smallIconButton("Перемещение карты", "map-pan", "hand", "map-button", 'aria-pressed="false"')}
        ${smallIconButton("Полноэкранный режим", "map-expand", "expand", "map-button", 'aria-pressed="false"')}
        ${smallIconButton("Слои карты", "map-layers", "layers", "map-button", 'aria-expanded="false" aria-controls="map-layer-menu"')}
        ${isScene ? smallIconButton("Схематический вид", "map-diagram", "cube", "map-button", `aria-pressed="${state.sceneView === "diagram"}"`) : ""}
      </div>
      ${isScene ? `<div class="map-view-control select-shell"><select aria-label="Вид сцены" id="scene-view">${Object.entries(views).map(([id, title]) => `<option value="${id}" ${state.sceneView === id ? "selected" : ""}>${title}</option>`).join("")}</select><span class="select-icon">${icon("chevron")}</span></div>` : ""}
      <div id="map-layer-menu" class="map-layers-popover" hidden>${layerList(kind)}</div>
      <div class="map-zoom" aria-label="Масштабирование">
        <div class="zoom-pair">
          ${smallIconButton("Приблизить", "map-plus", "plus", "map-button")}
          ${smallIconButton("Отдалить", "map-minus", "minus", "map-button", "disabled")}
        </div>
        ${smallIconButton("Восстановить исходный вид", "map-reset", "center", "map-button")}
      </div>
      <div class="map-scale" hidden>100%</div>
      <div class="map-inspector" hidden>
        ${smallIconButton("Закрыть сведения о точке", "map-close-info", "close", "icon-button close-mini")}
        <strong></strong><span></span>
      </div>
    </div>
  </div>`;
}

function renderScene() {
  return `${heading(pages.scene.title)}
    <div class="map-layout">${interactiveMap("scene")}
      <section class="panel map-side">
        <h2>Слои</h2>${layerList("scene")}
      </section>
    </div>`;
}

function renderCoverage() {
  return `${heading(pages.coverage.title)}
    <div class="map-layout">${interactiveMap("coverage")}
      <section class="panel map-side legend-panel">
        <h2>Легенда</h2>
        <ul class="legend-list">${legend.map(item => `<li><button class="legend-item" type="button" aria-pressed="${state.legend[item.id]}" data-action="legend" data-legend-id="${item.id}">
          <span class="legend-swatch" style="--swatch:${item.color}" aria-hidden="true"></span><span>${item.title}</span>
        </button></li>`).join("")}</ul>
        ${button("Сохранить карту", "save-map", "download", "primary-button save-map")}
      </section>
    </div>`;
}

function miniMap(configuration, label) {
  return `<div class="mini-map" role="img" aria-label="${label}">
    <img class="map-raster" src="${imagePaths.site}" alt="" draggable="false">
    <canvas class="map-overlay" width="1100" height="700" data-configuration="${configuration}" aria-hidden="true"></canvas>
  </div>`;
}

function renderConfiguration() {
  return `${heading(pages.configuration.title)}
    <div class="comparison-grid">
      <section class="panel comparison-card"><h2>Текущая</h2>${miniMap("current", "Карта покрытия текущей конфигурации")}</section>
      <section class="panel comparison-card proposed"><h2>Предлагаемая</h2>${miniMap("proposed", "Карта покрытия предлагаемой конфигурации")}</section>
    </div>
    <div class="comparison-summary">
      <div class="panel comparison-note">${icon("target")}<h3>Покрытие можно улучшить</h3></div>
      <div class="panel comparison-note">${icon("checkCircle")}<h3>Предлагаемая конфигурация эффективнее</h3></div>
      ${button("Сравнить", "compare", "compare")}
    </div>`;
}

function renderResults() {
  const steps = [
    { icon: "download", label: "Импорт входных данных" },
    { icon: "calculator", label: "Расчёт зон покрытия" },
    { icon: "layers", label: "Формирование результатов" }
  ];
  return `${heading(pages.results.title, button("Экспорт отчёта (PDF)", "save-report", "download"), "results-heading")}
    <div class="results-grid">
      <section class="panel results-card"><h2>Итоговая карта покрытия</h2>${miniMap("proposed", "Итоговая карта демонстрационного покрытия")}</section>
      <section class="panel results-card">
        <h2>Рекомендации</h2>
        <ul class="recommend-list">${recommendations.map(item => `<li>${tile(item.icon)}<span>${item.label}</span></li>`).join("")}</ul>
      </section>
    </div>
    <div class="results-bottom">
      <section class="panel results-card">
        <h2>Журнал расчётов</h2>
        <ul class="journal-steps">${steps.map(step => `<li class="journal-step">${tile(step.icon)}<span>${step.label}</span><span class="step-check" role="img" aria-label="Завершено">${icon("checkCircle")}</span></li>`).join("")}</ul>
      </section>
      <section class="panel results-card error-card">
        <div class="error-heading"><h2>Отчёт об ошибках</h2><span class="demo-label">Демонстрационные события</span>
          ${button("Скачать журнал", "save-journal", "download", "primary-button compact-button")}
        </div>
        <ul class="error-list">${journal.map(event => `<li class="error-row ${event.warning ? "warning" : ""}">
          ${icon(event.warning ? "warning" : "checkCircle")}<time datetime="${event.time}">${event.time}</time><span>${event.label}</span><span class="error-pill">${event.status}</span>
        </li>`).join("")}</ul>
      </section>
    </div>`;
}

function renderPage() {
  map = null;
  screen.innerHTML = pages[route].render();
  for (const canvas of screen.querySelectorAll("[data-configuration]")) {
    drawCoverage(canvas, canvas.dataset.configuration);
  }
  const stage = screen.querySelector("[data-map]");
  if (stage) initMap(stage);
}

function showRoute(focus = false) {
  const requested = location.hash.slice(1);
  route = Object.hasOwn(pages, requested) ? requested : "inputs";
  document.title = `ПКО БПЛА — ${pages[route].title}`;
  for (const link of nav.querySelectorAll("a")) {
    if (link.hash === "#" + route) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  }
  if (dialog.open) dialog.close();
  closeHeader();
  closeMobileMenu();
  renderPage();
  if (focus) {
    window.scrollTo(0, 0);
    screen.focus({ preventScroll: true });
  }
}

function notify(message) {
  clearTimeout(toastTimer);
  toast.textContent = message;
  toast.classList.add("visible");
  toastTimer = setTimeout(() => toast.classList.remove("visible"), 2800);
}

function closeMobileMenu() {
  document.querySelector(".sidebar").classList.remove("open");
  document.querySelector(".mobile-menu").setAttribute("aria-expanded", "false");
}

function openDialog(title, content, actions = "") {
  dialog.innerHTML = `<div class="dialog-header"><h2 id="dialog-title">${title}</h2>${smallIconButton("Закрыть окно", "close-dialog", "close")}</div>
    ${content}${actions ? `<div class="dialog-actions">${actions}</div>` : ""}`;
  dialog.showModal();
}

function openFileDetail(type) {
  const file = fileFor(type);
  if (!file) return;
  const size = file.size >= 1e6 ? `${(file.size / 1e6).toLocaleString("ru-RU", { maximumFractionDigits: 2 })} МБ` : `${(file.size / 1e3).toLocaleString("ru-RU", { maximumFractionDigits: 1 })} КБ`;
  openDialog("Сведения о файле", `<dl class="details-list">
    <div><dt>Файл</dt><dd>${escapeHtml(file.name)}</dd></div>
    <div><dt>Назначение</dt><dd>${type.title}</dd></div>
    <div><dt>Размер</dt><dd>${size}</dd></div>
    <div><dt>Источник</dt><dd>${file.demo ? "Демонстрационный набор" : "Выбран в браузере"}</dd></div>
  </dl>`, (file.demo ? "" : button("Скачать файл", "download-file", "download", "secondary-button", `data-file-type="${type.id}"`)) +
    button("Убрать из списка", "remove-file", "", "secondary-button", `data-file-type="${type.id}"`) +
    button("Заменить файл", "replace-file", "upload", "primary-button", `data-file-type="${type.id}"`));
}

async function registerFile(type, file) {
  if (!type || !file) return;
  const name = file.name;
  const extension = "." + name.toLowerCase().split(".").pop();
  if (!name.includes(".") || !type.formats.includes(extension)) {
    notify(`Поддерживаемые форматы: ${type.formats.join(", ")}`);
    return;
  }
  if (file.size === 0) {
    notify("Файл пуст. Выберите другой файл.");
    return;
  }
  const projectKey = state.project;
  const storageKey = `${projectKey}/${type.id}`;
  if (pendingFiles.has(storageKey)) {
    notify("Хранилище занято этим файлом. Повторите загрузку через мгновение.");
    return;
  }
  pendingFiles.add(storageKey);
  try {
    await localFile("put", storageKey, file);
    updateFile(type, { name, size: file.size }, projectKey);
    if (route === "inputs" && state.project === projectKey) {
      renderPage();
      screen.querySelector(`button[data-action="upload"][data-file-type="${type.id}"]`)?.focus({ preventScroll: true });
    }
    notify(`Добавлен файл «${name}»`);
  } catch {
    notify("Не удалось сохранить файл в браузере.");
  } finally {
    pendingFiles.delete(storageKey);
  }
}

function openCompare() {
  const { current, proposed } = project();
  const gain = proposed[0] - current[0];
  openDialog("Сравнение конфигураций", `<p>В демонстрационном сценарии доля хорошего покрытия увеличивается на <strong>${gain} п. п.</strong></p>
    <table class="compare-table">
      <thead><tr><th scope="col">Покрытие</th><th scope="col">Текущая</th><th scope="col">Предлагаемая</th></tr></thead>
      <tbody>${legend.map((item, i) => `<tr><th scope="row">${item.title}</th><td>${current[i]}%</td><td>${proposed[i]}%</td></tr>`).join("")}</tbody>
    </table>`,
    button("Закрыть", "close-dialog", "", "secondary-button") + button("Открыть результаты", "go-results", "clipboard"));
}

function closeHeader() {
  headerPanel = null;
  headerPopover.hidden = true;
  for (const control of document.querySelectorAll(".header-actions [aria-expanded]")) control.setAttribute("aria-expanded", "false");
}

function toggleHeader(panel) {
  const open = headerPanel !== panel;
  closeHeader();
  if (!open) return;
  headerPanel = panel;
  document.querySelector(`[data-action="${panel}"]`).setAttribute("aria-expanded", "true");
  headerPopover.hidden = false;
  if (panel === "notices") {
    headerPopover.innerHTML = `<h2>Уведомления</h2><ul class="notice-list">
      <li class="${state.readNotices ? "is-read" : ""}">${icon("checkCircle")}<span>Демонстрационный набор данных готов.</span></li>
      <li class="${state.readNotices ? "is-read" : ""}">${icon("clipboard")}<span>Отчёт доступен в разделе «Результаты».</span></li></ul>
      ${state.readNotices ? "<p>Все уведомления прочитаны.</p>" : button("Отметить как прочитанные", "read-notices", "check", "secondary-button compact-button")}`;
  } else {
    headerPopover.innerHTML = `<div class="profile-title">${icon("user")}<div><h2>Демо-пользователь</h2><p>Наблюдатель</p></div></div><p>${escapeHtml(project().name)}</p>`;
  }
}

function openHelp() {
  closeHeader();
  openDialog("Помощь", `<p>Выберите демонстрационный проект и откройте любой из пяти разделов в меню. На карте можно менять вид, включать слои, приближать и перемещать изображение.</p>
    <p>На экране входных данных можно заменить файлы. Они сохраняются в этом браузере. Карты, проценты и журнал показывают заранее подготовленный сценарий.</p>
    <p>В разделе «Результаты» можно скачать PDF-отчёт и журнал в формате CSV.</p>`,
    button("Понятно", "close-dialog", "", "primary-button"));
}

const siteBoundary = [[.17,.11],[.235,.075],[.79,.155],[.886,.304],[.87,.62],[.82,.83],[.444,.86],[.183,.83],[.133,.355]];
const sceneBoundary = [[.035,.49],[.11,.405],[.49,.31],[.79,.33],[.94,.44],[.986,.58],[.81,.72],[.465,.9],[.085,.69]];
const topBuildings = [
  [.182,.147,.181,.31], [.178,.49,.187,.30], [.451,.19,.101,.185],
  [.6,.19,.073,.205], [.708,.207,.12,.11], [.744,.366,.079,.09]
];
const topTanks = [[.549,.561,.024],[.618,.557,.024],[.55,.669,.025],[.618,.663,.024],[.77,.632,.055]];
const sceneMarkers = [[.30,.419,"Д-01"],[.62,.55,"Д-02"],[.812,.485,"Д-03"]];
const topMarkers = [[.35,.302,"Д-01"],[.59,.59,"Д-02"],[.775,.61,"Д-03"]];

function linePath(context, points, width, height) {
  context.beginPath();
  points.forEach(([x, y], index) => {
    if (index === 0) context.moveTo(x * width, y * height);
    else context.lineTo(x * width, y * height);
  });
  context.closePath();
}

function drawBoundary(context, points, width, height, scene = false) {
  context.save();
  linePath(context, points, width, height);
  context.strokeStyle = scene ? "#e3dbff" : "#152c53";
  context.lineJoin = "round";
  context.lineWidth = scene ? 3.5 : 3.1;
  if (scene) {
    context.setLineDash([10, 6]);
    context.shadowBlur = 5;
    context.shadowColor = "#38228f";
  }
  context.stroke();
  context.restore();
}

function drawSchematic(canvas, buildings, terrain) {
  const context = canvas.getContext("2d");
  const { width, height } = canvas;
  context.fillStyle = terrain ? "#d9e6dd" : "#e7eaf3";
  context.fillRect(0, 0, width, height);
  context.lineWidth = 1;
  context.strokeStyle = terrain ? "#c7d9d0" : "#d5dcec";
  for (let x = 0; x <= width; x += 40) {
    context.beginPath();
    context.moveTo(x, 0);
    context.lineTo(x, height);
    context.stroke();
  }
  for (let y = 0; y <= height; y += 40) {
    context.beginPath();
    context.moveTo(0, y);
    context.lineTo(width, y);
    context.stroke();
  }
  if (terrain) {
    linePath(context, siteBoundary, width, height);
    context.fillStyle = "#e7efdf";
    context.fill();
    context.strokeStyle = "#aebfae";
    context.lineWidth = 7;
    context.stroke();
    context.strokeStyle = "#b5c5bd";
    context.lineWidth = 8;
    context.beginPath();
    context.moveTo(.42 * width, .13 * height);
    context.lineTo(.42 * width, .87 * height);
    context.moveTo(.15 * width, .472 * height);
    context.lineTo(.865 * width, .472 * height);
    context.stroke();
  }
  if (!buildings) return;
  context.lineWidth = 2;
  context.fillStyle = "#b4c8e8";
  context.strokeStyle = "#607aa8";
  topBuildings.forEach(([x, y, w, h]) => {
    context.fillRect(x * width, y * height, w * width, h * height);
    context.strokeRect(x * width, y * height, w * width, h * height);
  });
  topTanks.forEach(([x, y, radius]) => {
    context.beginPath();
    context.ellipse(x * width, y * height, radius * width, radius * width, 0, 0, Math.PI * 2);
    context.fill();
    context.stroke();
  });
}

const heatShapes = {
  low: [
    [.51,.45,.475,.515,.20], [.53,.74,.368,.215,-.04], [.56,.24,.318,.198,.10]
  ],
  fair: [
    [.253,.241,.188,.161,-.18], [.302,.68,.219,.227,.36],
    [.469,.12,.221,.131,.19], [.628,.358,.161,.269,-.16],
    [.756,.681,.185,.206,.18], [.486,.777,.161,.139,.09], [.824,.314,.138,.146,.08]
  ],
  good: [
    [.296,.40,.196,.196,.18], [.32,.632,.155,.166,-.16],
    [.5,.31,.157,.184,.21], [.645,.62,.197,.21,-.08],
    [.76,.285,.177,.163,.21], [.39,.77,.138,.144,.05]
  ]
};

function paintHeat(context, width, height, data, color, offset, opacity) {
  for (const [x, y, rx, ry, angle = 0] of data) {
    context.save();
    context.translate((x + offset) * width, y * height);
    context.rotate(angle);
    context.scale(rx * width, ry * height);
    const gradient = context.createRadialGradient(0, 0, .06, 0, 0, 1);
    gradient.addColorStop(0, `rgba(${color},${opacity})`);
    gradient.addColorStop(.53, `rgba(${color},${opacity * .88})`);
    gradient.addColorStop(.76, `rgba(${color},${opacity * .51})`);
    gradient.addColorStop(1, `rgba(${color},0)`);
    context.fillStyle = gradient;
    context.fillRect(-1, -1, 2, 2);
    context.restore();
  }
}

function drawCoverage(canvas, configuration, layers = { heat: true, bounds: true }, visible = { good: true, fair: true, low: true }, variant = project().variant) {
  const context = canvas.getContext("2d");
  const { width, height } = canvas;
  context.clearRect(0, 0, width, height);
  const offset = [0, .014, -.022][variant];
  if (layers.heat) {
    if (visible.low) paintHeat(context, width, height, heatShapes.low, "61,173,255", offset, .53);
    if (visible.fair) paintHeat(context, width, height, heatShapes.fair, "73,255,35", offset, configuration === "proposed" ? .57 : .77);
    if (visible.good) {
      const shapes = configuration === "proposed"
        ? [...heatShapes.good, [.48,.48,.181,.226,-.13], [.752,.465,.189,.2,.03], [.224,.63,.137,.17,-.07]]
        : heatShapes.good;
      paintHeat(context, width, height, shapes, "0,105,255", offset, configuration === "proposed" ? .83 : .76);
    }
  }
  if (layers.bounds) drawBoundary(context, siteBoundary, width, height);
}

function loadImage(url) {
  if (images[url]) return images[url];
  images[url] = new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => { delete images[url]; reject(new Error("Не удалось открыть изображение")); };
    img.src = url;
  });
  return images[url];
}

function syncLayerControls(kind, values) {
  screen.querySelectorAll(`[data-layer-kind="${kind}"]`).forEach(control => {
    control.setAttribute("aria-checked", String(values[control.dataset.layerId]));
  });
}

function renderMapLayers() {
  if (!map) return;
  const { stage, kind } = map;
  const raster = stage.querySelector("img");
  const canvas = stage.querySelector(".map-overlay");
  const backdrop = stage.querySelector(".map-terrain");
  const markers = stage.querySelector(".map-markers");
  if (kind === "coverage") {
    raster.hidden = !state.coverageLayers.base;
    drawSchematic(backdrop, false, false);
    drawCoverage(canvas, "current", state.coverageLayers, state.legend);
    syncLayerControls(kind, state.coverageLayers);
    return;
  }

  const { buildings, terrain, sensors, bounds } = state.sceneLayers;
  const view = state.sceneView;
  const sceneBounds = view === "iso" ? sceneBoundary : siteBoundary;
  const photo = view === "iso" ? imagePaths.scene : imagePaths.site;
  const noBuildings = view === "iso" ? imagePaths.terrain : imagePaths.terrainTop;
  const source = buildings ? photo : noBuildings;
  raster.hidden = view === "diagram" || (!terrain && !buildings);
  raster.classList.toggle("isolated-buildings", !terrain && buildings && view !== "diagram");
  raster.classList.toggle("isolated-top", !terrain && buildings && view === "top");
  if (raster.getAttribute("src") !== source) raster.src = source;
  drawSchematic(backdrop, view === "diagram" && buildings, view === "diagram" && terrain);

  const context = canvas.getContext("2d");
  context.clearRect(0, 0, canvas.width, canvas.height);
  if (bounds) drawBoundary(context, sceneBounds, canvas.width, canvas.height, view === "iso");
  markers.innerHTML = sensors ? (view === "iso" ? sceneMarkers : topMarkers).map(([x, y, title]) =>
    `<span class="map-marker" style="left:${x * 100}%;top:${y * 100}%" title="${title}">${icon("radio")}</span>`).join("") : "";
  syncLayerControls(kind, state.sceneLayers);
}

function initMap(stage) {
  map = { stage, kind: stage.dataset.map, mode: "select", zoom: 1, x: 0, y: 0, drag: null };
  const current = map;
  stage.addEventListener("pointerdown", event => {
    if (current.mode !== "pan" || event.target.closest("button, select, .map-inspector, .map-layers-popover") || event.button !== 0) return;
    current.drag = { id: event.pointerId, startX: event.clientX - current.x, startY: event.clientY - current.y };
    stage.setPointerCapture(event.pointerId);
    stage.classList.add("dragging");
  });
  stage.addEventListener("pointermove", event => {
    if (current.drag?.id !== event.pointerId) return;
    current.x = event.clientX - current.drag.startX;
    current.y = event.clientY - current.drag.startY;
    transformMap();
  });
  function release(event) {
    if (current.drag?.id !== event.pointerId) return;
    current.drag = null;
    stage.classList.remove("dragging");
  }
  stage.addEventListener("pointerup", release);
  stage.addEventListener("lostpointercapture", release);
  stage.addEventListener("click", event => {
    if (current.mode !== "select" || event.target.closest("button, select, .map-inspector, .map-layers-popover")) return;
    const rect = stage.getBoundingClientRect();
    const x = (event.clientX - rect.left - rect.width / 2 - current.x) / (rect.width * current.zoom) + .5;
    const y = (event.clientY - rect.top - rect.height / 2 - current.y) / (rect.height * current.zoom) + .5;
    if (x >= 0 && x <= 1 && y >= 0 && y <= 1) inspectMap(x, y);
  });
  stage.addEventListener("keydown", event => {
    if (event.target !== stage) return;
    const movement = { ArrowLeft: [-35, 0], ArrowRight: [35, 0], ArrowUp: [0, -35], ArrowDown: [0, 35] };
    if (event.key in movement) {
      const [x, y] = movement[event.key];
      current.x += x;
      current.y += y;
      transformMap();
    } else if (event.key === "+" || event.key === "=") zoomBy(.25);
    else if (event.key === "-") zoomBy(-.25);
    else if (event.key === "0") resetMap();
    else if (event.key === "Enter") inspectMap(.5, .5);
    else return;
    event.preventDefault();
  });
  renderMapLayers();
}

function inspectMap(x, y) {
  const info = map.stage.querySelector(".map-inspector");
  let title;
  let description;
  if (map.kind === "coverage") {
    if (!state.coverageLayers.heat) {
      title = "Покрытие скрыто";
      description = "Включите слой покрытия, чтобы посмотреть демонстрационные зоны.";
    } else {
      const variant = [0, .014, -.022][project().variant];
      const found = legend.find(item => state.legend[item.id] && heatShapes[item.id].some(([cx, cy, rx, ry]) =>
        ((x - cx - variant) / rx) ** 2 + ((y - cy) / ry) ** 2 < .8));
      title = found?.title ?? "Вне видимых зон";
      description = "Демонстрационная оценка покрытия";
    }
  } else {
    const markers = state.sceneView === "iso" ? sceneMarkers : topMarkers;
    const sensor = state.sceneLayers.sensors && markers.find(([sx, sy]) => Math.hypot(sx - x, sy - y) < .05);
    title = sensor ? `Датчик ${sensor[2]}` : "Участок сцены";
    description = sensor ? "Демонстрационная точка наблюдения" : project().name;
  }
  info.querySelector("strong").textContent = title;
  info.querySelector("span").textContent = description;
  info.hidden = false;
}

function setMapMode(mode) {
  map.mode = mode;
  map.stage.classList.toggle("pan", mode === "pan");
  map.stage.classList.toggle("select", mode === "select");
  for (const value of ["select", "pan"]) {
    map.stage.querySelector(`[data-action="map-${value}"]`).setAttribute("aria-pressed", String(value === mode));
  }
  hideMapInfo();
}

function hideMapInfo() {
  if (map) map.stage.querySelector(".map-inspector").hidden = true;
}

function transformMap() {
  const { stage, zoom } = map;
  const maxX = stage.clientWidth * (zoom - 1) / 2 + stage.clientWidth * .17;
  const maxY = stage.clientHeight * (zoom - 1) / 2 + stage.clientHeight * .17;
  map.x = Math.max(-maxX, Math.min(maxX, map.x));
  map.y = Math.max(-maxY, Math.min(maxY, map.y));
  stage.querySelector(".map-world").style.transform = `translate(${map.x}px, ${map.y}px) scale(${zoom})`;
  stage.querySelector('[data-action="map-minus"]').disabled = zoom <= 1;
  stage.querySelector('[data-action="map-plus"]').disabled = zoom >= 2.75;
  const scale = stage.querySelector(".map-scale");
  scale.textContent = `${Math.round(zoom * 100)}%`;
  scale.hidden = zoom === 1;
}

function zoomBy(delta) {
  map.zoom = Math.min(2.75, Math.max(1, map.zoom + delta));
  if (map.zoom === 1) { map.x = 0; map.y = 0; }
  hideMapInfo();
  transformMap();
}

function resetMap() {
  map.zoom = 1;
  map.x = 0;
  map.y = 0;
  hideMapInfo();
  transformMap();
}

async function toggleFullscreen() {
  const { stage } = map;
  if (document.fullscreenElement === stage) {
    await document.exitFullscreen();
  } else if (stage.classList.contains("expanded")) {
    stage.classList.remove("expanded");
  } else {
    try { await stage.requestFullscreen(); }
    catch { stage.classList.add("expanded"); }
  }
  syncFullscreen();
}

function syncFullscreen() {
  if (!map) return;
  const { stage } = map;
  stage.querySelector('[data-action="map-expand"]').setAttribute("aria-pressed",
    String(document.fullscreenElement === stage || stage.classList.contains("expanded")));
}

function setSceneView(view) {
  state.sceneView = view;
  map.stage.querySelector("#scene-view").value = view;
  map.stage.querySelector('[data-action="map-diagram"]').setAttribute("aria-pressed", String(view === "diagram"));
  resetMap();
  renderMapLayers();
}

function showMapLayers(visible) {
  if (!map) return;
  map.stage.querySelector("#map-layer-menu").hidden = !visible;
  map.stage.querySelector('[data-action="map-layers"]').setAttribute("aria-expanded", String(visible));
}

function createCanvas(width, height) {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  return canvas;
}

async function exportMapCanvas(configuration, variant, layers = { base: true, heat: true, bounds: true }, visible = { good: true, fair: true, low: true }) {
  const canvas = createCanvas(1500, 1000);
  const context = canvas.getContext("2d");
  if (layers.base) context.drawImage(await loadImage(imagePaths.site), 0, 0, canvas.width, canvas.height);
  else drawSchematic(canvas, false, false);
  const overlay = createCanvas(canvas.width, canvas.height);
  drawCoverage(overlay, configuration, layers, visible, variant);
  context.drawImage(overlay, 0, 0);
  return canvas;
}

function canvasBlob(canvas, format, quality) {
  return new Promise((resolve, reject) =>
    canvas.toBlob(blob => blob ? resolve(blob) : reject(new Error("Не удалось сформировать файл")), format, quality));
}

function download(blob, filename) {
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = filename;
  document.body.append(anchor);
  anchor.click();
  anchor.remove();
  setTimeout(() => URL.revokeObjectURL(url), 30000);
}

async function saveMap() {
  const key = state.project;
  const canvas = await exportMapCanvas("current", project().variant, { ...state.coverageLayers }, { ...state.legend });
  download(await canvasBlob(canvas, "image/png"), `coverage-${key}.png`);
  notify("Карта сохранена в PNG");
}

function saveJournal() {
  const csv = ["Время;Событие;Статус", ...journal.map(event => `${event.time};${event.label};${event.status}`)].join("\r\n");
  download(new Blob(["\uFEFF", csv], { type: "text/csv;charset=utf-8" }), `journal-${state.project}.csv`);
  notify("Журнал сохранён в CSV");
}

function pdfFromJpeg(jpeg, width, height) {
  const text = new TextEncoder();
  const chunks = [];
  const offsets = [0];
  let size = 0;
  function append(value) {
    const bytes = typeof value === "string" ? text.encode(value) : value;
    chunks.push(bytes);
    size += bytes.length;
  }
  function object(content) {
    offsets.push(size);
    append(`${offsets.length - 1} 0 obj\n`);
    content.forEach(append);
    append("\nendobj\n");
  }
  const draw = "q\n595 0 0 842 0 0 cm\n/Im0 Do\nQ\n";
  append("%PDF-1.4\n");
  object(["<< /Type /Catalog /Pages 2 0 R >>"]);
  object(["<< /Type /Pages /Kids [3 0 R] /Count 1 >>"]);
  object(["<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /XObject << /Im0 5 0 R >> >> /Contents 4 0 R >>"]);
  object([`<< /Length ${draw.length} >>\nstream\n${draw}endstream`]);
  object([`<< /Type /XObject /Subtype /Image /Width ${width} /Height ${height} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${jpeg.length} >>\nstream\n`, jpeg, "\nendstream"]);
  const crossReference = size;
  append(`xref\n0 ${offsets.length}\n0000000000 65535 f \n`);
  offsets.slice(1).forEach(offset => append(`${String(offset).padStart(10, "0")} 00000 n \n`));
  append(`trailer\n<< /Size ${offsets.length} /Root 1 0 R >>\nstartxref\n${crossReference}\n%%EOF\n`);
  return new Blob(chunks, { type: "application/pdf" });
}

async function saveReport() {
  const key = state.project;
  const selected = project();
  const mapImage = await exportMapCanvas("proposed", selected.variant);
  const canvas = createCanvas(1190, 1684);
  const context = canvas.getContext("2d");
  const text = (value, x, y, size, weight = 500, color = "#161931") => {
    context.fillStyle = color;
    context.font = `${weight} ${size}px Arial, sans-serif`;
    context.fillText(value, x, y);
  };
  context.fillStyle = "#f7f7fe";
  context.fillRect(0, 0, canvas.width, canvas.height);
  context.fillStyle = "#151e38";
  context.fillRect(0, 0, canvas.width, 146);
  text("ПКО БПЛА", 66, 88, 46, 700, "#ffffff");
  text("Демонстрационный отчёт", 710, 87, 28, 500, "#e7dcff");
  text("Результаты оценки покрытия", 66, 218, 54, 700);
  text(selected.name, 66, 269, 32);
  context.drawImage(mapImage, 66, 310, 1058, 645);

  text("Сравнение конфигураций", 66, 1026, 40, 700);
  text("Текущая", 672, 1084, 26, 700);
  text("Предлагаемая", 865, 1084, 26, 700);
  legend.forEach((item, index) => {
    const y = 1133 + index * 56;
    context.fillStyle = item.color;
    context.fillRect(66, y - 21, 24, 24);
    text(item.title, 107, y, 29);
    text(`${selected.current[index]}%`, 672, y, 29);
    text(`${selected.proposed[index]}%`, 865, y, 29, 700, "#187444");
  });
  text("Демонстрационный журнал", 66, 1322, 40, 700);
  journal.forEach((event, index) => {
    const y = 1380 + index * 52;
    text(event.time, 66, y, 28, 700);
    text(event.label, 183, y, 28);
    text(event.status, 870, y, 22, 700, event.warning ? "#8a5710" : "#187444");
  });
  const date = new Date().toLocaleDateString("ru-RU", { timeZone: "Europe/Samara" });
  text(`Вымышленные данные  •  ${date}`, 66, 1607, 24, 500, "#5d6481");
  const image = await canvasBlob(canvas, "image/jpeg", .94);
  download(pdfFromJpeg(new Uint8Array(await image.arrayBuffer()), canvas.width, canvas.height), `report-${key}.pdf`);
  notify("Отчёт сохранён в PDF");
}

async function runExport(control, action) {
  control.disabled = true;
  try { await action(); }
  catch { notify("Не удалось сохранить файл. Попробуйте ещё раз."); }
  finally { control.disabled = false; }
}

function findFileType(id) {
  return fileTypes.find(type => type.id === id);
}

const actionHandlers = {
  "mobile-menu": control => {
    const open = document.querySelector(".sidebar").classList.toggle("open");
    control.setAttribute("aria-expanded", String(open));
    closeHeader();
  },
  "notices": () => toggleHeader("notices"),
  "profile": () => toggleHeader("profile"),
  "help": openHelp,
  "read-notices": () => {
    state.readNotices = true;
    writeStore(keys.notices, true);
    closeHeader();
    toggleHeader("notices");
    document.querySelector('[data-action="notices"]').focus();
  },
  "close-dialog": () => dialog.close(),
  "upload": control => screen.querySelector(`input[data-file-type="${control.dataset.fileType}"]`)?.click(),
  "replace-file": control => {
    dialog.close();
    actionHandlers.upload(control);
  },
  "file-detail": control => openFileDetail(findFileType(control.dataset.fileType)),
  "download-file": async control => {
    try {
      const file = await localFile("get", `${state.project}/${control.dataset.fileType}`);
      if (file) download(file, file.name);
      else notify("Этого файла больше нет в хранилище браузера.");
    } catch {
      notify("Не удалось открыть файл из хранилища браузера.");
    }
  },
  "remove-file": async control => {
    const type = findFileType(control.dataset.fileType);
    const file = fileFor(type);
    const projectKey = state.project;
    const storageKey = `${projectKey}/${type.id}`;
    if (pendingFiles.has(storageKey)) {
      notify("Хранилище занято этим файлом. Повторите действие через мгновение.");
      return;
    }
    pendingFiles.add(storageKey);
    control.disabled = true;
    try {
      if (!file?.demo) await localFile("delete", storageKey);
      updateFile(type, null, projectKey);
      if (control.isConnected) dialog.close();
      if (route === "inputs" && state.project === projectKey) {
        renderPage();
        screen.querySelector(`button[data-action="upload"][data-file-type="${type.id}"]`)?.focus();
      }
      notify("Файл убран из списка");
    } catch {
      notify("Не удалось убрать файл из хранилища браузера.");
    } finally {
      pendingFiles.delete(storageKey);
      control.disabled = false;
    }
  },
  "restore-files": () => {
    for (const type of fileTypes) if (!fileFor(type)) updateFile(type, demoFile(type));
    renderPage();
    screen.querySelector('[data-action="go-scene"]').focus();
    notify("Демонстрационные файлы восстановлены");
  },
  "go-scene": () => { location.hash = "scene"; },
  "go-results": () => { location.hash = "results"; },
  "map-select": () => setMapMode("select"),
  "map-pan": () => setMapMode("pan"),
  "map-expand": toggleFullscreen,
  "map-layers": control => showMapLayers(control.getAttribute("aria-expanded") !== "true"),
  "map-diagram": () => setSceneView(state.sceneView === "diagram" ? "iso" : "diagram"),
  "map-plus": () => zoomBy(.25),
  "map-minus": () => zoomBy(-.25),
  "map-reset": resetMap,
  "map-close-info": hideMapInfo,
  "layer": control => {
    const group = control.dataset.layerKind === "scene" ? state.sceneLayers : state.coverageLayers;
    const name = control.dataset.layerId;
    group[name] = !group[name];
    hideMapInfo();
    renderMapLayers();
  },
  "legend": control => {
    const id = control.dataset.legendId;
    state.legend[id] = !state.legend[id];
    control.setAttribute("aria-pressed", String(state.legend[id]));
    hideMapInfo();
    renderMapLayers();
  },
  "compare": openCompare,
  "save-map": control => runExport(control, saveMap),
  "save-report": control => runExport(control, saveReport),
  "save-journal": saveJournal
};

document.addEventListener("click", event => {
  if (event.target === dialog) dialog.close();
  const control = event.target.closest("button[data-action]");
  if (control && !control.disabled) actionHandlers[control.dataset.action]?.(control);
  if (headerPanel && !event.target.closest(".header-actions, .header-popover")) closeHeader();
  if (map && !event.target.closest(".map-layers-popover, [data-action='map-layers']")) showMapLayers(false);
  if (!event.target.closest(".sidebar, .mobile-menu")) closeMobileMenu();
});

document.addEventListener("change", event => {
  const input = event.target;
  if (input === selectProject && Object.hasOwn(projects, input.value)) {
    state.project = input.value;
    writeStore(keys.project, state.project);
    closeHeader();
    renderPage();
  } else if (input.id === "scene-view") {
    setSceneView(input.value);
  } else if (input.matches("input[type=file][data-file-type]")) {
    const file = input.files[0];
    input.value = "";
    if (file) registerFile(findFileType(input.dataset.fileType), file);
  }
});

document.addEventListener("dragover", event => {
  const target = event.target.closest(".drop-zone");
  if (target) {
    event.preventDefault();
    target.classList.add("is-dragging");
  }
});
document.addEventListener("dragleave", event => {
  const target = event.target.closest(".drop-zone");
  if (target && !target.contains(event.relatedTarget)) target.classList.remove("is-dragging");
});
document.addEventListener("drop", event => {
  const target = event.target.closest(".drop-zone");
  if (!target) return;
  event.preventDefault();
  target.classList.remove("is-dragging");
  const files = event.dataTransfer.files;
  if (files.length === 1) registerFile(findFileType(target.dataset.fileType), files[0]);
  else notify("Перетащите один файл за раз");
});

document.addEventListener("keydown", event => {
  if (event.key !== "Escape" || dialog.open) return;
  if (headerPanel) {
    const trigger = document.querySelector(`[data-action="${headerPanel}"]`);
    closeHeader();
    trigger?.focus();
  }
  closeMobileMenu();
  if (map?.stage.classList.contains("expanded")) {
    map.stage.classList.remove("expanded");
    syncFullscreen();
  }
  showMapLayers(false);
  hideMapInfo();
});

window.addEventListener("hashchange", () => showRoute(true));
document.addEventListener("fullscreenchange", syncFullscreen);

if (selectProject) {
  selectProject.innerHTML = Object.entries(projects).map(([id, selected]) => `<option value="${id}">${selected.name}</option>`).join("");
  selectProject.value = state.project;
  document.querySelector(".project-control .select-icon").innerHTML = icon("chevron");
  document.querySelector(".mobile-menu").innerHTML = icon("menu");
  document.querySelector("#header-actions").innerHTML =
    smallIconButton("Уведомления", "notices", "bell", "icon-button", 'aria-expanded="false" aria-controls="header-popover"') +
    smallIconButton("Помощь", "help", "help") +
    smallIconButton("Профиль", "profile", "user", "icon-button profile", 'aria-expanded="false" aria-controls="header-popover"');
  nav.innerHTML = Object.entries(pages).map(([id, page]) =>
    `<a class="nav-link" href="#${id}">${icon(page.icon)}<span>${page.label}</span></a>`).join("");
  showRoute();
}
