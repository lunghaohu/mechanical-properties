const materials = Array.isArray(window.MATERIALS_DB) ? window.MATERIALS_DB : [];
const groups = ["All", ...new Set(materials.map((material) => material.group))];

const input = document.getElementById("material-input");
const openButton = document.getElementById("open-button");
const statusText = document.getElementById("status-text");
const featuredChips = document.getElementById("featured-chips");
const groupFilters = document.getElementById("group-filters");
const databaseCount = document.getElementById("database-count");
const activeFilterNote = document.getElementById("active-filter-note");
const resultsGrid = document.getElementById("results-grid");
const emptyState = document.getElementById("empty-state");
const backdrop = document.getElementById("backdrop");
const propertiesModal = document.getElementById("properties-modal");
const curveModal = document.getElementById("curve-modal");
const propertiesSubtitle = document.getElementById("properties-subtitle");
const propertiesGrid = document.getElementById("properties-grid");
const matwebLink = document.getElementById("matweb-link");
const nextModalButton = document.getElementById("next-modal");
const closePropertiesButton = document.getElementById("close-properties");
const closeCurveButton = document.getElementById("close-curve");
const curveSubtitle = document.getElementById("curve-subtitle");
const curveDescription = document.getElementById("curve-description");
const canvas = document.getElementById("curve-canvas");
const ctx = canvas.getContext("2d");

const normalizedIndex = new Map();
materials.forEach((material) => {
  const tokens = [material.name, material.family, material.group, material.classification, ...material.aliases];
  tokens.forEach((token) => normalizedIndex.set(normalize(token), material));
});

let activeMaterial = null;
let activeGroup = "All";
let selectedMaterialId = materials[0] ? materials[0].id : null;

function normalize(value) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
}

function setStatus(message, isError = false) {
  statusText.textContent = message;
  statusText.style.color = isError ? "#8b1e16" : "";
}

function scoreMaterial(material, normalizedQuery) {
  if (!normalizedQuery) {
    return 1;
  }

  const corpus = [material.name, material.family, material.group, material.classification, ...material.aliases]
    .map(normalize);

  let score = 0;
  corpus.forEach((entry) => {
    if (entry === normalizedQuery) {
      score += 120;
    } else if (entry.startsWith(normalizedQuery)) {
      score += 75;
    } else if (entry.includes(normalizedQuery)) {
      score += 40;
    } else if (normalizedQuery.includes(entry)) {
      score += 18;
    }
  });

  if (material.name.toLowerCase() === normalizedQuery) {
    score += 60;
  }

  if (material.featured) {
    score += 2;
  }

  return score;
}

function getFilteredMaterials() {
  const normalizedQuery = normalize(input.value.trim());

  return materials
    .filter((material) => activeGroup === "All" || material.group === activeGroup)
    .map((material) => ({ material, score: scoreMaterial(material, normalizedQuery) }))
    .filter((entry) => !normalizedQuery || entry.score > 0)
    .sort((left, right) => right.score - left.score || left.material.name.localeCompare(right.material.name))
    .map((entry) => entry.material);
}

function getMaterialById(materialId) {
  return materials.find((material) => material.id === materialId) || null;
}

function getPrimaryResult() {
  const filtered = getFilteredMaterials();
  return filtered[0] || null;
}

function renderFeaturedChips() {
  const featured = materials.filter((material) => material.featured).slice(0, 6);
  featuredChips.innerHTML = featured
    .map((material) => `<button class="chip" type="button" data-material-id="${material.id}">${material.name}</button>`)
    .join("");

  featuredChips.querySelectorAll(".chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      const material = getMaterialById(chip.dataset.materialId);
      if (!material) {
        return;
      }
      input.value = material.name;
      selectedMaterialId = material.id;
      renderResults();
      openProperties(material);
    });
  });
}

function renderGroupFilters() {
  groupFilters.innerHTML = groups
    .map((group) => `
      <button class="filter-button${group === activeGroup ? " active" : ""}" type="button" data-group="${group}">
        ${group}
      </button>
    `)
    .join("");

  groupFilters.querySelectorAll(".filter-button").forEach((button) => {
    button.addEventListener("click", () => {
      activeGroup = button.dataset.group || "All";
      renderGroupFilters();
      renderResults();
    });
  });
}

