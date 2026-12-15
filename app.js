// 1. Initialize Leaflet Map centered on Myanmar
const map = L.map("map", {
  center: [20.5, 95.8],
  zoom: 6,
  minZoom: 4,
  maxZoom: 12
});

// CartoDB Positron (clean, light map tiles that complement historical overlays)
L.tileLayer("https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png", {
  attribution: '&copy; OpenStreetMap contributors &copy; CARTO',
  subdomains: "abcd",
  maxZoom: 19
}).addTo(map);

// Layer groups so we can cleanly clear/redraw markers and territory polygons on year change
let territoryLayer = L.layerGroup().addTo(map);
let markersLayer = L.layerGroup().addTo(map);

// DOM Elements
const slider = document.getElementById("year-slider");
const displayYear = document.getElementById("display-year");
const headerEraBadge = document.getElementById("header-era-badge");
const eraTicksContainer = document.getElementById("era-ticks");
const prevBtn = document.getElementById("prev-era-btn");
const nextBtn = document.getElementById("next-era-btn");

// Side Panel Elements
const panelTag = document.getElementById("panel-tag");
const panelTitle = document.getElementById("panel-title");
const panelDates = document.getElementById("panel-dates");
const panelImageCaption = document.getElementById("panel-image-caption");
const panelSummary = document.getElementById("panel-summary");
const panelEvents = document.getElementById("panel-events");
const panelFigures = document.getElementById("panel-figures");
const panelCulture = document.getElementById("panel-culture");

let currentEraId = null;

// Format BCE / CE cleanly
function formatYear(year) {
  const num = parseInt(year, 10);
  if (num < 0) return `${Math.abs(num)} BCE`;
  if (num === 0) return `1 BCE`;
  return `${num} CE`;
}

// Find which era matches a given year
function getEraForYear(year) {
  const y = parseInt(year, 10);
  return (
    MYANMAR_ERAS.find((era) => y >= era.startYear && y <= era.endYear) ||
    MYANMAR_ERAS[0]
  );
}

// Build clickable quick-jump era buttons under the slider
function renderEraTicks() {
  eraTicksContainer.innerHTML = "";
  MYANMAR_ERAS.forEach((era) => {
    const btn = document.createElement("button");
    btn.className = "era-tick-btn";
    btn.dataset.eraId = era.id;
    // Short label for compact bar
    btn.textContent = era.name.split(" ")[0];
    btn.title = `${era.name} (${era.displayDates})`;
    btn.addEventListener("click", () => {
      const midYear = Math.round((era.startYear + era.endYear) / 2);
      slider.value = midYear;
      updateTimeline(midYear, true);
    });
    eraTicksContainer.appendChild(btn);
  });
}

// Populate the right-hand info panel with Era details
function renderEraPanel(era) {
  panelTag.textContent = "HISTORICAL PERIOD";
  panelTitle.textContent = era.name;
  panelDates.textContent = era.displayDates;
  panelImageCaption.textContent = era.imageCaption;
  panelSummary.textContent = era.summary;
  panelCulture.textContent = era.culture;

  panelEvents.innerHTML = era.events.map((ev) => `<li>${ev}</li>`).join("");
  panelFigures.innerHTML = era.figures.map((fig) => `<li>${fig}</li>`).join("");
}

// Populate the right-hand info panel when a user clicks a specific city marker
function renderCityPanel(city, era) {
  panelTag.textContent = `${era.name.toUpperCase()} • SITE DETAIL`;
  panelTitle.textContent = city.name;
  panelDates.textContent = `${city.role} (${era.displayDates})`;
  panelImageCaption.textContent = `Placeholder: Archival view of ${city.name}`;
  panelSummary.textContent = city.description;
  panelCulture.textContent = `Click anywhere on the shaded region or move the timeline to return to the full ${era.name} overview.`;

  panelEvents.innerHTML = `<li>Active historical center during ${era.displayDates}.</li>`;
  panelFigures.innerHTML = era.figures.map((fig) => `<li>${fig}</li>`).join("");
}

// Redraw map overlays and markers for the selected era
function renderMapForEra(era, flyTo = false) {
  territoryLayer.clearLayers();
  markersLayer.clearLayers();

  // Draw simplified territorial highlight polygon
  if (era.territory && era.territory.length > 0) {
    const polygon = L.polygon(era.territory, {
      color: era.color,
      weight: 2,
      fillColor: era.color,
      fillOpacity: 0.18,
      dashArray: "5, 5"
    }).addTo(territoryLayer);

    polygon.on("click", () => renderEraPanel(era));
  }

  // Add city/site markers
  era.cities.forEach((city) => {
    const icon = L.divIcon({
      className: city.isCapital ? "city-pin capital" : "city-pin",
      iconSize: city.isCapital ? [18, 18] : [14, 14]
    });

    const marker = L.marker([city.lat, city.lng], { icon }).addTo(markersLayer);

    marker.bindTooltip(`<strong>${city.name}</strong><br>${city.role}`, {
      direction: "top"
    });

    marker.on("click", () => {
      renderCityPanel(city, era);
    });
  });

  if (flyTo && era.mapCenter) {
    map.flyTo(era.mapCenter, era.mapZoom, { duration: 0.9 });
  }
}

// Main update loop whenever the slider moves
function updateTimeline(year, shouldFly = false) {
  displayYear.textContent = formatYear(year);
  const era = getEraForYear(year);

  // Only re-render map & panel when crossing into a new era
  if (era.id !== currentEraId) {
    currentEraId = era.id;
    headerEraBadge.textContent = era.name;
    renderEraPanel(era);
    renderMapForEra(era, shouldFly);

    // Highlight active tick button
    document.querySelectorAll(".era-tick-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.eraId === era.id);
    });
  }
}

// Event Listeners
slider.addEventListener("input", (e) => {
  updateTimeline(e.target.value, false);
});

prevBtn.addEventListener("click", () => {
  const idx = MYANMAR_ERAS.findIndex((e) => e.id === currentEraId);
  if (idx > 0) {
    const prevEra = MYANMAR_ERAS[idx - 1];
    slider.value = prevEra.startYear;
    updateTimeline(prevEra.startYear, true);
  }
});

nextBtn.addEventListener("click", () => {
  const idx = MYANMAR_ERAS.findIndex((e) => e.id === currentEraId);
  if (idx < MYANMAR_ERAS.length - 1) {
    const nextEra = MYANMAR_ERAS[idx + 1];
    slider.value = nextEra.startYear;
    updateTimeline(nextEra.startYear, true);
  }
});

// Initialize on load
renderEraTicks();
updateTimeline(slider.value, true);
