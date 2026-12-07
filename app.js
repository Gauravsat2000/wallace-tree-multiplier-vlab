(() => {
  "use strict";

  // =========================================================================
  // 1. TAB NAVIGATION
  // =========================================================================
  const navTabs = document.querySelectorAll(".nav-tab");
  const tabPanels = document.querySelectorAll(".tab-panel");

  function switchTab(tabId) {
    navTabs.forEach((btn) => {
      const isMatch = btn.dataset.tab === tabId;
      btn.classList.toggle("active", isMatch);
      btn.setAttribute("aria-selected", String(isMatch));
    });
    tabPanels.forEach((panel) => {
      panel.classList.toggle("active", panel.id === `tab-${tabId}`);
    });
  }

  navTabs.forEach((btn) => {
    btn.addEventListener("click", () => switchTab(btn.dataset.tab));
  });

  document.querySelectorAll("[data-goto]").forEach((btn) => {
    btn.addEventListener("click", () => switchTab(btn.dataset.goto));
  });

  // =========================================================================
  // 2. PRE-TEST & POST-TEST QUIZZES (5 QUESTIONS EACH)
  // =========================================================================
  const preTestQuestions = [
    {
      q: "1. In an n × n unsigned binary multiplier, how many partial product bits are generated in total?",
      options: ["n", "2n", "n²", "n(n - 1)"],
      answer: 2,
      explain: "Each of the n bits of multiplier B is ANDed with each of the n bits of multiplicand A, producing n × n = n² partial product bits."
    },
    {
      q: "2. What is the primary bottleneck in a sequential shift-and-add multiplier?",
      options: [
        "Generating partial products requires n² clock cycles",
        "Each of the n steps performs a carry-propagate addition across n bits",
        "It cannot multiply unsigned numbers",
        "It requires a 3:2 counter for every bit"
      ],
      answer: 1,
      explain: "Sequential shift-and-add executes n cycles, and each cycle can incur a full n-bit carry propagation delay."
    },
    {
      q: "3. A 3:2 counter (Full Adder) in a Carry-Save Adder takes 3 bits of weight 2^k and produces:",
      options: [
        "1 Sum bit at 2^k and 1 Carry bit at 2^(k+1)",
        "2 Sum bits at 2^k",
        "1 Sum bit at 2^(k+1) and 1 Carry bit at 2^k",
        "3 bits at weight 2^(k+1)"
      ],
      answer: 0,
      explain: "A 3:2 counter compresses 3 equal-weight bits into a Sum at the same weight 2^k and a Carry at the next higher weight 2^(k+1)."
    },
    {
      q: "4. Why is a Carry-Save Adder (CSA) faster than a Ripple-Carry Adder for adding three operands?",
      options: [
        "It uses fewer transistors per bit",
        "Carries are not propagated horizontally within the same stage",
        "It eliminates the need for a final Carry-Propagate Adder",
        "It operates only on 4-bit numbers"
      ],
      answer: 1,
      explain: "In a CSA, each full adder operates independently in parallel; carries are saved into a separate vector instead of rippling across columns."
    },
    {
      q: "5. At what point does the Wallace Tree CSA reduction phase stop?",
      options: [
        "When only 1 row of bits remains",
        "When every column has at most 2 bits (two rows remaining)",
        "After exactly n levels",
        "When all carry bits become zero"
      ],
      answer: 1,
      explain: "Wallace tree reduction stops when the matrix height is reduced to at most 2 rows, which are then summed by a final Carry-Propagate Adder."
    }
  ];

  const postTestQuestions = [
    {
      q: "1. Roughly by what factor does each Wallace Tree level reduce the number of partial-product rows?",
      options: ["2 : 1", "3 : 2", "4 : 1", "n : 1"],
      answer: 1,
      explain: "Because 3:2 counters turn 3 bits into 2 bits (1 Sum + 1 Carry), the matrix height shrinks by a factor of ~3/2 per level, giving O(log n) levels."
    },
    {
      q: "2. How many CSA reduction levels are required for an 8 × 8 Wallace Tree multiplier?",
      options: ["2 levels", "4 levels", "7 levels", "8 levels"],
      answer: 1,
      explain: "An 8-row matrix reduces as 8 → 6 → 4 → 3 → 2, taking 4 parallel CSA reduction levels."
    },
    {
      q: "3. In a Wallace Tree, when is a 2:2 counter (Half Adder) used in a column during reduction?",
      options: [
        "Whenever a column has exactly 3 bits",
        "When 2 bits remain in a column that needs compression (e.g., remainder 2 alongside FAs or incoming carries)",
        "Only in column 0",
        "Never; Wallace trees only use Full Adders"
      ],
      answer: 1,
      explain: "A 2:2 Half Adder compresses 2 remaining bits in a column into 1 Sum and 1 Carry-out when that column must be reduced."
    },
    {
      q: "4. Which multiplier architecture has the lowest asymptotic reduction-stage delay for large n?",
      options: [
        "Sequential Shift-and-Add — O(n²)",
        "Array Multiplier — O(n)",
        "Wallace Tree Multiplier — O(log n) CSA levels",
        "All three have identical delay"
      ],
      answer: 2,
      explain: "Wallace Tree compresses partial products in O(log_{3/2} n) CSA levels, whereas Array and Shift-and-Add scale linearly or quadratically."
    },
    {
      q: "5. What is the role of the final Carry-Propagate Adder (CPA) in a Wallace Tree multiplier?",
      options: [
        "To generate the initial partial products",
        "To add the final two compressed rows (Sum and Carry) into the single 2n-bit product",
        "To replace all 3:2 counters",
        "To shift the multiplier right by 1 bit"
      ],
      answer: 1,
      explain: "After the Wallace tree reduces n rows down to 2 rows, a single 2n-bit CPA combines them into the final binary product."
    }
  ];

  function renderQuiz(containerId, questions, prefix) {
    const container = document.getElementById(containerId);
    container.innerHTML = "";
    questions.forEach((item, idx) => {
      const qDiv = document.createElement("div");
      qDiv.className = "quiz-question";
      qDiv.id = `${prefix}-q-${idx}`;

      const title = document.createElement("div");
      title.className = "quiz-q-title";
      title.textContent = item.q;
      qDiv.appendChild(title);

      const optsDiv = document.createElement("div");
      optsDiv.className = "quiz-options";

      item.options.forEach((optText, oIdx) => {
        const label = document.createElement("label");
        label.className = "quiz-option";
        const radio = document.createElement("input");
        radio.type = "radio";
        radio.name = `${prefix}-q-${idx}`;
        radio.value = String(oIdx);
        label.appendChild(radio);
        label.appendChild(document.createTextNode(optText));
        optsDiv.appendChild(label);
      });

      const fb = document.createElement("div");
      fb.className = "quiz-feedback hidden";
      fb.id = `${prefix}-fb-${idx}`;
      qDiv.appendChild(optsDiv);
      qDiv.appendChild(fb);
      container.appendChild(qDiv);
    });
  }

  function gradeQuiz(questions, prefix, scoreBadgeId) {
    let score = 0;
    questions.forEach((item, idx) => {
      const qDiv = document.getElementById(`${prefix}-q-${idx}`);
      const fb = document.getElementById(`${prefix}-fb-${idx}`);
      const selected = document.querySelector(`input[name="${prefix}-q-${idx}"]:checked`);
      qDiv.classList.remove("correct", "incorrect");
      fb.classList.remove("hidden");

      if (selected && Number(selected.value) === item.answer) {
        score++;
        qDiv.classList.add("correct");
        fb.textContent = `✓ Correct! ${item.explain}`;
      } else {
        qDiv.classList.add("incorrect");
        fb.textContent = `✗ Incorrect. Correct answer: "${item.options[item.answer]}". ${item.explain}`;
      }
    });

    const badge = document.getElementById(scoreBadgeId);
    badge.textContent = `Score: ${score} / ${questions.length}`;
    badge.classList.remove("hidden");
  }

  function resetQuiz(containerId, questions, prefix, scoreBadgeId) {
    renderQuiz(containerId, questions, prefix);
    document.getElementById(scoreBadgeId).classList.add("hidden");
  }

  renderQuiz("pretest-container", preTestQuestions, "pre");
  renderQuiz("posttest-container", postTestQuestions, "post");

  document.getElementById("submit-pretest").addEventListener("click", () =>
    gradeQuiz(preTestQuestions, "pre", "pretest-score-badge")
  );
  document.getElementById("reset-pretest").addEventListener("click", () =>
    resetQuiz("pretest-container", preTestQuestions, "pre", "pretest-score-badge")
  );
  document.getElementById("submit-posttest").addEventListener("click", () =>
    gradeQuiz(postTestQuestions, "post", "posttest-score-badge")
  );
  document.getElementById("reset-posttest").addEventListener("click", () =>
    resetQuiz("posttest-container", postTestQuestions, "post", "posttest-score-badge")
  );

  // =========================================================================
  // 3. WALLACE TREE SIMULATION ENGINE
  // =========================================================================
  const PRESETS = [
    { n: 4, a: 13, b: 11 },   // 143
    { n: 6, a: 45, b: 37 },   // 1665
    { n: 8, a: 213, b: 179 }  // 38127
  ];

  const bitWidthEl = document.getElementById("bit-width");
  const aDecEl = document.getElementById("input-a-dec");
  const aBinEl = document.getElementById("input-a-bin");
  const bDecEl = document.getElementById("input-b-dec");
  const bBinEl = document.getElementById("input-b-bin");
  const errorEl = document.getElementById("input-error");

  const btnInit = document.getElementById("btn-init");
  const btnPrev = document.getElementById("btn-prev");
  const btnNext = document.getElementById("btn-next");
  const btnRunAll = document.getElementById("btn-run-all");
  const btnReset = document.getElementById("btn-reset");

  const stageLabelEl = document.getElementById("stage-label");
  const dotInspectorEl = document.getElementById("dot-inspector");
  const levelsContainerEl = document.getElementById("levels-container");
  const cpaCardEl = document.getElementById("cpa-card");
  const cpaVisualEl = document.getElementById("cpa-visual");
  const productSummaryEl = document.getElementById("product-summary");
  const verifyBadgeEl = document.getElementById("verify-badge");

  let simState = null;
  let currentStep = 0; // 0 = Level 0 only; levels.length = all levels + CPA

  function showError(msg) {
    errorEl.textContent = msg;
    errorEl.classList.remove("hidden");
  }

  function clearError() {
    errorEl.classList.add("hidden");
  }

  function padBin(val, width) {
    return (val >>> 0).toString(2).padStart(width, "0").slice(-width);
  }

  function syncFromDec(decEl, binEl, n) {
    const maxVal = (1 << n) - 1;
    let v = parseInt(decEl.value, 10);
    if (isNaN(v)) return;
    if (v < 0) v = 0;
    if (v > maxVal) v = maxVal;
    decEl.value = v;
    binEl.value = padBin(v, n);
    clearError();
  }

  function syncFromBin(binEl, decEl, n) {
    const clean = binEl.value.replace(/[^01]/g, "").slice(0, n);
    binEl.value = clean;
    if (clean.length > 0) {
      decEl.value = parseInt(clean, 2);
      clearError();
    }
  }

  bitWidthEl.addEventListener("change", () => {
    const n = parseInt(bitWidthEl.value, 10);
    const maxVal = (1 << n) - 1;
    aDecEl.max = maxVal;
    bDecEl.max = maxVal;
    aBinEl.maxLength = n;
    bBinEl.maxLength = n;
    syncFromDec(aDecEl, aBinEl, n);
    syncFromDec(bDecEl, bBinEl, n);
    initializeSimulation();
  });

  aDecEl.addEventListener("input", () => syncFromDec(aDecEl, aBinEl, parseInt(bitWidthEl.value, 10)));
  bDecEl.addEventListener("input", () => syncFromDec(bDecEl, bBinEl, parseInt(bitWidthEl.value, 10)));
  aBinEl.addEventListener("input", () => syncFromBin(aBinEl, aDecEl, parseInt(bitWidthEl.value, 10)));
  bBinEl.addEventListener("input", () => syncFromBin(bBinEl, bDecEl, parseInt(bitWidthEl.value, 10)));

  document.querySelectorAll("[data-preset]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const p = PRESETS[Number(btn.dataset.preset)];
      bitWidthEl.value = String(p.n);
      const maxVal = (1 << p.n) - 1;
      aDecEl.max = maxVal;
      bDecEl.max = maxVal;
      aBinEl.maxLength = p.n;
      bBinEl.maxLength = p.n;
      aDecEl.value = p.a;
      bDecEl.value = p.b;
      aBinEl.value = padBin(p.a, p.n);
      bBinEl.value = padBin(p.b, p.n);
      clearError();
      initializeSimulation();
    });
  });

  /**
   * Computes all Wallace Tree reduction levels and final CPA for n-bit A * B.
   */
  function computeWallaceTree(n, aVal, bVal) {
    const totalCols = 2 * n;
    const aBits = [];
    const bBits = [];
    for (let i = 0; i < n; i++) {
      aBits.push((aVal >> i) & 1);
      bBits.push((bVal >> i) & 1);
    }

    // Level 0: Partial product matrix
    let cols = Array.from({ length: totalCols }, () => []);
    for (let j = 0; j < n; j++) {
      for (let i = 0; i < n; i++) {
        const bit = aBits[i] & bBits[j];
        cols[i + j].push({
          val: bit,
          kind: "pp",
          info: `a${i}·b${j} = ${aBits[i]}·${bBits[j]} = ${bit} (col ${i + j})`
        });
      }
    }

    const levels = [];
    let totalFA = 0;
    let totalHA = 0;

    // Helper: check if any column has > 2 dots
    const needsReduction = (cArr) => cArr.some((col) => col.length > 2);

    while (needsReduction(cols)) {
      const nextCols = Array.from({ length: totalCols }, () => []);
      const levelOps = []; // Per-column grouping for visualization
      let levelFA = 0;
      let levelHA = 0;
      let carriesInFromPrev = 0;

      for (let k = 0; k < totalCols; k++) {
        const colDots = cols[k];
        const h = colDots.length;
        const groups = [];
        let idx = 0;

        const numFA = Math.floor(h / 3);
        const rem = h % 3;
        // Use HA if 2 dots remain and either this column had >=3 dots or a carry arrives from k-1
        const useHA = rem === 2 && (numFA > 0 || carriesInFromPrev > 0);
        let carriesOut = 0;

        // 3:2 Full Adders
        for (let f = 0; f < numFA; f++) {
          const d0 = colDots[idx++];
          const d1 = colDots[idx++];
          const d2 = colDots[idx++];
          const sum = d0.val ^ d1.val ^ d2.val;
          const carry = (d0.val & d1.val) | (d1.val & d2.val) | (d0.val & d2.val);

          groups.push({ type: "fa", dots: [d0, d1, d2] });
          nextCols[k].push({
            val: sum,
            kind: "fa",
            info: `3:2 FA Sum in col ${k}: ${d0.val}⊕${d1.val}⊕${d2.val} = ${sum}`
          });
          if (k + 1 < totalCols) {
            nextCols[k + 1].push({
              val: carry,
              kind: "carry",
              info: `3:2 FA Carry from col ${k} → col ${k + 1}: ${carry}`
            });
          }
          levelFA++;
          carriesOut++;
        }

        // 2:2 Half Adder
        if (useHA) {
          const d0 = colDots[idx++];
          const d1 = colDots[idx++];
          const sum = d0.val ^ d1.val;
          const carry = d0.val & d1.val;

          groups.push({ type: "ha", dots: [d0, d1] });
          nextCols[k].push({
            val: sum,
            kind: "ha",
            info: `2:2 HA Sum in col ${k}: ${d0.val}⊕${d1.val} = ${sum}`
          });
          if (k + 1 < totalCols) {
            nextCols[k + 1].push({
              val: carry,
              kind: "carry",
              info: `2:2 HA Carry from col ${k} → col ${k + 1}: ${carry}`
            });
          }
          levelHA++;
          carriesOut++;
        }

        // Pass-through wires
        while (idx < h) {
          const d = colDots[idx++];
          groups.push({ type: "wire", dots: [d] });
          nextCols[k].push({
            val: d.val,
            kind: "wire",
            info: `Wire pass-through in col ${k}: ${d.val}`
          });
        }

        levelOps.push({
          col: k,
          groups,
          fa: numFA,
          ha: useHA ? 1 : 0
        });

        carriesInFromPrev = carriesOut;
      }

      totalFA += levelFA;
      totalHA += levelHA;

      levels.push({
        levelIndex: levels.length,
        colsBefore: cols,
        ops: levelOps,
        faCount: levelFA,
        haCount: levelHA
      });

      cols = nextCols;
    }

    // Final unreduced 2-row matrix
    const finalRows = {
      rowA: new Array(totalCols).fill(0),
      rowB: new Array(totalCols).fill(0),
      cpaCarryIn: new Array(totalCols).fill(0),
      productBits: new Array(totalCols).fill(0),
      finalCols: cols
    };

    for (let k = 0; k < totalCols; k++) {
      finalRows.rowA[k] = cols[k][0] ? cols[k][0].val : 0;
      finalRows.rowB[k] = cols[k][1] ? cols[k][1].val : 0;
    }

    // Carry-Propagate Adder
    let c = 0;
    for (let k = 0; k < totalCols; k++) {
      finalRows.cpaCarryIn[k] = c;
      const a = finalRows.rowA[k];
      const b = finalRows.rowB[k];
      finalRows.productBits[k] = a ^ b ^ c;
      c = (a & b) | (b & c) | (a & c);
    }

    const productBin = finalRows.productBits.slice().reverse().join("");
    const productDec = parseInt(productBin, 2);

    return {
      n,
      aVal,
      bVal,
      totalCols,
      levels,
      finalCols: cols,
      finalRows,
      totalFA,
      totalHA,
      productBin,
      productDec,
      expectedDec: aVal * bVal
    };
  }

  // =========================================================================
  // 4. RENDERING DOT DIAGRAMS, CPA, STATS & COMPARISON
  // =========================================================================
  function createDotEl(dotObj, kindOverride) {
    const el = document.createElement("div");
    const kind = kindOverride || dotObj.kind || "pp";
    el.className = `dot dot-${kind} ${dotObj.val === 1 ? "val-1" : "val-0"}`;
    el.textContent = String(dotObj.val);
    el.title = dotObj.info;
    el.addEventListener("mouseenter", () => {
      dotInspectorEl.textContent = dotObj.info;
    });
    return el;
  }

  function renderLevelCard(title, cols, ops, badgeMeta, isActive) {
    const card = document.createElement("div");
    card.className = `level-card ${isActive ? "active-level" : ""}`;

    const header = document.createElement("div");
    header.className = "level-header";
    const titleDiv = document.createElement("div");
    titleDiv.className = "level-title";
    titleDiv.textContent = title;
    header.appendChild(titleDiv);

    const metaDiv = document.createElement("div");
    metaDiv.className = "level-meta";
    badgeMeta.forEach((m) => {
      const span = document.createElement("span");
      span.className = `pill ${m.cls || ""}`;
      span.textContent = m.text;
      metaDiv.appendChild(span);
    });
    header.appendChild(metaDiv);
    card.appendChild(header);

    const scroll = document.createElement("div");
    scroll.className = "dot-matrix-scroll";
    const grid = document.createElement("div");
    grid.className = "dot-matrix-grid";

    for (let k = 0; k < cols.length; k++) {
      const colDiv = document.createElement("div");
      colDiv.className = "bit-col";

      const colHead = document.createElement("div");
      colHead.className = "col-header";
      colHead.textContent = `2^${k}`;
      colDiv.appendChild(colHead);

      const dotsWrap = document.createElement("div");
      dotsWrap.className = "col-dots";

      if (ops && ops[k]) {
        ops[k].groups.forEach((grp) => {
          const grpDiv = document.createElement("div");
          grpDiv.className = `col-group group-${grp.type}`;
          grp.dots.forEach((d) => {
            const override = grp.type === "fa" ? "fa" : grp.type === "ha" ? "ha" : d.kind;
            grpDiv.appendChild(createDotEl(d, override));
          });
          dotsWrap.appendChild(grpDiv);
        });
      } else {
        cols[k].forEach((d) => {
          dotsWrap.appendChild(createDotEl(d));
        });
      }

      colDiv.appendChild(dotsWrap);

      if (ops && ops[k] && (ops[k].fa > 0 || ops[k].ha > 0)) {
        const opLbl = document.createElement("div");
        opLbl.className = "col-ops";
        const parts = [];
        if (ops[k].fa > 0) parts.push(`${ops[k].fa} FA`);
        if (ops[k].ha > 0) parts.push(`${ops[k].ha} HA`);
        opLbl.textContent = parts.join("+");
        colDiv.appendChild(opLbl);
      }

      grid.appendChild(colDiv);
    }

    scroll.appendChild(grid);
    card.appendChild(scroll);
    return card;
  }

  function renderCPA(sim) {
    const { totalCols, finalRows, productBin, productDec, expectedDec, aVal, bVal, n } = sim;
    let html = `<div class="table-wrap"><table class="cpa-table"><thead><tr><th>Bit Weight</th>`;
    for (let k = totalCols - 1; k >= 0; k--) {
      html += `<th>2<sup>${k}</sup></th>`;
    }
    html += `</tr></thead><tbody>`;

    // Row A
    html += `<tr><td class="cpa-row-label">Row 1 (Sum)</td>`;
    for (let k = totalCols - 1; k >= 0; k--) {
      html += `<td>${finalRows.rowA[k]}</td>`;
    }
    html += `</tr>`;

    // Row B
    html += `<tr><td class="cpa-row-label">Row 2 (Carry)</td>`;
    for (let k = totalCols - 1; k >= 0; k--) {
      html += `<td>${finalRows.rowB[k]}</td>`;
    }
    html += `</tr>`;

    // CPA Carry-in
    html += `<tr><td class="cpa-row-label">CPA Carry-in</td>`;
    for (let k = totalCols - 1; k >= 0; k--) {
      html += `<td>${finalRows.cpaCarryIn[k]}</td>`;
    }
    html += `</tr>`;

    // Product
    html += `<tr><td class="cpa-row-label">Final Product</td>`;
    for (let k = totalCols - 1; k >= 0; k--) {
      html += `<td class="cpa-result-cell">${finalRows.productBits[k]}</td>`;
    }
    html += `</tr></tbody></table></div>`;

    cpaVisualEl.innerHTML = html;

    const match = productDec === expectedDec;
    verifyBadgeEl.textContent = match ? "Verified ✓" : "Mismatch ✗";
    verifyBadgeEl.style.background = match ? "var(--success-soft)" : "var(--danger-soft)";
    verifyBadgeEl.style.color = match ? "var(--success)" : "var(--danger)";

    productSummaryEl.innerHTML = `
      <div><strong>A:</strong> ${aVal} (${padBin(aVal, n)}<sub>2</sub>)</div>
      <div><strong>B:</strong> ${bVal} (${padBin(bVal, n)}<sub>2</sub>)</div>
      <div><strong>Wallace Product:</strong> ${productDec} (${productBin}<sub>2</sub>)</div>
      <div><strong>Expected (A &times; B):</strong> ${expectedDec}</div>
    `;
  }

  function renderStatsAndComparison(sim) {
    const n = sim.n;
    const L = sim.levels.length;
    document.getElementById("stat-n").textContent = String(n);
    document.getElementById("comp-n").textContent = String(n);
    document.getElementById("stat-levels").textContent = String(L);
    document.getElementById("stat-fa").textContent = String(sim.totalFA);
    document.getElementById("stat-ha").textContent = String(sim.totalHA);
    document.getElementById("stat-cpa").textContent = String(2 * n);

    // Delay model in T_FA units:
    // Sequential Shift-and-Add: n cycles, each n-bit ripple add => n * n T_FA
    // Array Multiplier: (2n - 2) T_FA
    // Wallace Tree (with ripple CPA): L + (2n - 1) T_FA; (with CLA CPA): L + ceil(log2(2n)) T_FA
    const seqDelay = n * n;
    const arrDelay = 2 * n - 2;
    const walRippleDelay = L + (2 * n - 1);
    const walFastDelay = L + Math.ceil(Math.log2(2 * n));

    const rows = [
      {
        name: "Sequential Shift-and-Add",
        stages: `${n} cycles (n-bit add/shift)`,
        delay: seqDelay,
        speedup: "1.00×",
        cls: "bar-seq"
      },
      {
        name: "Array Multiplier",
        stages: `${n - 1} CSA rows + ripple`,
        delay: arrDelay,
        speedup: `${(seqDelay / arrDelay).toFixed(2)}×`,
        cls: "bar-arr"
      },
      {
        name: "Wallace Tree (Ripple CPA)",
        stages: `${L} CSA levels + ${2 * n}b CPA`,
        delay: walRippleDelay,
        speedup: `${(seqDelay / walRippleDelay).toFixed(2)}×`,
        cls: "bar-wal",
        highlight: true
      },
      {
        name: "Wallace Tree (Fast CLA CPA)",
        stages: `${L} CSA levels + log₂(2n) CPA`,
        delay: walFastDelay,
        speedup: `${(seqDelay / walFastDelay).toFixed(2)}×`,
        cls: "bar-wal",
        highlight: true
      }
    ];

    const tbody = document.getElementById("comparison-tbody");
    tbody.innerHTML = rows
      .map(
        (r) => `
      <tr class="${r.highlight ? "highlight-row" : ""}">
        <td><strong>${r.name}</strong></td>
        <td>${r.stages}</td>
        <td><strong>${r.delay}</strong> <em>T</em><sub>FA</sub></td>
        <td>${r.speedup}</td>
      </tr>`
      )
      .join("");

    const chartEl = document.getElementById("delay-chart");
    chartEl.innerHTML = rows
      .map((r) => {
        const pct = Math.max(8, Math.round((r.delay / seqDelay) * 100));
        return `
        <div class="bar-row">
          <span>${r.name.replace(" (Ripple CPA)", " (Ripple)").replace(" (Fast CLA CPA)", " (Fast CPA)")}</span>
          <div class="bar-track"><div class="bar-fill ${r.cls}" style="width:${pct}%"></div></div>
          <strong>${r.delay} T<sub>FA</sub></strong>
        </div>`;
      })
      .join("");
  }

  function renderSimulationView() {
    if (!simState) return;
    levelsContainerEl.innerHTML = "";
    const L = simState.levels.length;

    // Show levels 0 .. min(currentStep, L)
    const maxVisible = Math.min(currentStep, L);
    for (let i = 0; i <= maxVisible; i++) {
      if (i < L) {
        const lvl = simState.levels[i];
        const isActive = i === currentStep && currentStep < L;
        const meta = [
          { text: `Max Height: ${Math.max(...lvl.colsBefore.map((c) => c.length))}` },
          { text: `3:2 FAs: ${lvl.faCount}`, cls: "pill-fa" },
          { text: `2:2 HAs: ${lvl.haCount}`, cls: "pill-ha" }
        ];
        const title =
          i === 0
            ? `Level 0: Partial-Product Matrix (${simState.n}×${simState.n}) → Reduction 1`
            : `Level ${i}: Compressed Matrix → Reduction ${i + 1}`;
        levelsContainerEl.appendChild(renderLevelCard(title, lvl.colsBefore, lvl.ops, meta, isActive));
      } else {
        // Final 2-row compressed matrix before CPA
        const isActive = currentStep === L;
        const meta = [
          { text: `Max Height: ${Math.max(...simState.finalCols.map((c) => c.length))} (≤ 2)` },
          { text: "Ready for Final CPA", cls: "pill-fa" }
        ];
        levelsContainerEl.appendChild(
          renderLevelCard(`Level ${L}: Final Compressed 2-Row Matrix`, simState.finalCols, null, meta, isActive)
        );
      }
    }

    // CPA card appears at step L (final step)
    if (currentStep >= L) {
      cpaCardEl.classList.remove("hidden");
      renderCPA(simState);
      stageLabelEl.textContent = `Completed (${L} CSA Levels + Final CPA)`;
    } else {
      cpaCardEl.classList.add("hidden");
      stageLabelEl.textContent = `Level ${currentStep} of ${L}`;
    }

    btnPrev.disabled = currentStep <= 0;
    btnNext.disabled = currentStep >= L;
  }

  function initializeSimulation() {
    const n = parseInt(bitWidthEl.value, 10);
    const maxVal = (1 << n) - 1;
    const aVal = parseInt(aDecEl.value, 10);
    const bVal = parseInt(bDecEl.value, 10);

    if (isNaN(aVal) || isNaN(bVal) || aVal < 0 || aVal > maxVal || bVal < 0 || bVal > maxVal) {
      showError(`Please enter valid unsigned ${n}-bit integers between 0 and ${maxVal}.`);
      return;
    }

    clearError();
    simState = computeWallaceTree(n, aVal, bVal);
    currentStep = 0;
    renderSimulationView();
    renderStatsAndComparison(simState);
  }

  btnInit.addEventListener("click", initializeSimulation);
  btnNext.addEventListener("click", () => {
    if (simState && currentStep < simState.levels.length) {
      currentStep++;
      renderSimulationView();
    }
  });
  btnPrev.addEventListener("click", () => {
    if (simState && currentStep > 0) {
      currentStep--;
      renderSimulationView();
    }
  });
  btnRunAll.addEventListener("click", () => {
    if (!simState) initializeSimulation();
    if (simState) {
      currentStep = simState.levels.length;
      renderSimulationView();
    }
  });
  btnReset.addEventListener("click", () => {
    currentStep = 0;
    renderSimulationView();
  });

  // Initialize on load with default 13 × 11 (4-bit)
  initializeSimulation();
})();