function renderResults() {
  const filtered = getFilteredMaterials();
  const query = input.value.trim();

  if (!selectedMaterialId || !filtered.some((material) => material.id === selectedMaterialId)) {
    selectedMaterialId = filtered[0] ? filtered[0].id : null;
  }

  databaseCount.textContent = `${filtered.length} material${filtered.length === 1 ? "" : "s"}`;
  activeFilterNote.textContent = activeGroup === "All" ? "Showing all groups." : `Showing ${activeGroup.toLowerCase()} entries.`;
  emptyState.classList.toggle("hidden", filtered.length !== 0);

  resultsGrid.innerHTML = filtered.map((material) => {
    const isActive = material.id === selectedMaterialId;
    return `
      <article class="result-card${isActive ? " active" : ""}" data-material-id="${material.id}">
        <div class="result-head">
          <div>
            <h3>${material.name}</h3>
            <p class="result-meta">${material.family} - ${material.classification}</p>
          </div>
          <div class="tag-row">
            <span class="tag">${material.group}</span>
            <span class="tag source-${material.sourceKind}">${material.sourceKind === "overview" ? "Overview" : "Datasheet"}</span>
          </div>
        </div>
        <div class="mini-grid">
          <div class="mini-stat">
            <strong>Tensile</strong>
            <span>${material.properties.tensileStrength.value}</span>
          </div>
          <div class="mini-stat">
            <strong>Young's E</strong>
            <span>${material.properties.youngsModulus.value}</span>
          </div>
          <div class="mini-stat">
            <strong>Poisson</strong>
            <span>${material.properties.poissonsRatio.value}</span>
          </div>
          <div class="mini-stat">
            <strong>KIC</strong>
            <span>${material.properties.fractureToughness.value}</span>
          </div>
        </div>
        <p class="source-note">${material.sourceNote}</p>
        <div class="result-actions">
          <button class="inspect-button" type="button" data-open-id="${material.id}">Open pop-up</button>
          <a class="secondary-button" href="${material.matwebUrl}" target="_blank" rel="noreferrer">MatWeb source</a>
        </div>
      </article>
    `;
  }).join("");

  resultsGrid.querySelectorAll(".result-card").forEach((card) => {
    card.addEventListener("click", (event) => {
      const openButtonInCard = event.target.closest("[data-open-id]");
      const material = getMaterialById(card.dataset.materialId);
      selectedMaterialId = card.dataset.materialId || selectedMaterialId;
      if (material) {
        input.value = material.name;
      }
      renderResults();
      if (openButtonInCard) {
        const openMaterial = getMaterialById(openButtonInCard.dataset.openId);
        if (openMaterial) {
          input.value = openMaterial.name;
          openProperties(openMaterial);
        }
      }
    });
  });

  if (!query) {
    setStatus(`Loaded ${materials.length} materials from MatWeb datasheets and overview pages. Type a name and press Enter.`);
  } else if (!filtered.length) {
    const matwebSearchUrl = `https://www.matweb.com/search/QuickText.aspx?SearchText=${encodeURIComponent(query)}`;
    setStatus(`No local result matched "${query}". Try MatWeb search: ${matwebSearchUrl}`, true);
  } else {
    setStatus(`Found ${filtered.length} local match${filtered.length === 1 ? "" : "es"} for "${query}". Press Enter to open the top result.`);
  }
}

function openProperties(material) {
  activeMaterial = material;
  selectedMaterialId = material.id;
  renderResults();
  propertiesSubtitle.textContent = `${material.name} (${material.classification}, ${material.group})`;
  matwebLink.href = material.matwebUrl;
  matwebLink.textContent = material.sourceLabel;

  const items = [
    { label: "Fracture Toughness", data: material.properties.fractureToughness },
    { label: "Tensile Strength", data: material.properties.tensileStrength },
    { label: "Young's Modulus", data: material.properties.youngsModulus },
    { label: "Possible Poisson Ratio", data: material.properties.poissonsRatio }
  ];

  propertiesGrid.innerHTML = items.map((item) => `
    <article class="property-card">
      <h3>${item.label}</h3>
      <div class="property-value">${item.data.value}</div>
      <div class="property-note">${item.data.note}</div>
    </article>
  `).join("");

  backdrop.classList.remove("hidden");
  propertiesModal.classList.remove("hidden");
  curveModal.classList.add("hidden");
  setStatus(`Showing properties for ${material.name}. Press Enter again to open the stress-strain curve.`);
}

