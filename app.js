(function () {
  "use strict";

  const data = window.quetzalcoatlusData;
  if (!data) {
    return;
  }

  const state = {
    species: "northropi",
    anatomy: "beak",
    launchPhase: "vault",
    launchModel: "quadrupedal",
    feeding: "terrestrial",
    evidence: "all",
    tree: "2025",
    openQuestion: 0
  };

  const $ = (id) => document.getElementById(id);

  function confidenceLabel(type) {
    const match = data.confidenceKey.find((entry) => entry.id === type);
    return `<span class="confidence-label ${type}">${match.label}</span>`;
  }

  function button(label, pressed, className, value) {
    return `<button class="${className}" type="button" data-value="${value}" aria-pressed="${pressed}">${label}</button>`;
  }

  function renderHero() {
    $("hero-facts").innerHTML = data.heroFacts
      .map(
        (fact) => `
          <div class="hero-fact">
            <strong>${fact.value}</strong>
            <span>${fact.label}</span>
            <small>${fact.note}</small>
          </div>
        `
      )
      .join("");

    $("confidence-key").innerHTML = data.confidenceKey
      .map(
        (entry) => `
          <div class="key-item ${entry.id}">
            <span class="key-dot"></span>
            <div>
              <strong>${entry.label}</strong>
              <small>${entry.description}</small>
            </div>
          </div>
        `
      )
      .join("");
  }

  function renderSpecies() {
    $("species-switch").innerHTML = data.species
      .map((species) =>
        button(species.name, species.id === state.species, "choice-button", species.id)
      )
      .join("");

    const species = data.species.find((entry) => entry.id === state.species);
    $("species-detail").innerHTML = `
      ${confidenceLabel(species.evidence)}
      <h3>${species.fullName}</h3>
      <p class="size-label">${species.sizeLabel}</p>
      <dl>
        <dt>Estimated wingspan</dt>
        <dd>${species.wingspanText}</dd>
        <dt>Standing reach</dt>
        <dd>${species.heightText}</dd>
        <dt>Material</dt>
        <dd>${species.specimen}</dd>
      </dl>
      <p>${species.remains}</p>
      <p>${species.certainty}</p>
    `;
    drawSizeChart(species);

    $("species-switch").querySelectorAll("button").forEach((control) => {
      control.addEventListener("click", () => {
        state.species = control.dataset.value;
        renderSpecies();
      });
    });
  }

  function drawSizeChart(species) {
    const maxSpan = 12;
    const left = 48;
    const spanWidth = 655;
    const pixelsPerMeter = spanWidth / maxSpan;
    const animalSpan = species.wingspan * pixelsPerMeter;
    const wingRight = left + animalSpan;
    const bodyCenter = left + animalSpan / 2;
    const floor = 367;
    const heightScale = 38;
    const animalTop = floor - species.height * heightScale;
    const humanHeight = 1.7;
    const giraffeHeight = 5.1;
    const humanTop = floor - humanHeight * heightScale;
    const giraffeTop = floor - giraffeHeight * heightScale;
    const ticks = [0, 2, 4, 6, 8, 10, 12];

    const grid = ticks
      .map((tick) => {
        const x = left + tick * pixelsPerMeter;
        return `
          <line class="grid-line" x1="${x}" y1="45" x2="${x}" y2="${floor + 5}"></line>
          <text x="${x}" y="403" text-anchor="middle">${tick} m</text>
        `;
      })
      .join("");

    $("size-chart").innerHTML = `
      ${grid}
      <text class="diagram-title" x="${left}" y="26">ESTIMATED WINGSPAN - ${species.wingspanText}</text>
      <path class="wing" d="M ${left} 91 L ${bodyCenter - 17} 77 L ${bodyCenter} 64 L ${bodyCenter + 17} 77 L ${wingRight} 91 L ${bodyCenter + 20} 100 L ${bodyCenter} 88 L ${bodyCenter - 20} 100 Z"></path>
      <line class="baseline" x1="${left}" y1="${floor}" x2="${left + spanWidth}" y2="${floor}"></line>
      <text class="diagram-title" x="${left}" y="137">STANDING REACH - POSE DEPENDENT</text>
      <g>
        <line class="height-guide" x1="90" y1="${humanTop}" x2="196" y2="${humanTop}"></line>
        <line class="height-cap height-human" x1="105" y1="${humanTop}" x2="181" y2="${humanTop}"></line>
        <line class="height-human" x1="143" y1="${humanTop}" x2="143" y2="${floor}" stroke-width="2"></line>
        <circle class="human" cx="143" cy="${floor - 18}" r="5"></circle>
        <text class="height-value" x="143" y="${humanTop - 10}" text-anchor="middle">${humanHeight} m</text>
      </g>
      <text x="143" y="${floor + 21}" text-anchor="middle">adult human</text>
      <g>
        <line class="height-guide" x1="252" y1="${giraffeTop}" x2="358" y2="${giraffeTop}"></line>
        <line class="height-cap height-giraffe" x1="267" y1="${giraffeTop}" x2="343" y2="${giraffeTop}"></line>
        <line class="height-giraffe" x1="305" y1="${giraffeTop}" x2="305" y2="${floor}" stroke-width="2"></line>
        <path class="giraffe" d="M299 ${floor - 23} L311 ${floor - 23} L314 ${floor - 13} L296 ${floor - 13} Z"></path>
        <text class="height-value" x="305" y="${giraffeTop - 10}" text-anchor="middle">${giraffeHeight} m</text>
      </g>
      <text x="305" y="${floor + 21}" text-anchor="middle">giraffe</text>
      <g>
        <line class="height-guide" x1="425" y1="${animalTop}" x2="581" y2="${animalTop}"></line>
        <line class="height-cap height-pterosaur" x1="439" y1="${animalTop}" x2="567" y2="${animalTop}"></line>
        <line class="height-pterosaur" x1="503" y1="${animalTop}" x2="503" y2="${floor}" stroke-width="2"></line>
        <path class="pterosaur" d="M465 ${floor - 23} L503 ${floor - 46} L541 ${floor - 23} L509 ${floor - 29} L503 ${floor - 20} L497 ${floor - 29} Z"></path>
        <text class="height-value" x="503" y="${animalTop - 10}" text-anchor="middle">${species.height.toFixed(1)} m</text>
      </g>
      <text x="503" y="${floor + 21}" text-anchor="middle">${species.name} model</text>
    `;
  }

  function renderAnatomy() {
    $("hotspot-layer").innerHTML = data.anatomy
      .map(
        (feature) => `
          <button
            type="button"
            class="hotspot"
            data-value="${feature.id}"
            style="left: ${feature.x}%; top: ${feature.y}%"
            aria-pressed="${feature.id === state.anatomy}"
            aria-label="View ${feature.label} detail"
          >${feature.label}</button>
        `
      )
      .join("");

    const feature = data.anatomy.find((entry) => entry.id === state.anatomy);
    $("anatomy-detail").innerHTML = `
      ${confidenceLabel(feature.confidence)}
      <h3>${feature.heading}</h3>
      <p>${feature.body}</p>
      <div class="evidence-note">
        <strong>Evidence</strong>
        <span>${feature.evidence}</span>
      </div>
      <div class="evidence-note">
        <strong>Limit</strong>
        <span>${feature.uncertainty}</span>
      </div>
    `;

    $("hotspot-layer").querySelectorAll("button").forEach((control) => {
      control.addEventListener("click", () => {
        state.anatomy = control.dataset.value;
        renderAnatomy();
      });
    });
  }

  function renderLaunch() {
    $("launch-model-switch").innerHTML = data.launchModels
      .map((model) =>
        button(
          model.label,
          model.id === state.launchModel,
          "choice-button",
          model.id
        )
      )
      .join("");

    $("phase-switch").innerHTML = data.launchPhases
      .map((phase) =>
        button(
          phase.name,
          phase.id === state.launchPhase,
          "phase-button",
          phase.id
        )
      )
      .join("");

    const phase = data.launchPhases.find((entry) => entry.id === state.launchPhase);
    const model = data.launchModels.find((entry) => entry.id === state.launchModel);
    const phaseIndex = data.launchPhases.findIndex((entry) => entry.id === state.launchPhase);
    $("phase-highlight").style.transform = `translateX(${phaseIndex * 100}%)`;
    $("launch-copy").innerHTML = `
      ${confidenceLabel(model.confidence)}
      <div>
        <h4>${model.title}: ${phase.title}</h4>
        <p>${model.body} ${phase.body}</p>
      </div>
    `;

    $("launch-model-switch").querySelectorAll("button").forEach((control) => {
      control.addEventListener("click", () => {
        state.launchModel = control.dataset.value;
        renderLaunch();
      });
    });
    $("phase-switch").querySelectorAll("button").forEach((control) => {
      control.addEventListener("click", () => {
        state.launchPhase = control.dataset.value;
        renderLaunch();
      });
    });
  }

  function renderFeeding() {
    $("feeding-switch").innerHTML = data.feedingModels
      .map((model) =>
        button(model.label, model.id === state.feeding, "feeding-button", model.id)
      )
      .join("");

    const model = data.feedingModels.find((entry) => entry.id === state.feeding);
    $("feeding-copy").innerHTML = `
      ${confidenceLabel(model.confidence)}
      <h4>${model.heading}</h4>
      <p>${model.body}</p>
      <p class="caution">${model.caution}</p>
    `;

    $("feeding-switch").querySelectorAll("button").forEach((control) => {
      control.addEventListener("click", () => {
        state.feeding = control.dataset.value;
        renderFeeding();
      });
    });
  }

  function renderHabitat() {
    $("habitat-facts").innerHTML = data.habitatFacts
      .map(
        (fact) => `
          <div class="habitat-fact">
            <span>${fact.label}</span>
            <strong>${fact.value}</strong>
          </div>
        `
      )
      .join("");
  }

  function renderEvidence() {
    const filters = [
      { id: "all", label: "All entries" },
      ...data.confidenceKey.map((entry) => ({ id: entry.id, label: entry.label }))
    ];
    $("evidence-filter").innerHTML = filters
      .map((filter) =>
        button(
          filter.label,
          filter.id === state.evidence,
          "filter-button",
          filter.id
        )
      )
      .join("");

    const entries =
      state.evidence === "all"
        ? data.evidence
        : data.evidence.filter((entry) => entry.type === state.evidence);
    $("evidence-list").innerHTML = entries
      .map(
        (entry) => `
          <article class="evidence-entry">
            <div>
              ${confidenceLabel(entry.type)}
              <p class="entry-type">${entry.label}</p>
            </div>
            <div>
              <h3>${entry.title}</h3>
              <p>${entry.text}</p>
              <cite>${entry.source}</cite>
            </div>
          </article>
        `
      )
      .join("");

    $("evidence-filter").querySelectorAll("button").forEach((control) => {
      control.addEventListener("click", () => {
        state.evidence = control.dataset.value;
        renderEvidence();
      });
    });
  }

  function renderTimeline() {
    $("timeline").innerHTML = data.discoveryTimeline
      .map(
        (entry) => `
          <article class="timeline-item">
            <time>${entry.year}</time>
            <h4>${entry.title}</h4>
            <p>${entry.body}</p>
          </article>
        `
      )
      .join("");
  }

  function renderTree() {
    $("tree-switch").innerHTML = data.phylogenies
      .map((tree) =>
        button(tree.label, tree.id === state.tree, "choice-button", tree.id)
      )
      .join("");

    const tree = data.phylogenies.find((entry) => entry.id === state.tree);
    $("tree-copy").innerHTML = `
      <h3>${tree.title}</h3>
      <p>${tree.statement}</p>
      <cite>${tree.source}</cite>
    `;
    $("tree-diagram").innerHTML = tree.branches
      .map(
        (branch) => `
          <div class="tree-branch">
            <span class="branch-parent">${branch.name}</span>
            <div class="branch-children">
              ${branch.children.map((child) => `<span>${child}</span>`).join("")}
            </div>
          </div>
        `
      )
      .join("");

    $("tree-switch").querySelectorAll("button").forEach((control) => {
      control.addEventListener("click", () => {
        state.tree = control.dataset.value;
        renderTree();
      });
    });
  }

  function renderQuestions() {
    $("questions").innerHTML = data.questions
      .map(
        (entry, index) => `
          <article class="question">
            <button
              type="button"
              data-value="${index}"
              aria-expanded="${state.openQuestion === index}"
              aria-controls="answer-${index}"
            >${entry.question}</button>
            ${
              state.openQuestion === index
                ? `<p class="answer" id="answer-${index}">${entry.answer}</p>`
                : ""
            }
          </article>
        `
      )
      .join("");

    $("questions").querySelectorAll("button").forEach((control) => {
      control.addEventListener("click", () => {
        const index = Number(control.dataset.value);
        state.openQuestion = state.openQuestion === index ? -1 : index;
        renderQuestions();
      });
    });
  }

  function renderSources() {
    $("updated-date").textContent = data.updated;
    $("source-list").innerHTML = data.sources
      .map(
        (source, index) => `
          <li>
            <span class="source-index">${String(index + 1).padStart(2, "0")}</span>
            <span class="source-citation">${source.citation}</span>
            <span class="source-role">${source.role}</span>
            <a class="source-link" href="${source.href}" target="_blank" rel="noreferrer">Open source</a>
          </li>
        `
      )
      .join("");
  }

  renderHero();
  renderSpecies();
  renderAnatomy();
  renderLaunch();
  renderFeeding();
  renderHabitat();
  renderEvidence();
  renderTimeline();
  renderTree();
  renderQuestions();
  renderSources();
})();