function openCurve(material) {
  activeMaterial = material;
  propertiesModal.classList.add("hidden");
  curveModal.classList.remove("hidden");
  backdrop.classList.remove("hidden");
  curveSubtitle.textContent = `${material.name} stress-strain response`;
  curveDescription.textContent = material.curveNote;
  drawCurve(material);
  setStatus(`Showing stress-strain curve for ${material.name}. Press Enter to close the chart.`);
}

function closeAllModals() {
  propertiesModal.classList.add("hidden");
  curveModal.classList.add("hidden");
  backdrop.classList.add("hidden");
}

function submitMaterial() {
  const query = input.value.trim();
  if (!query) {
    const selected = getMaterialById(selectedMaterialId) || materials[0];
    if (selected) {
      input.value = selected.name;
      openProperties(selected);
      return;
    }
    setStatus("Please enter a material name first.", true);
    return;
  }

  const exact = normalizedIndex.get(normalize(query));
  if (exact) {
    openProperties(exact);
    return;
  }

  const primary = getPrimaryResult();
  if (!primary) {
    const matwebSearchUrl = `https://www.matweb.com/search/QuickText.aspx?SearchText=${encodeURIComponent(query)}`;
    setStatus(`No local result matched "${query}". Try MatWeb search: ${matwebSearchUrl}`, true);
    closeAllModals();
    return;
  }

  if (normalize(primary.name) !== normalize(query)) {
    setStatus(`Using the closest local match: ${primary.name}. Press Enter again to open the curve.`, false);
  }
  openProperties(primary);
}

function handleEnterFlow() {
  if (!propertiesModal.classList.contains("hidden") && activeMaterial) {
    openCurve(activeMaterial);
    return;
  }

  if (!curveModal.classList.contains("hidden")) {
    closeAllModals();
    input.focus();
    setStatus(`Closed the chart${activeMaterial ? ` for ${activeMaterial.name}` : ""}. Search again when ready.`);
    return;
  }

  submitMaterial();
}

function buildCurvePoints(material) {
  const { modulusGpa, yieldStrengthMpa, tensileStrengthMpa, fractureStrain } = material.numeric;

  if (material.brittle) {
    return [
      { strain: 0, stress: 0 },
      { strain: fractureStrain * 0.96, stress: tensileStrengthMpa * 0.97 },
      { strain: fractureStrain, stress: 0 }
    ];
  }

  const modulusMpa = modulusGpa * 1000;
  const yieldStrength = yieldStrengthMpa || tensileStrengthMpa * 0.78;
  const elasticStrain = Math.max(yieldStrength / modulusMpa, fractureStrain * 0.05);
  const hardeningStrain = Math.max(elasticStrain * 7, fractureStrain * 0.35);
  const neckingStrain = fractureStrain;

  return [
    { strain: 0, stress: 0 },
    { strain: elasticStrain, stress: yieldStrength },
    { strain: hardeningStrain, stress: tensileStrengthMpa },
    { strain: neckingStrain, stress: tensileStrengthMpa * 0.84 }
  ];
}

function drawCurve(material) {
  const points = buildCurvePoints(material);
  const width = canvas.width;
  const height = canvas.height;
  const left = 80;
  const right = width - 30;
  const top = 30;
  const bottom = height - 60;
  const plotWidth = right - left;
  const plotHeight = bottom - top;
  const maxStrain = Math.max(...points.map((point) => point.strain)) * 1.12;
  const maxStress = Math.max(...points.map((point) => point.stress)) * 1.18;

  ctx.clearRect(0, 0, width, height);
  ctx.fillStyle = "#fffdf9";
  ctx.fillRect(0, 0, width, height);

  ctx.strokeStyle = "rgba(35, 74, 97, 0.18)";
  ctx.lineWidth = 1;
  for (let i = 0; i <= 5; i += 1) {
    const y = top + (plotHeight / 5) * i;
    ctx.beginPath();
    ctx.moveTo(left, y);
    ctx.lineTo(right, y);
    ctx.stroke();
  }

  for (let i = 0; i <= 5; i += 1) {
    const x = left + (plotWidth / 5) * i;
    ctx.beginPath();
    ctx.moveTo(x, top);
    ctx.lineTo(x, bottom);
    ctx.stroke();
  }

  ctx.strokeStyle = "#1f3140";
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.moveTo(left, top);
  ctx.lineTo(left, bottom);
  ctx.lineTo(right, bottom);
  ctx.stroke();

  ctx.fillStyle = "#1f3140";
  ctx.font = "600 16px 'Source Sans 3'";
  ctx.fillText("Stress (MPa)", 18, top - 6);
  ctx.fillText("Strain", right - 24, height - 18);

  ctx.save();
  ctx.translate(20, bottom - 8);
  ctx.rotate(-Math.PI / 2);
  ctx.font = "600 15px 'Source Sans 3'";
  ctx.fillText("Stress", 0, 0);
  ctx.restore();

  ctx.font = "500 14px 'Source Sans 3'";
  for (let i = 0; i <= 5; i += 1) {
    const stress = Math.round((maxStress / 5) * (5 - i));
    const y = top + (plotHeight / 5) * i;
    ctx.fillText(String(stress), 30, y + 5);
  }

  for (let i = 0; i <= 5; i += 1) {
    const strain = ((maxStrain / 5) * i).toFixed(3);
    const x = left + (plotWidth / 5) * i;
    ctx.fillText(strain, x - 10, bottom + 24);
  }

  const mappedPoints = points.map((point) => ({
    x: left + (point.strain / maxStrain) * plotWidth,
    y: bottom - (point.stress / maxStress) * plotHeight,
    strain: point.strain,
    stress: point.stress
  }));

  ctx.strokeStyle = "#ad3f2f";
  ctx.lineWidth = 4;
  ctx.lineJoin = "round";
  ctx.lineCap = "round";
  ctx.beginPath();
  mappedPoints.forEach((point, index) => {
    if (index === 0) {
      ctx.moveTo(point.x, point.y);
    } else {
      ctx.lineTo(point.x, point.y);
    }
  });
  ctx.stroke();

  ctx.fillStyle = "#234a61";
  mappedPoints.forEach((point) => {
    ctx.beginPath();
    ctx.arc(point.x, point.y, 5, 0, Math.PI * 2);
    ctx.fill();
  });

  ctx.fillStyle = "#16212d";
  ctx.font = "600 13px 'Source Sans 3'";
  mappedPoints.slice(1, 3).forEach((point, index) => {
    const label = index === 0 ? "Yield / transition" : "Ultimate";
    ctx.fillText(label, point.x + 10, point.y - 10);
  });

  ctx.font = "700 18px 'Space Grotesk'";
  ctx.fillText(material.name, left, 24);
}

openButton.addEventListener("click", submitMaterial);
nextModalButton.addEventListener("click", () => activeMaterial && openCurve(activeMaterial));
closePropertiesButton.addEventListener("click", () => {
  closeAllModals();
  input.focus();
  setStatus("Properties window closed.");
});
closeCurveButton.addEventListener("click", () => {
  closeAllModals();
  input.focus();
  setStatus("Stress-strain chart closed.");
});
backdrop.addEventListener("click", () => {
  closeAllModals();
  input.focus();
  setStatus("Popup window closed.");
});

input.addEventListener("input", () => {
  renderResults();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    const activeTag = document.activeElement ? document.activeElement.tagName : "";
    const allowDefault = activeTag === "A";
    if (!allowDefault) {
      event.preventDefault();
      handleEnterFlow();
    }
  }

  if (event.key === "Escape") {
    closeAllModals();
    input.focus();
    setStatus("Popup window closed.");
  }
});

renderFeaturedChips();
renderGroupFilters();
renderResults();
input.focus();
