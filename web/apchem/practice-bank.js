/**
 * AP Chemistry MP3 — Interactive Practice Problem Bank (PS19–PS26)
 * 48 problems total: 6 per Priority Standard (3 MCQ, 2 Numeric Calc, 1 AP FRQ)
 */
(function () {
  window.APCHEM_PRACTICE_DIAGRAMS = {
    energyProfileExo: `
      <div class="diagram-wrap">
        <svg viewBox="0 0 340 165" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Exothermic Reaction Energy Profile">
          <line x1="42" y1="18" x2="42" y2="140" stroke="#334155" stroke-width="2"/>
          <line x1="42" y1="140" x2="320" y2="140" stroke="#334155" stroke-width="2"/>
          <text x="15" y="82" text-anchor="middle" font-size="10.5" font-weight="700" fill="#334155" transform="rotate(-90 15 82)">Potential Energy</text>
          <text x="180" y="158" text-anchor="middle" font-size="10.5" font-weight="700" fill="#334155">Reaction Progress</text>
          <!-- Curve -->
          <path d="M 55 68 L 105 68 C 132 68, 146 28, 175 28 C 204 28, 222 114, 248 114 L 305 114" fill="none" stroke="#ea580c" stroke-width="3" stroke-linecap="round"/>
          <!-- Dashed reference lines -->
          <line x1="105" y1="68" x2="245" y2="68" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="4 3"/>
          <line x1="175" y1="28" x2="175" y2="68" stroke="#2563eb" stroke-width="1.5" stroke-dasharray="3 2"/>
          <line x1="235" y1="68" x2="235" y2="114" stroke="#16a34a" stroke-width="2"/>
          <polygon points="235,114 231,106 239,106" fill="#16a34a"/>
          <!-- Labels -->
          <text x="78" y="61" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f172a">Reactants</text>
          <text x="276" y="107" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f172a">Products</text>
          <text x="188" y="52" font-size="10" font-weight="700" fill="#2563eb">Ea</text>
          <text x="242" y="95" font-size="10.5" font-weight="800" fill="#16a34a">ΔH</text>
        </svg>
      </div>`,
    beersLawCurve: `
      <div class="diagram-wrap">
        <svg viewBox="0 0 340 165" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Beer-Lambert Law Calibration Curve">
          <line x1="48" y1="18" x2="48" y2="132" stroke="#334155" stroke-width="2"/>
          <line x1="48" y1="132" x2="312" y2="132" stroke="#334155" stroke-width="2"/>
          <text x="16" y="75" text-anchor="middle" font-size="10" font-weight="700" fill="#334155" transform="rotate(-90 16 75)">Absorbance (A)</text>
          <text x="180" y="156" text-anchor="middle" font-size="10" font-weight="700" fill="#334155">Concentration [CoCl₂] (M)</text>
          <!-- Grid & ticks -->
          <line x1="48" y1="104" x2="305" y2="104" stroke="#e2e8f0" stroke-width="1"/>
          <line x1="48" y1="76" x2="305" y2="76" stroke="#e2e8f0" stroke-width="1"/>
          <line x1="48" y1="48" x2="305" y2="48" stroke="#e2e8f0" stroke-width="1"/>
          <line x1="48" y1="20" x2="305" y2="20" stroke="#e2e8f0" stroke-width="1"/>
          <text x="42" y="135" text-anchor="end" font-size="9" fill="#64748b">0.00</text>
          <text x="42" y="107" text-anchor="end" font-size="9" fill="#64748b">0.15</text>
          <text x="42" y="79" text-anchor="end" font-size="9" fill="#64748b">0.30</text>
          <text x="42" y="51" text-anchor="end" font-size="9" fill="#64748b">0.45</text>
          <text x="42" y="23" text-anchor="end" font-size="9" fill="#64748b">0.60</text>
          <text x="48" y="144" text-anchor="middle" font-size="9" fill="#64748b">0</text>
          <text x="110" y="144" text-anchor="middle" font-size="9" fill="#64748b">0.03</text>
          <text x="172" y="144" text-anchor="middle" font-size="9" fill="#64748b">0.06</text>
          <text x="234" y="144" text-anchor="middle" font-size="9" fill="#64748b">0.09</text>
          <text x="296" y="144" text-anchor="middle" font-size="9" fill="#64748b">0.12</text>
          <!-- Linear fit: A = 4.50 * c -->
          <line x1="48" y1="132" x2="296" y2="31.2" stroke="#0d9488" stroke-width="2.5"/>
          <circle cx="110" cy="106.8" r="3.8" fill="#0f766e"/>
          <circle cx="172" cy="81.6" r="3.8" fill="#0f766e"/>
          <circle cx="234" cy="56.4" r="3.8" fill="#0f766e"/>
          <circle cx="296" cy="31.2" r="3.8" fill="#0f766e"/>
          <!-- Unknown marker -->
          <line x1="48" y1="81.6" x2="172" y2="81.6" stroke="#dc2626" stroke-width="1.3" stroke-dasharray="4 3"/>
          <line x1="172" y1="81.6" x2="172" y2="132" stroke="#dc2626" stroke-width="1.3" stroke-dasharray="4 3"/>
          <text x="108" y="76" font-size="9.5" font-weight="700" fill="#dc2626">Unknown A = 0.270</text>
          <text x="242" y="25" font-size="9.5" font-weight="700" fill="#0f766e">Slope = 4.50 M⁻¹</text>
        </svg>
      </div>`
  };

  window.APCHEM_PRACTICE_BANK = [
    // =========================================================================
    // PS19 — ENTHALPY & CALORIMETRY (6 problems: 3 MCQ, 2 Numeric, 1 FRQ)
    // =========================================================================
    {
      id: "ps19-mcq-1",
      psId: "PS19",
      unit: "thermo",
      type: "mcq",
      difficulty: "Core",
      title: "System vs. Surroundings & Thermal Equilibrium",
      prompt: "A hot block of copper (95 °C) is dropped into an insulated calorimeter containing cool water (22 °C). Both reach a final temperature of 29 °C. Which statement best describes the heat transfer?",
      choices: [
        "Cold energy flows from the water to the copper until both have the same specific heat capacity.",
        "Thermal energy transfers via particle collisions from copper to water until both reach the same average kinetic energy (q_copper = −q_water).",
        "q_copper is positive and q_water is negative because copper started at a higher temperature.",
        "The copper loses more heat energy than the water gains because copper has a smaller specific heat."
      ],
      correctIndex: 1,
      hint: "Remember the 1st Law of Thermodynamics (q_sys = −q_surr) and what temperature measures at the molecular level.",
      explanation: "Heat always flows from higher temperature (faster-moving particles) to lower temperature via molecular collisions until thermal equilibrium is reached (same temperature = same average kinetic energy). By conservation of energy, the heat lost by copper equals the heat gained by water: q_copper = −q_water.",
      trap: "Copper loses heat (q_copper < 0) and water gains heat (q_water > 0). Different specific heat capacities cause different ΔT magnitudes, NOT unequal amounts of heat transferred!"
    },
    {
      id: "ps19-mcq-2",
      psId: "PS19",
      unit: "thermo",
      type: "mcq",
      difficulty: "AP Exam",
      title: "Bond Breaking, Bond Forming & Energy Profiles",
      diagram: "energyProfileExo",
      prompt: "Based on the potential energy profile above, which statement is TRUE about the chemical bonds during this reaction?",
      choices: [
        "The reaction is endothermic because breaking reactant bonds releases energy.",
        "The reaction is exothermic, and more energy is absorbed breaking reactant bonds than released forming product bonds.",
        "The reaction is exothermic, and more energy is released forming product bonds than is absorbed breaking reactant bonds.",
        "ΔH is positive because the products are lower in potential energy than the reactants."
      ],
      correctIndex: 2,
      hint: "Use BARF (Break = Absorb, Release = Form) and compare the height of Products vs. Reactants.",
      explanation: "Products are lower in potential energy than reactants, so ΔH = H_products − H_reactants < 0 (exothermic). Breaking reactant bonds ALWAYS absorbs energy (+), and forming product bonds ALWAYS releases energy (−). Because net energy is released, more energy is released forming product bonds than required to break reactant bonds.",
      trap: "Never say 'breaking bonds releases energy' — bond breaking ALWAYS requires an energy input (+)."
    },
    {
      id: "ps19-mcq-3",
      psId: "PS19",
      unit: "thermo",
      type: "mcq",
      difficulty: "AP Exam",
      title: "Hess's Law Reaction Manipulation",
      prompt: "Given the two thermochemical equations:<br/>(1) C(s) + O₂(g) → CO₂(g) &nbsp;&nbsp; ΔH° = −394 kJ<br/>(2) 2 CO(g) + O₂(g) → 2 CO₂(g) &nbsp;&nbsp; ΔH° = −566 kJ<br/><br/>What is ΔH° for the target reaction: <strong>2 C(s) + O₂(g) → 2 CO(g)</strong>?",
      choices: [
        "−960 kJ",
        "−222 kJ",
        "+172 kJ",
        "+222 kJ"
      ],
      correctIndex: 1,
      hint: "Match 2 C(s) on the left by doubling equation (1), and match 2 CO(g) on the right by flipping equation (2).",
      explanation: "Multiply equation (1) by 2: 2 C(s) + 2 O₂(g) → 2 CO₂(g), ΔH = 2(−394) = −788 kJ. Reverse equation (2): 2 CO₂(g) → 2 CO(g) + O₂(g), ΔH = +566 kJ. Adding them cancels 2 CO₂(g) and 1 O₂(g), giving ΔH° = −788 + 566 = −222 kJ.",
      trap: "When you flip an equation, change the sign of ΔH; when you multiply coefficients by 2, multiply ΔH by 2 as well."
    },
    {
      id: "ps19-num-1",
      psId: "PS19",
      unit: "thermo",
      type: "numeric",
      difficulty: "AP Exam",
      title: "Coffee-Cup Calorimetry (Mixed Solutions)",
      prompt: "In a coffee-cup calorimeter, <strong>50.0 mL of 1.00 M HCl</strong> is mixed with <strong>50.0 mL of 1.00 M NaOH</strong>. The temperature increases from <strong>22.0 °C to 28.8 °C</strong>. Assume the density of the combined solution is 1.00 g/mL and c = 4.18 J/(g·°C). Calculate the molar enthalpy of neutralization, <strong>ΔH_rxn</strong>, in <strong>kJ/mol</strong> (include the sign).",
      unitLabel: "kJ/mol",
      answer: -56.85,
      tolerancePct: 2.5,
      absTolerance: 0.4,
      displayAnswer: "−56.8 kJ/mol (or −56.9 kJ/mol)",
      hint: "Use TOTAL mass (50 + 50 = 100 g) for q_surr = mcΔT, flip the sign for q_sys, convert J → kJ, then divide by moles of HCl/NaOH reacted.",
      steps: [
        "Total mass of solution: m = 50.0 mL + 50.0 mL = 100.0 g.",
        "Temperature change: ΔT = 28.8 − 22.0 = +6.8 °C.",
        "Heat gained by solution: q_surr = (100.0 g)(4.18 J/g·°C)(6.8 °C) = +2,842.4 J = +2.842 kJ.",
        "Heat of reaction: q_sys = −q_surr = −2.842 kJ (exothermic).",
        "Moles reacted: 0.0500 L × 1.00 M = 0.0500 mol.",
        "ΔH_rxn = −2.8424 kJ / 0.0500 mol = −56.85 kJ/mol ≈ −56.8 kJ/mol."
      ],
      trap: "The two biggest traps: forgetting to ADD both solution volumes (100 g total) and forgetting the negative sign when temperature rises!"
    },
    {
      id: "ps19-num-2",
      psId: "PS19",
      unit: "thermo",
      type: "numeric",
      difficulty: "Core",
      title: "Standard Enthalpy of Formation (ΔHf°)",
      prompt: "Calculate <strong>ΔH°_rxn</strong> (in kJ/mol_rxn) for the combustion of methane:<br/><strong>CH₄(g) + 2 O₂(g) → CO₂(g) + 2 H₂O(l)</strong><br/>Given ΔHf° (kJ/mol): CH₄(g) = −74.8, CO₂(g) = −393.5, H₂O(l) = −285.8.",
      unitLabel: "kJ/mol_rxn",
      answer: -890.3,
      tolerancePct: 1.5,
      absTolerance: 1.0,
      displayAnswer: "−890.3 kJ/mol_rxn",
      hint: "ΔH°_rxn = ΣΔHf°(products) − ΣΔHf°(reactants). Remember ΔHf° of O₂(g) is 0!",
      steps: [
        "Pure element in standard state: ΔHf°[O₂(g)] = 0 kJ/mol.",
        "Sum of products: (−393.5) + 2(−285.8) = −393.5 − 571.6 = −965.1 kJ.",
        "Sum of reactants: (−74.8) + 2(0) = −74.8 kJ.",
        "ΔH°_rxn = (−965.1) − (−74.8) = −890.3 kJ/mol_rxn."
      ],
      trap: "Watch double negatives! Subtracting −74.8 means ADDING +74.8. And multiply H₂O(l) by its coefficient 2."
    },
    {
      id: "ps19-frq-1",
      psId: "PS19",
      unit: "thermo",
      type: "frq",
      difficulty: "AP Exam",
      title: "Instant Cold Pack Calorimetry (NH₄NO₃)",
      prompt: "A student dissolves <strong>2.00 g of NH₄NO₃(s)</strong> (molar mass = 80.04 g/mol) in <strong>100.0 g of water</strong> inside an insulated calorimeter. The temperature of the solution drops from <strong>24.0 °C to 22.5 °C</strong>. Assume the specific heat capacity of the final solution is 4.18 J/(g·°C).",
      parts: [
        { label: "(a)", text: "Is the dissolution of NH₄NO₃(s) endothermic or exothermic? Justify your answer using the temperature observation." },
        { label: "(b)", text: "Calculate the molar enthalpy of dissolution, ΔH_soln, in kJ/mol (use total solution mass = 102.0 g)." },
        { label: "(c)", text: "If the calorimeter absorbed a small amount of heat from the room during the experiment, would the calculated magnitude of ΔH_soln be too high, too low, or unchanged? Explain." }
      ],
      hint: "Temperature dropped → surroundings lost heat → system absorbed heat. Remember total mass = water + salt = 102.0 g.",
      rubric: [
        {
          pts: 1,
          criteria: "Identifies dissolution as endothermic and justifies that the solution (surroundings) cooled because heat transferred from the water into the dissolving system.",
          modelAnswer: "Endothermic. The temperature of the water/solution decreased, meaning the surroundings lost thermal energy (q_surr < 0) and the dissolving NH₄NO₃ system absorbed heat (q_sys > 0, ΔH > 0)."
        },
        {
          pts: 1,
          criteria: "Correctly calculates ΔH_soln = +25.6 kJ/mol (showing q_surr = 102.0 × 4.18 × −1.5 = −639.5 J, mol = 0.0250 mol, ΔH = +0.6395 / 0.0250 = +25.6 kJ/mol).",
          modelAnswer: "q_surr = (102.0 g)(4.18 J/g·°C)(22.5 − 24.0 °C) = −639.5 J → q_sys = +0.6395 kJ. Moles NH₄NO₃ = 2.00 g / 80.04 g/mol = 0.02499 mol. ΔH_soln = +0.6395 kJ / 0.02499 mol = +25.6 kJ/mol."
        },
        {
          pts: 1,
          criteria: "Correctly states the calculated magnitude would be too LOW and links it to a smaller measured |ΔT|.",
          modelAnswer: "Too low. Heat entering from the room partially warms the solution, making the final temperature higher than it should be. This produces a smaller temperature drop (|ΔT| is too small), which yields a smaller |q| and a smaller calculated ΔH_soln."
        }
      ],
      trap: "In error-analysis FRQs, always trace the chain explicitly: error → effect on ΔT → effect on q → effect on ΔH!"
    },

    // =========================================================================
    // PS20 — ENTROPY ΔS (6 problems: 3 MCQ, 2 Numeric, 1 FRQ)
    // =========================================================================
    {
      id: "ps20-mcq-1",
      psId: "PS20",
      unit: "thermo",
      type: "mcq",
      difficulty: "Core",
      title: "Predicting Sign of ΔS from Phases & Gas Moles",
      prompt: "Which of the following processes has a <strong>positive entropy change (+ΔS)</strong>?",
      choices: [
        "2 NO₂(g) → N₂O₄(g)",
        "H₂O(g) → H₂O(l)",
        "CaCO₃(s) → CaO(s) + CO₂(g)",
        "Ag⁺(aq) + Cl⁻(aq) → AgCl(s)"
      ],
      correctIndex: 2,
      hint: "Check moles of GAS on products vs. reactants first — gas microstates dominate solids and liquids.",
      explanation: "In CaCO₃(s) → CaO(s) + CO₂(g), 0 moles of gas produce 1 mole of gas, dramatically increasing the number of accessible particle positions and microstates (+ΔS). The other three reduce gas moles or form a condensed solid/liquid (−ΔS).",
      trap: "Always count gas moles (Δn_gas) first. Precipitation (aq → s) and condensation (g → l) ALWAYS decrease entropy."
    },
    {
      id: "ps20-mcq-2",
      psId: "PS20",
      unit: "thermo",
      type: "mcq",
      difficulty: "AP Exam",
      title: "Why S° of Pure Elements Is NOT Zero at 298 K",
      prompt: "At 298 K and 1 atm, ΔHf° of O₂(g) is 0 kJ/mol, yet its standard molar entropy S° is +205.0 J/(mol·K). Why is S° of O₂(g) greater than zero?",
      choices: [
        "O₂ is a diatomic molecule rather than a single atom.",
        "Entropy is zero only for a perfect crystal at 0 K; at 298 K, O₂ molecules have thermal motion and many possible microstates.",
        "Standard enthalpy is measured in kJ while entropy is measured in J.",
        "O₂(g) is unstable at 298 K and spontaneously decomposes."
      ],
      correctIndex: 1,
      hint: "Recall the 3rd Law of Thermodynamics: when is S actually equal to zero?",
      explanation: "ΔHf° is defined relative to elements in their standard states (arbitrarily set to 0). Absolute entropy S is anchored by the 3rd Law: S = 0 ONLY for a perfect crystal at 0 K. At 298 K, O₂(g) molecules are moving, rotating, and vibrating across vastly many positions and kinetic energy states, so S° > 0.",
      trap: "Never plug 0 for S° of elements like O₂(g), H₂(g), or Fe(s) when calculating ΔS°_rxn!"
    },
    {
      id: "ps20-mcq-3",
      psId: "PS20",
      unit: "thermo",
      type: "mcq",
      difficulty: "AP Exam",
      title: "Temperature & Entropy via KMT",
      prompt: "A fixed sample of Ar(g) is heated at constant volume from 250 K to 450 K. Which KMT explanation best accounts for the increase in entropy?",
      choices: [
        "The Ar atoms split into smaller particles, increasing the number of moles.",
        "The container expands so particles have more volume to move in.",
        "Higher temperature broadens the Maxwell-Boltzmann kinetic energy distribution, creating more accessible energy microstates.",
        "Intermolecular attractions strengthen at higher temperatures, organizing the gas."
      ],
      correctIndex: 2,
      hint: "Volume is constant! Think about the Maxwell-Boltzmann speed/KE curve when temperature rises.",
      explanation: "At constant volume, increasing temperature increases the average kinetic energy and broadens the Maxwell-Boltzmann distribution of particle speeds. Because particles can be distributed across a wider range of velocities/energies, there are more possible microstates and therefore higher entropy.",
      trap: "Read carefully: volume is CONSTANT here, so the microstate increase comes from a wider energy distribution, not extra space!"
    },
    {
      id: "ps20-num-1",
      psId: "PS20",
      unit: "thermo",
      type: "numeric",
      difficulty: "Core",
      title: "Calculating ΔS°_rxn (Decomposition)",
      prompt: "Calculate <strong>ΔS°_rxn</strong> in <strong>J/(mol·K)</strong> for:<br/><strong>CaCO₃(s) → CaO(s) + CO₂(g)</strong><br/>Given S° [J/(mol·K)]: CaCO₃(s) = 92.9, CaO(s) = 39.8, CO₂(g) = 213.7.",
      unitLabel: "J/(mol·K)",
      answer: 160.6,
      tolerancePct: 1.5,
      absTolerance: 0.5,
      displayAnswer: "+160.6 J/(mol·K)",
      hint: "ΔS°_rxn = ΣS°(products) − ΣS°(reactants). Expect a positive value since a gas is produced.",
      steps: [
        "Sum of products: S°[CaO(s)] + S°[CO₂(g)] = 39.8 + 213.7 = 253.5 J/(mol·K).",
        "Sum of reactants: S°[CaCO₃(s)] = 92.9 J/(mol·K).",
        "ΔS°_rxn = 253.5 − 92.9 = +160.6 J/(mol·K)."
      ],
      trap: "Always sanity-check the sign of ΔS°_rxn against the phase/gas-mole change (0 mol gas → 1 mol gas MUST be positive)."
    },
    {
      id: "ps20-num-2",
      psId: "PS20",
      unit: "thermo",
      type: "numeric",
      difficulty: "AP Exam",
      title: "Calculating ΔS°_rxn (Haber Synthesis)",
      prompt: "Calculate <strong>ΔS°_rxn</strong> in <strong>J/(mol·K)</strong> for the synthesis of ammonia:<br/><strong>N₂(g) + 3 H₂(g) → 2 NH₃(g)</strong><br/>Given S° [J/(mol·K)]: N₂(g) = 191.5, H₂(g) = 130.6, NH₃(g) = 192.5.",
      unitLabel: "J/(mol·K)",
      answer: -198.3,
      tolerancePct: 1.5,
      absTolerance: 0.6,
      displayAnswer: "−198.3 J/(mol·K)",
      hint: "Multiply each S° value by its balanced coefficient! 4 moles of gas → 2 moles of gas means ΔS° must be negative.",
      steps: [
        "Sum of products: 2 × 192.5 = 385.0 J/(mol·K).",
        "Sum of reactants: 191.5 + 3(130.6) = 191.5 + 391.8 = 583.3 J/(mol·K).",
        "ΔS°_rxn = 385.0 − 583.3 = −198.3 J/(mol·K)."
      ],
      trap: "Forgetting to multiply H₂(g) by 3 or NH₃(g) by 2 is the #1 mistake on this calculation."
    },
    {
      id: "ps20-frq-1",
      psId: "PS20",
      unit: "thermo",
      type: "frq",
      difficulty: "AP Exam",
      title: "Hydrogen Peroxide Decomposition & Microstates",
      prompt: "Liquid hydrogen peroxide decomposes according to: <strong>2 H₂O₂(l) → 2 H₂O(l) + O₂(g)</strong>.<br/>Standard molar entropies at 298 K [J/(mol·K)]: H₂O₂(l) = 109.6, H₂O(l) = 69.9, O₂(g) = 205.0.",
      parts: [
        { label: "(a)", text: "Predict the sign of ΔS° for this reaction and justify your prediction in terms of particle arrangements/microstates." },
        { label: "(b)", text: "Calculate the value of ΔS°_rxn in J/(mol·K)." },
        { label: "(c)", text: "Explain why S° of O₂(g) (205.0) is much larger than S° of H₂O(l) (69.9) even though H₂O has more atoms per molecule." }
      ],
      hint: "Look at the state symbols: liquids produce a gas! Remember coefficients in part (b).",
      rubric: [
        {
          pts: 1,
          criteria: "Predicts ΔS° > 0 (positive) because 1 mole of O₂(g) is produced from liquid reactants, greatly increasing the number of possible particle positions/microstates.",
          modelAnswer: "ΔS° is positive (+). Two moles of liquid produce two moles of liquid plus one mole of gas (O₂). Gas particles occupy a vastly larger volume with far greater freedom of motion, resulting in many more accessible microstates."
        },
        {
          pts: 1,
          criteria: "Correctly computes ΔS°_rxn = +125.6 J/(mol·K).",
          modelAnswer: "ΔS°_rxn = [2(69.9) + 205.0] − [2(109.6)] = (139.8 + 205.0) − 219.2 = 344.8 − 219.2 = +125.6 J/(mol·K)."
        },
        {
          pts: 1,
          criteria: "Explains that gas phase dominates entropy over liquid phase due to negligible IMFs / much larger available volume and translational microstates (plus H-bonding restricts motion in liquid H₂O).",
          modelAnswer: "O₂ is in the gas phase, where molecules move freely throughout the entire container with huge positional/translational microstates, whereas liquid H₂O molecules are closely packed and strongly restricted by hydrogen bonding."
        }
      ],
      trap: "On AP FRQs, avoid saying just 'gases are messier' — say 'gases have far more possible particle positions and microstates'."
    },

    // =========================================================================
    // PS21 — GIBBS FREE ENERGY ΔG & K (6 problems: 3 MCQ, 2 Numeric, 1 FRQ)
    // =========================================================================
    {
      id: "ps21-mcq-1",
      psId: "PS21",
      unit: "thermo",
      type: "mcq",
      difficulty: "Core",
      title: "Temperature Dependence of ΔG = ΔH − TΔS",
      prompt: "For the condensation of steam, <strong>H₂O(g) → H₂O(l)</strong>, ΔH° = −40.7 kJ/mol and ΔS° = −109 J/(mol·K). Under what temperature conditions is this process thermodynamically favored (ΔG < 0)?",
      choices: [
        "At all temperatures",
        "At no temperatures",
        "Only at LOW temperatures (enthalpy-driven)",
        "Only at HIGH temperatures (entropy-driven)"
      ],
      correctIndex: 2,
      hint: "Look at the signs: ΔH is (−) and ΔS is (−). Plug into ΔG = ΔH − TΔS.",
      explanation: "Since ΔH < 0 and ΔS < 0, the −TΔS term is POSITIVE (+). For ΔG to be negative, the favorable negative ΔH must outweigh +T|ΔS|, which happens at LOW temperatures (below the boiling point, 373 K).",
      trap: "Memorize: Both (−) → favored at LOW T. Both (+) → favored at HIGH T. (−ΔH, +ΔS) → ALWAYS."
    },
    {
      id: "ps21-mcq-2",
      psId: "PS21",
      unit: "thermo",
      type: "mcq",
      difficulty: "AP Exam",
      title: "Standard (ΔG°) vs. Nonstandard (ΔG) with Q",
      prompt: "A reaction has <strong>ΔG° = −18 kJ/mol</strong> at 298 K (K = 1.4 × 10³). In a particular mixture at 298 K, the concentrations give <strong>Q = 0.010</strong>. How does ΔG compare to ΔG°?",
      choices: [
        "ΔG is MORE negative than ΔG° because Q < 1 (stronger forward drive than standard conditions).",
        "ΔG is LESS negative than ΔG° because Q < K.",
        "ΔG = 0 because the reaction is favored.",
        "ΔG is positive because Q is very small."
      ],
      correctIndex: 0,
      hint: "Use ΔG = ΔG° + RT ln(Q). What is the sign of ln(0.010)?",
      explanation: "At standard conditions, Q = 1 and ΔG = ΔG°. When Q = 0.010 < 1, ln(Q) is negative, so RT ln(Q) < 0, making ΔG MORE negative than ΔG°. Conceptually, Q = 0.010 is even farther left of K than standard conditions (Q = 1), so the forward driving force is stronger!",
      trap: "Don't confuse Q vs K (which tells direction) with Q vs 1 (which compares ΔG to ΔG°)!"
    },
    {
      id: "ps21-mcq-3",
      psId: "PS21",
      unit: "thermo",
      type: "mcq",
      difficulty: "AP Exam",
      title: "Thermodynamics vs. Kinetics & Coupled Reactions",
      prompt: "The reaction 2 H₂(g) + O₂(g) → 2 H₂O(l) has ΔG° = −474 kJ/mol at 298 K, yet a mixture of H₂ and O₂ gases sits in a flask indefinitely without reacting until a spark is added. Why?",
      choices: [
        "The reaction actually has K < 1 at 298 K.",
        "The reaction is thermodynamically favored (ΔG° < 0) but kinetically controlled due to a high activation energy (Ea).",
        "The spark changes ΔG° from positive to negative.",
        "Entropy prevents the gases from colliding."
      ],
      correctIndex: 1,
      hint: "Does ΔG tell you anything about reaction RATE?",
      explanation: "ΔG° = −474 kJ/mol means the reaction is strongly thermodynamically favored (huge K), but ΔG gives zero information about rate. The reaction has a high activation energy (Ea) to break strong H–H and O=O bonds, so it is kinetically slow at room temperature without a spark or catalyst.",
      trap: "Classic AP distinction: ΔG = thermodynamic favorability (IF it proceeds); Ea = kinetics (HOW FAST it proceeds)."
    },
    {
      id: "ps21-num-1",
      psId: "PS21",
      unit: "thermo",
      type: "numeric",
      difficulty: "AP Exam",
      title: "Grand Daddy Equation (ΔG° = ΔH° − TΔS°)",
      prompt: "For CaCO₃(s) → CaO(s) + CO₂(g), <strong>ΔH° = +178.0 kJ/mol</strong> and <strong>ΔS° = +160.6 J/(mol·K)</strong>. Calculate <strong>ΔG°</strong> at <strong>25.0 °C</strong> in <strong>kJ/mol</strong>.",
      unitLabel: "kJ/mol",
      answer: 130.14,
      tolerancePct: 1.5,
      absTolerance: 0.6,
      displayAnswer: "+130.1 kJ/mol",
      hint: "Convert 25.0 °C to Kelvin (298 K) AND divide ΔS° by 1000 to convert J to kJ before subtracting!",
      steps: [
        "Convert temperature: T = 25.0 + 273.15 = 298.15 K (or 298 K).",
        "Convert entropy to kJ: ΔS° = 160.6 / 1000 = +0.1606 kJ/(mol·K).",
        "ΔG° = ΔH° − TΔS° = 178.0 − (298.15)(0.1606) = 178.0 − 47.88 = +130.1 kJ/mol."
      ],
      trap: "90% of student mistakes on PS21 come from forgetting to divide ΔS° by 1000 (giving a nonsensical answer around −47,600 kJ/mol)!"
    },
    {
      id: "ps21-num-2",
      psId: "PS21",
      unit: "thermo",
      type: "numeric",
      difficulty: "AP Exam",
      title: "Linking ΔG° and Equilibrium Constant (K)",
      prompt: "At <strong>298 K</strong>, an equilibrium reaction has <strong>K = 4.5 × 10³</strong>. Calculate <strong>ΔG°</strong> in <strong>kJ/mol</strong>. (Use R = 8.314 J/(mol·K).)",
      unitLabel: "kJ/mol",
      answer: -20.84,
      tolerancePct: 2.0,
      absTolerance: 0.3,
      displayAnswer: "−20.8 kJ/mol",
      hint: "ΔG° = −RT ln(K). Since R is in Joules, divide your answer by 1000 to get kJ/mol! Since K > 1, ΔG° must be negative.",
      steps: [
        "Compute natural log: ln(4.5 × 10³) = ln(4500) = 8.4118.",
        "ΔG° = −(8.314 J/mol·K)(298 K)(8.4118) = −20,841 J/mol.",
        "Convert J to kJ: −20,841 / 1000 = −20.8 kJ/mol."
      ],
      trap: "Watch natural log (ln) vs base-10 log (log), and remember to convert Joules to kJ!"
    },
    {
      id: "ps21-frq-1",
      psId: "PS21",
      unit: "thermo",
      type: "frq",
      difficulty: "Challenge",
      title: "Full Thermodynamic Synthesis (N₂O₄ ⇌ 2 NO₂)",
      prompt: "Consider the dissociation: <strong>N₂O₄(g) ⇌ 2 NO₂(g)</strong>, where <strong>ΔH° = +57.2 kJ/mol</strong> and <strong>ΔS° = +175.8 J/(mol·K)</strong>.",
      parts: [
        { label: "(a)", text: "Explain why ΔS° is positive for this reaction." },
        { label: "(b)", text: "Calculate ΔG° at 298 K (in kJ/mol) and state whether the reaction is thermodynamically favored at 298 K." },
        { label: "(c)", text: "Based on your answer in (b), is K greater than 1, less than 1, or equal to 1 at 298 K? Justify." },
        { label: "(d)", text: "Calculate the minimum temperature (in K) above which this reaction becomes thermodynamically favored." }
      ],
      hint: "Set ΔG° = 0 to find the crossover temperature: T = ΔH° / ΔS° (with matching energy units!).",
      rubric: [
        {
          pts: 1,
          criteria: "States that 1 mole of gas forms 2 moles of gas, increasing the number of possible particle arrangements/microstates.",
          modelAnswer: "1 mole of N₂O₄(g) produces 2 moles of NO₂(g). Increasing moles of gas increases the number of possible microstates, so ΔS° > 0."
        },
        {
          pts: 1,
          criteria: "Calculates ΔG° = +4.8 kJ/mol at 298 K and concludes it is NOT thermodynamically favored at 298 K.",
          modelAnswer: "ΔG° = 57.2 − (298)(0.1758) = 57.2 − 52.39 = +4.81 kJ/mol. Since ΔG° > 0, it is NOT favored at 298 K."
        },
        {
          pts: 1,
          criteria: "States K < 1 and connects to ΔG° > 0 via ΔG° = −RT ln(K) (reactants favored at equilibrium).",
          modelAnswer: "K < 1. Because ΔG° > 0 and ΔG° = −RT ln(K), ln(K) must be negative, meaning K < 1."
        },
        {
          pts: 1,
          criteria: "Solves T = ΔH° / ΔS° = 57.2 / 0.1758 = 325 K (or 325.4 K) and states favored at T > 325 K.",
          modelAnswer: "At ΔG° = 0: T = ΔH° / ΔS° = 57.2 kJ / 0.1758 kJ·K⁻¹ = 325 K (52 °C). Above 325 K, TΔS° > ΔH°, so ΔG° < 0 (favored)."
        }
      ],
      trap: "When computing T = ΔH / ΔS, convert ΔS to kJ/(mol·K) OR convert ΔH to J/mol — never mix kJ and J!"
    },

    // =========================================================================
    // PS22 — REDOX, TITRATIONS & FARADAY'S LAW (6 problems: 3 MCQ, 2 Numeric, 1 FRQ)
    // =========================================================================
    {
      id: "ps22-mcq-1",
      psId: "PS22",
      unit: "electro",
      type: "mcq",
      difficulty: "Core",
      title: "Oxidation Numbers & Identifying Oxidized/Reduced Species",
      prompt: "In the reaction <strong>Cr₂O₇²⁻(aq) + 3 H₂O₂(aq) + 8 H⁺(aq) → 2 Cr³⁺(aq) + 3 O₂(g) + 7 H₂O(l)</strong>, what are the oxidation numbers of Cr in Cr₂O₇²⁻ and O in H₂O₂, and which species is oxidized?",
      choices: [
        "Cr is +6, O in H₂O₂ is −2; Cr₂O₇²⁻ is oxidized.",
        "Cr is +6, O in H₂O₂ is −1; H₂O₂ is oxidized.",
        "Cr is +7, O in H₂O₂ is −1; Cr₂O₇²⁻ is oxidized.",
        "Cr is +6, O in H₂O₂ is −1; Cr₂O₇²⁻ is oxidized."
      ],
      correctIndex: 1,
      hint: "In peroxides (like H₂O₂), O is −1! Check which element's oxidation number INCREASES.",
      explanation: "In Cr₂O₇²⁻: 2(Cr) + 7(−2) = −2 → Cr = +6 (drops to +3, so Cr is REDUCED). In H₂O₂ (peroxide): 2(+1) + 2(O) = 0 → O = −1 (rises to 0 in O₂, so H₂O₂ is OXIDIZED).",
      trap: "Peroxides (H₂O₂) are the classic AP exception where O = −1 instead of −2!"
    },
    {
      id: "ps22-mcq-2",
      psId: "PS22",
      unit: "electro",
      type: "mcq",
      difficulty: "AP Exam",
      title: "Balancing an Acidic Half-Reaction",
      prompt: "When the reduction half-reaction <strong>MnO₄⁻(aq) → Mn²⁺(aq)</strong> is balanced in acidic solution using smallest whole-number coefficients, how many <strong>H⁺ ions</strong> and <strong>electrons (e⁻)</strong> appear on the reactant side?",
      choices: [
        "4 H⁺ and 3 e⁻",
        "8 H⁺ and 5 e⁻",
        "8 H⁺ and 7 e⁻",
        "4 H⁺ and 5 e⁻"
      ],
      correctIndex: 1,
      hint: "Balance O with H₂O (right), then H with H⁺ (left), then charge with e⁻!",
      explanation: "Add 4 H₂O to right to balance 4 O. Add 8 H⁺ to left to balance 8 H. Charge on left = (−1) + (+8) = +7; charge on right = +2. Add 5 e⁻ to the left to equalize charge at +2: MnO₄⁻ + 8 H⁺ + 5 e⁻ → Mn²⁺ + 4 H₂O.",
      trap: "Always verify TOTAL CHARGE on both sides at the end: (−1) + (+8) + (−5) = +2 on left, +2 on right!"
    },
    {
      id: "ps22-mcq-3",
      psId: "PS22",
      unit: "electro",
      type: "mcq",
      difficulty: "AP Exam",
      title: "Faraday's Law — Comparing Ion Charges",
      prompt: "Three electrolytic cells containing <strong>AgNO₃(aq)</strong>, <strong>CuSO₄(aq)</strong>, and <strong>Al(NO₃)₃(aq)</strong> are connected in series so the exact same total charge (0.60 mol of electrons) passes through each cell. How many moles of Ag, Cu, and Al metal are deposited, respectively?",
      choices: [
        "0.60 mol Ag, 0.60 mol Cu, 0.60 mol Al",
        "0.60 mol Ag, 0.30 mol Cu, 0.20 mol Al",
        "0.20 mol Ag, 0.30 mol Cu, 0.60 mol Al",
        "0.60 mol Ag, 1.20 mol Cu, 1.80 mol Al"
      ],
      correctIndex: 1,
      hint: "Divide moles of electrons by the charge (n) on each metal cation: Ag⁺ (1 e⁻), Cu²⁺ (2 e⁻), Al³⁺ (3 e⁻).",
      explanation: "Each mole of Ag⁺ requires 1 mol e⁻ (0.60 / 1 = 0.60 mol Ag). Cu²⁺ requires 2 mol e⁻ (0.60 / 2 = 0.30 mol Cu). Al³⁺ requires 3 mol e⁻ (0.60 / 3 = 0.20 mol Al).",
      trap: "Higher cation charge = FEWER moles of metal plated for the same charge!"
    },
    {
      id: "ps22-num-1",
      psId: "PS22",
      unit: "electro",
      type: "numeric",
      difficulty: "AP Exam",
      title: "Redox Titration Stoichiometry",
      prompt: "Given the balanced redox equation:<br/><strong>MnO₄⁻(aq) + 5 Fe²⁺(aq) + 8 H⁺(aq) → Mn²⁺(aq) + 5 Fe³⁺(aq) + 4 H₂O(l)</strong><br/>It takes <strong>24.00 mL of 0.0250 M KMnO₄</strong> to reach the equivalence point with <strong>30.00 mL</strong> of an unknown Fe²⁺ solution. Calculate <strong>[Fe²⁺]</strong> in <strong>M</strong>.",
      unitLabel: "M",
      answer: 0.100,
      tolerancePct: 2.0,
      absTolerance: 0.002,
      displayAnswer: "0.100 M",
      hint: "Find mol MnO₄⁻ first, multiply by 5 (from the 5:1 ratio!), then divide by 0.03000 L.",
      steps: [
        "mol MnO₄⁻ = (0.02400 L)(0.0250 M) = 6.00 × 10⁻⁴ mol.",
        "Use 5:1 mole ratio: mol Fe²⁺ = 6.00 × 10⁻⁴ × 5 = 3.00 × 10⁻³ mol.",
        "[Fe²⁺] = 3.00 × 10⁻³ mol / 0.03000 L = 0.100 M."
      ],
      trap: "Never use M₁V₁ = M₂V₂ directly for titrations unless the stoichiometry is 1:1 — here it is 5 Fe²⁺ : 1 MnO₄⁻!"
    },
    {
      id: "ps22-num-2",
      psId: "PS22",
      unit: "electro",
      type: "numeric",
      difficulty: "AP Exam",
      title: "Faraday's Law Electroplating Mass",
      prompt: "A steady current of <strong>2.50 A</strong> is passed through a CuSO₄(aq) electroplating cell for <strong>30.0 minutes</strong>. What mass of solid copper (<strong>MM = 63.55 g/mol</strong>) is plated on the cathode? (F = 96,485 C/mol e⁻.)",
      unitLabel: "g Cu",
      answer: 1.482,
      tolerancePct: 2.0,
      absTolerance: 0.03,
      displayAnswer: "1.48 g Cu",
      hint: "Convert 30.0 minutes to SECONDS first! q = I·t → ÷ 96,485 = mol e⁻ → ÷ 2 (Cu²⁺) = mol Cu → × 63.55.",
      steps: [
        "Time in seconds: t = 30.0 min × 60 s/min = 1,800 s.",
        "Total charge: q = I · t = (2.50 C/s)(1,800 s) = 4,500 C.",
        "Moles of electrons: 4,500 C / 96,485 C/mol e⁻ = 0.04664 mol e⁻.",
        "Cu²⁺ + 2 e⁻ → Cu(s), so mol Cu = 0.04664 / 2 = 0.02332 mol Cu.",
        "Mass Cu = 0.02332 mol × 63.55 g/mol = 1.48 g."
      ],
      trap: "Two classic traps: leaving time in minutes (off by 60×) and forgetting to divide by n = 2 for Cu²⁺!"
    },
    {
      id: "ps22-frq-1",
      psId: "PS22",
      unit: "electro",
      type: "frq",
      difficulty: "Challenge",
      title: "Permanganate–Oxalate Redox Titration Lab",
      prompt: "A student determines the concentration of an aqueous sodium oxalate (Na₂C₂O₄) solution by titrating <strong>25.00 mL</strong> of it with <strong>0.0400 M KMnO₄</strong> in acidic solution. The unbalanced skeleton equation is:<br/><strong>MnO₄⁻(aq) + C₂O₄²⁻(aq) → Mn²⁺(aq) + CO₂(g)</strong><br/>The faint pink endpoint is reached after adding <strong>20.00 mL</strong> of KMnO₄.",
      parts: [
        { label: "(a)", text: "Write the balanced net ionic equation in acidic solution." },
        { label: "(b)", text: "Identify which reactant is oxidized and support with oxidation numbers." },
        { label: "(c)", text: "Calculate the molarity of C₂O₄²⁻ in the original 25.00 mL sample." },
        { label: "(d)", text: "If the student accidentally overshot the endpoint (dark purple solution instead of faint pink), would the calculated [C₂O₄²⁻] be too high, too low, or unchanged? Explain." }
      ],
      hint: "Half-rxns: MnO₄⁻ + 8 H⁺ + 5 e⁻ → Mn²⁺ + 4 H₂O and C₂O₄²⁻ → 2 CO₂ + 2 e⁻ (LCM of 5 and 2 is 10 e⁻).",
      rubric: [
        {
          pts: 1,
          criteria: "Writes the fully balanced acidic equation: 2 MnO₄⁻ + 5 C₂O₄²⁻ + 16 H⁺ → 2 Mn²⁺ + 10 CO₂ + 8 H₂O.",
          modelAnswer: "2 MnO₄⁻(aq) + 5 C₂O₄²⁻(aq) + 16 H⁺(aq) → 2 Mn²⁺(aq) + 10 CO₂(g) + 8 H₂O(l) (10 e⁻ transferred)."
        },
        {
          pts: 1,
          criteria: "Identifies C₂O₄²⁻ (carbon) as oxidized because carbon's oxidation number increases from +3 in C₂O₄²⁻ to +4 in CO₂.",
          modelAnswer: "C₂O₄²⁻ is oxidized: the oxidation number of C increases from +3 (in C₂O₄²⁻) to +4 (in CO₂)."
        },
        {
          pts: 1,
          criteria: "Correctly calculates [C₂O₄²⁻] = 0.0800 M using the 5:2 mole ratio.",
          modelAnswer: "mol MnO₄⁻ = 0.02000 L × 0.0400 M = 8.00 × 10⁻⁴ mol. mol C₂O₄²⁻ = 8.00 × 10⁻⁴ × (5/2) = 2.00 × 10⁻³ mol. [C₂O₄²⁻] = 2.00 × 10⁻³ / 0.02500 L = 0.0800 M."
        },
        {
          pts: 1,
          criteria: "States calculated [C₂O₄²⁻] is too HIGH because a larger recorded volume of KMnO₄ yields too many calculated moles of MnO₄⁻ and therefore C₂O₄²⁻.",
          modelAnswer: "Too high. Overshooting adds excess KMnO₄, making the recorded titrant volume too large → calculated moles of MnO₄⁻ and C₂O₄²⁻ are too large → calculated molarity is too high."
        }
      ],
      trap: "Remember to balance the 2 carbons in C₂O₄²⁻ → 2 CO₂ BEFORE counting electrons (2 e⁻ per oxalate, not 1)!"
    },

    // =========================================================================
    // PS23 — ELECTROCHEMICAL CELLS & E°cell (6 problems: 3 MCQ, 2 Numeric, 1 FRQ)
    // =========================================================================
    {
      id: "ps23-mcq-1",
      psId: "PS23",
      unit: "electro",
      type: "mcq",
      difficulty: "Core",
      title: "Galvanic Cell Anatomy (AN OX · RED CAT · Salt Bridge)",
      diagram: "galvanicCell",
      prompt: "In the operating Zn/Cu galvanic cell shown above (Zn is oxidized, Cu²⁺ is reduced), which statement is <strong>INCORRECT</strong>?",
      choices: [
        "Electrons flow through the external wire from the Zn anode to the Cu cathode.",
        "Cl⁻ anions migrate from the salt bridge into the ZnSO₄ (anode) beaker to maintain electrical neutrality.",
        "The mass of the Cu cathode increases over time as Cu(s) plates onto it.",
        "Electrons travel through the salt bridge from the Cu beaker back to the Zn beaker."
      ],
      correctIndex: 3,
      hint: "What particles move in the external WIRE vs. what particles move in the SALT BRIDGE?",
      explanation: "Electrons NEVER travel through the solution or salt bridge! Electrons travel only through the external wire (FAT CAT: From Anode To Cathode), while IONS (Cl⁻ → anode, K⁺ → cathode) migrate through the salt bridge to balance charge.",
      trap: "AP favorite distractor: 'electrons flow through the salt bridge' is ALWAYS false!"
    },
    {
      id: "ps23-mcq-2",
      psId: "PS23",
      unit: "electro",
      type: "mcq",
      difficulty: "AP Exam",
      title: "Intensive Property Trap for E°cell",
      prompt: "Given standard reduction potentials:<br/>Ag⁺(aq) + e⁻ → Ag(s) &nbsp;&nbsp; E° = +0.80 V<br/>Zn²⁺(aq) + 2 e⁻ → Zn(s) &nbsp;&nbsp; E° = −0.76 V<br/><br/>For the balanced galvanic reaction <strong>2 Ag⁺(aq) + Zn(s) → 2 Ag(s) + Zn²⁺(aq)</strong>, what is E°cell?",
      choices: [
        "+0.04 V",
        "+1.56 V",
        "+2.36 V",
        "−1.56 V"
      ],
      correctIndex: 1,
      hint: "E° is an INTENSIVE property (voltage = Joules per Coulomb). Should you multiply +0.80 V by 2?",
      explanation: "NEVER multiply E° by stoichiometric coefficients! Cathode (more positive E°red) = Ag⁺ (+0.80 V); Anode = Zn²⁺ (−0.76 V). E°cell = E°red(cathode) − E°red(anode) = 0.80 − (−0.76) = +1.56 V.",
      trap: "Multiplying +0.80 V by 2 gives +2.36 V (choice C) — the #1 AP Electrochem trap!"
    },
    {
      id: "ps23-mcq-3",
      psId: "PS23",
      unit: "electro",
      type: "mcq",
      difficulty: "AP Exam",
      title: "Nonstandard Cell Potential (Q vs. Ecell)",
      prompt: "For the galvanic cell <strong>Zn(s) + Cu²⁺(aq) → Zn²⁺(aq) + Cu(s)</strong> (E°cell = +1.10 V), which modification will <strong>INCREASE</strong> the measured cell voltage above +1.10 V?",
      choices: [
        "Increasing [Zn²⁺] from 1.0 M to 2.0 M while keeping [Cu²⁺] = 1.0 M.",
        "Doubling the mass of the solid Zn electrode.",
        "Increasing [Cu²⁺] from 1.0 M to 2.0 M while keeping [Zn²⁺] = 1.0 M.",
        "Decreasing [Cu²⁺] from 1.0 M to 0.10 M while keeping [Zn²⁺] = 1.0 M."
      ],
      correctIndex: 2,
      hint: "Write Q = [Zn²⁺] / [Cu²⁺]. To raise voltage (Ecell > E°cell), you need Q < 1 (stronger forward drive)!",
      explanation: "Increasing the reactant ion [Cu²⁺] to 2.0 M makes Q = 1.0 / 2.0 = 0.50 < 1, pushing the reaction farther from equilibrium in the forward direction and increasing Ecell > +1.10 V. Solid electrode mass does NOT appear in Q, so doubling Zn mass has zero effect on voltage.",
      trap: "Solid electrodes (Zn, Cu) are pure solids — changing their size/mass NEVER changes Q or cell voltage (only how long the battery lasts)!"
    },
    {
      id: "ps23-num-1",
      psId: "PS23",
      unit: "electro",
      type: "numeric",
      difficulty: "Core",
      title: "Calculating Standard Cell Potential (E°cell)",
      prompt: "A galvanic cell is built from Ag⁺/Ag (<strong>E°red = +0.80 V</strong>) and Ni²⁺/Ni (<strong>E°red = −0.25 V</strong>) half-cells under standard conditions. Calculate <strong>E°cell</strong> (in V).",
      unitLabel: "V",
      answer: 1.05,
      tolerancePct: 1.5,
      absTolerance: 0.02,
      displayAnswer: "+1.05 V",
      hint: "In a galvanic cell, E°cell must be POSITIVE: more positive E°red is the cathode, subtract the anode.",
      steps: [
        "Compare E°red: Ag⁺ (+0.80 V) > Ni²⁺ (−0.25 V), so Ag⁺ is reduced at the cathode and Ni is oxidized at the anode.",
        "E°cell = E°red(cathode) − E°red(anode) = (+0.80) − (−0.25) = +1.05 V."
      ],
      trap: "Even though the balanced equation is 2 Ag⁺ + Ni → 2 Ag + Ni²⁺, do NOT multiply +0.80 V by 2."
    },
    {
      id: "ps23-num-2",
      psId: "PS23",
      unit: "electro",
      type: "numeric",
      difficulty: "AP Exam",
      title: "Calculating ΔG° from E°cell (ΔG° = −nFE°)",
      prompt: "For the Ag/Ni galvanic cell (<strong>2 Ag⁺(aq) + Ni(s) → 2 Ag(s) + Ni²⁺(aq)</strong>, <strong>E°cell = +1.05 V</strong>), calculate <strong>ΔG°</strong> in <strong>kJ/mol_rxn</strong>. (F = 96,485 C/mol e⁻.)",
      unitLabel: "kJ/mol_rxn",
      answer: -202.62,
      tolerancePct: 2.0,
      absTolerance: 1.5,
      displayAnswer: "−203 kJ/mol_rxn (or −202.6 kJ/mol_rxn)",
      hint: "Determine n = moles of e⁻ transferred (here n = 2). Remember −nFE° gives JOULES — divide by 1000 for kJ!",
      steps: [
        "Balanced reaction transfers n = 2 mol e⁻ (Ni → Ni²⁺ + 2 e⁻).",
        "ΔG° = −n · F · E°cell = −(2 mol e⁻)(96,485 C/mol e⁻)(1.05 J/C) = −202,618.5 J/mol_rxn.",
        "Convert to kJ: −202,618.5 / 1000 = −202.6 kJ/mol_rxn ≈ −203 kJ/mol_rxn."
      ],
      trap: "Don't forget the negative sign (E° > 0 MUST give ΔG° < 0) and don't leave the answer in Joules!"
    },
    {
      id: "ps23-frq-1",
      psId: "PS23",
      unit: "electro",
      type: "frq",
      difficulty: "Challenge",
      title: "Al / Cu Galvanic Cell Comprehensive Analysis",
      prompt: "A student constructs a standard galvanic cell using an Al electrode in 1.0 M Al(NO₃)₃(aq) and a Cu electrode in 1.0 M Cu(NO₃)₂(aq) connected by a KNO₃(aq) salt bridge.<br/>Standard reduction potentials: <strong>Al³⁺ + 3 e⁻ → Al(s) (−1.66 V)</strong>; <strong>Cu²⁺ + 2 e⁻ → Cu(s) (+0.34 V)</strong>.",
      parts: [
        { label: "(a)", text: "Write the balanced net ionic equation for the thermodynamically favored cell reaction and calculate E°cell." },
        { label: "(b)", text: "Calculate ΔG° (in kJ/mol_rxn) for the balanced equation you wrote in part (a)." },
        { label: "(c)", text: "If solid Al(NO₃)₃ is dissolved into the Al half-cell (raising [Al³⁺] to 2.5 M), will Ecell become greater than, less than, or equal to E°cell? Justify using Q." },
        { label: "(d)", text: "What happens to the voltmeter reading if the KNO₃ salt bridge is lifted out of the beakers? Explain." }
      ],
      hint: "LCM of 3 e⁻ and 2 e⁻ is n = 6! Remember: E°cell is NOT multiplied, but n = 6 IS used in ΔG° = −nFE°.",
      rubric: [
        {
          pts: 1,
          criteria: "Writes balanced equation 2 Al(s) + 3 Cu²⁺(aq) → 2 Al³⁺(aq) + 3 Cu(s) and computes E°cell = 0.34 − (−1.66) = +2.00 V.",
          modelAnswer: "2 Al(s) + 3 Cu²⁺(aq) → 2 Al³⁺(aq) + 3 Cu(s). E°cell = E°(cathode) − E°(anode) = 0.34 − (−1.66) = +2.00 V."
        },
        {
          pts: 1,
          criteria: "Uses n = 6 to calculate ΔG° = −(6)(96,485)(2.00) / 1000 = −1,158 kJ/mol_rxn (or −1.16 × 10³ kJ/mol_rxn).",
          modelAnswer: "n = 6 mol e⁻. ΔG° = −(6)(96,485)(2.00) = −1,157,820 J = −1,158 kJ/mol_rxn (or −1.16 × 10³ kJ/mol_rxn)."
        },
        {
          pts: 1,
          criteria: "States Ecell < E°cell because increasing product [Al³⁺] makes Q = [Al³⁺]²/[Cu²⁺]³ > 1, reducing forward driving force.",
          modelAnswer: "Ecell will be LESS than E°cell. Q = [Al³⁺]² / [Cu²⁺]³ = (2.5)² / (1.0)³ = 6.25 > 1. Since Q > 1 (closer to K), the forward driving force decreases and Ecell drops below +2.00 V."
        },
        {
          pts: 1,
          criteria: "States voltmeter drops immediately to 0 V because without ion migration, charge builds up in both half-cells and stops electron flow.",
          modelAnswer: "The voltage drops immediately to 0 V. Without the salt bridge to supply counter-ions, positive charge builds up in the anode compartment and negative charge in the cathode compartment, halting the circuit."
        }
      ],
      trap: "Notice the crucial contrast: coefficients do NOT scale E°cell, but n (here 6) DOES scale ΔG°!"
    },

    // =========================================================================
    // PS24 — SOLUTIONS, IMFs & SEPARATIONS (6 problems: 3 MCQ, 2 Numeric, 1 FRQ)
    // =========================================================================
    {
      id: "ps24-mcq-1",
      psId: "PS24",
      unit: "soln",
      type: "mcq",
      difficulty: "Core",
      title: "IMFs & Miscibility ('Like Dissolves Like')",
      prompt: "Ethanol (CH₃CH₂OH) is completely miscible with water, whereas hexane (C₆H₁₄) forms a separate layer on top of water. Which IMF explanation best explains why hexane does NOT dissolve in water?",
      choices: [
        "Hexane has stronger hydrogen bonds than water.",
        "Water molecules form strong hydrogen bonds with each other that cannot be compensated by weak dipole–induced dipole/LDF interactions with nonpolar hexane.",
        "Hexane has a higher molar mass, so gravity prevents it from mixing.",
        "Water is nonpolar and repels polar hexane molecules."
      ],
      correctIndex: 1,
      hint: "Compare the energy cost of breaking water–water H-bonds vs. the weak attractions formed between water and nonpolar hexane.",
      explanation: "Separating water molecules requires breaking strong hydrogen bonds (large +ΔH_solvent). Nonpolar hexane can only form weak LDF/dipole–induced dipole interactions with water (small −ΔH_mix), so water molecules stay hydrogen-bonded to each other and exclude hexane.",
      trap: "On AP FRQs, always name the SPECIFIC IMFs (hydrogen bonding, ion-dipole, LDF) — never write only 'like dissolves like'!"
    },
    {
      id: "ps24-mcq-2",
      psId: "PS24",
      unit: "soln",
      type: "mcq",
      difficulty: "AP Exam",
      title: "Paper Chromatography & Polarity",
      diagram: "chromatography",
      prompt: "In the paper chromatogram above, <strong>polar filter paper</strong> is the stationary phase and <strong>nonpolar hexane (C₆H₁₄)</strong> is the mobile phase. If a student replaces hexane with <strong>polar water</strong> as the mobile phase, how will the relative positions of Component X (less polar) and Component Y (more polar) change?",
      choices: [
        "Component X will still travel farther than Component Y.",
        "Component Y will now travel farther than Component X because Y has stronger IMFs with the polar water mobile phase.",
        "Neither component will move at all.",
        "Both components will travel to the exact same Rf value."
      ],
      correctIndex: 1,
      hint: "Chromatography rule: Farther = Friend of the MOBILE phase! What happens when the mobile phase switches from nonpolar to polar?",
      explanation: "With nonpolar hexane, X traveled farther because X is more nonpolar and Y is more polar. Switching to polar water reverses the mobile phase affinity: the more polar Component Y interacts more strongly with water and travels farther than nonpolar Component X.",
      trap: "ALWAYS check whether the mobile phase is polar or nonpolar before deciding which spot is more polar!"
    },
    {
      id: "ps24-mcq-3",
      psId: "PS24",
      unit: "soln",
      type: "mcq",
      difficulty: "AP Exam",
      title: "Distillation & Endothermic Dissolution",
      prompt: "A liquid mixture of acetone (boiling point 56 °C, dipole-dipole) and water (boiling point 100 °C, hydrogen bonding) is separated by fractional distillation. Which liquid collects in the receiving flask FIRST, and why?",
      choices: [
        "Water, because hydrogen bonding makes it evaporate faster.",
        "Acetone, because it has weaker IMFs and therefore a lower boiling point and higher vapor pressure.",
        "Water, because it has a smaller molar mass than acetone.",
        "Both boil off at the exact same rate because they are miscible."
      ],
      correctIndex: 1,
      hint: "Distillation separates by boiling point: weaker IMFs require less energy to vaporize.",
      explanation: "Acetone has weaker IMFs (dipole-dipole + LDF, no H-bonding with itself) than water (strong H-bonding), so acetone has a lower boiling point (56 °C vs 100 °C) and vaporizes/condenses first.",
      trap: "Distillation = boiling point / IMF strength; Filtration = particle size; Chromatography = relative polarity/IMF affinity."
    },
    {
      id: "ps24-num-1",
      psId: "PS24",
      unit: "soln",
      type: "numeric",
      difficulty: "Core",
      title: "Calculating Retention Factor (Rf)",
      prompt: "In a paper chromatography experiment, the solvent front travels <strong>8.0 cm</strong> above the starting baseline, and Dye A travels <strong>3.6 cm</strong> above the baseline. Calculate the <strong>Rf value</strong> of Dye A.",
      unitLabel: "(unitless)",
      answer: 0.45,
      tolerancePct: 2.0,
      absTolerance: 0.01,
      displayAnswer: "0.45",
      hint: "Rf = (distance traveled by spot) ÷ (distance traveled by solvent front). Rf is ALWAYS between 0 and 1!",
      steps: [
        "Measure both distances from the starting baseline.",
        "Rf = d_spot / d_solvent = 3.6 cm / 8.0 cm = 0.45."
      ],
      trap: "If you ever get Rf > 1, you inverted the fraction! Spot distance is always ≤ solvent front distance."
    },
    {
      id: "ps24-num-2",
      psId: "PS24",
      unit: "soln",
      type: "numeric",
      difficulty: "Core",
      title: "Heat of Solution (ΔH_soln)",
      prompt: "Breaking the ionic crystal lattice of KBr(s) requires <strong>+689 kJ/mol</strong> (ΔH_lattice), while hydrating the separated K⁺ and Br⁻ ions releases <strong>−669 kJ/mol</strong> (ΔH_hydr). Calculate <strong>ΔH_soln</strong> for KBr(s) in <strong>kJ/mol</strong>.",
      unitLabel: "kJ/mol",
      answer: 20,
      tolerancePct: 2.0,
      absTolerance: 0.5,
      displayAnswer: "+20 kJ/mol",
      hint: "ΔH_soln = ΔH_lattice (+) + ΔH_hydr (−). Breaking lattice costs energy; hydration releases energy.",
      steps: [
        "ΔH_soln = ΔH_lattice + ΔH_hydr = (+689 kJ/mol) + (−669 kJ/mol) = +20 kJ/mol.",
        "Because ΔH_soln > 0, dissolving KBr is endothermic (yet it still dissolves readily due to +ΔS!)."
      ],
      trap: "Even though ΔH_soln is positive (+20 kJ/mol), KBr still dissolves spontaneously at 25 °C because dispersing ions increases entropy (+ΔS) so ΔG = ΔH − TΔS < 0!"
    },
    {
      id: "ps24-frq-1",
      psId: "PS24",
      unit: "soln",
      type: "frq",
      difficulty: "AP Exam",
      title: "Hydration Particle View & Separation Design",
      prompt: "A student prepares an aqueous solution of <strong>MgCl₂(aq)</strong> and later investigates separating a liquid mixture of <strong>pentane (C₅H₁₂, nonpolar)</strong> and <strong>1-butanol (C₄H₉OH, polar with H-bonding)</strong>.",
      parts: [
        { label: "(a)", text: "Describe the particle-level orientation of H₂O molecules surrounding Mg²⁺ ions vs. Cl⁻ ions in MgCl₂(aq), including the type of IMF and relative ion sizes." },
        { label: "(b)", text: "Explain why solid MgCl₂(s) dissolves readily in water, referencing solute–solvent interactions." },
        { label: "(c)", text: "Which separation technique (filtration or distillation) should be used to separate miscible liquid pentane (BP 36 °C) and 1-butanol (BP 118 °C), and which liquid collects first? Justify via IMFs." }
      ],
      hint: "Opposite partial charges attract: O(δ⁻) points to cations, H(δ⁺) points to anions. Mg²⁺ is smaller than Cl⁻.",
      rubric: [
        {
          pts: 1,
          criteria: "Correctly orients O(δ⁻) of H₂O toward smaller Mg²⁺ and H(δ⁺) of H₂O toward larger Cl⁻, naming ion-dipole attractions.",
          modelAnswer: "Mg²⁺ (drawn smaller) is surrounded by water molecules with the δ⁻ Oxygen atoms pointing inward; Cl⁻ (drawn larger) is surrounded by water molecules with the δ⁺ Hydrogen atoms pointing inward. These are ion-dipole attractions."
        },
        {
          pts: 1,
          criteria: "Explains that strong ion-dipole attractions between Mg²⁺/Cl⁻ and polar water molecules overcome the ionic lattice energy (and +ΔS favors dispersion).",
          modelAnswer: "Strong ion-dipole interactions formed between hydrated Mg²⁺/Cl⁻ ions and polar water molecules release enough energy (along with favorable entropy increase) to separate the ions from the MgCl₂ crystal lattice."
        },
        {
          pts: 1,
          criteria: "Chooses distillation (both are miscible liquids) and identifies pentane as collecting first due to weaker IMFs (LDF only vs. H-bonding in 1-butanol) and lower boiling point.",
          modelAnswer: "Use distillation (filtration only separates an insoluble solid from a liquid). Pentane collects first because it only has weaker London dispersion forces (BP 36 °C), whereas 1-butanol forms strong hydrogen bonds (BP 118 °C)."
        }
      ],
      trap: "Remember ion ratio AND size in particle drawings: MgCl₂ has TWO Cl⁻ ions for every ONE Mg²⁺ ion, and cations are smaller than anions!"
    },

    // =========================================================================
    // PS25 — MOLARITY, DILUTIONS & BEER'S LAW (6 problems: 3 MCQ, 2 Numeric, 1 FRQ)
    // =========================================================================
    {
      id: "ps25-mcq-1",
      psId: "PS25",
      unit: "soln",
      type: "mcq",
      difficulty: "Core",
      title: "Particulate Concentration Models",
      diagram: "concentrationBeakers",
      prompt: "Using the particulate beaker diagrams above, if you pour <strong>all of Beaker E (25 mL, 2 particles)</strong> into <strong>Beaker D (50 mL, 4 particles)</strong>, how does the molarity of the combined solution compare to Beaker D's original molarity?",
      choices: [
        "It doubles because there are now 6 particles.",
        "It stays the exact same because Beakers D and E already have the same concentration (6 particles / 75 mL = 4 / 50 mL).",
        "It decreases by half because the total volume increased to 75 mL.",
        "It becomes equal to Beaker A's concentration."
      ],
      correctIndex: 1,
      hint: "Compute total particles ÷ total volume: (4 + 2) particles ÷ (50 + 25) mL.",
      explanation: "Beaker D has 4/50 = 0.080 particles/mL and Beaker E has 2/25 = 0.080 particles/mL. Combining two solutions of identical molarity yields 6/75 = 0.080 particles/mL — concentration is an INTENSIVE property!",
      trap: "Combining two identical-molarity solutions increases total moles AND total volume proportionally, so molarity stays unchanged!"
    },
    {
      id: "ps25-mcq-2",
      psId: "PS25",
      unit: "soln",
      type: "mcq",
      difficulty: "AP Exam",
      title: "Beer-Lambert Law Lab Error Analysis",
      prompt: "A student rinses a cuvette with distilled water and forgets to rinse it with the unknown CuSO₄(aq) sample before filling it with the unknown solution. How will the residual water droplets affect the measured absorbance and the calculated [CuSO₄]?",
      choices: [
        "Higher absorbance → calculated [CuSO₄] is too HIGH.",
        "Lower absorbance → calculated [CuSO₄] is too LOW.",
        "No effect on absorbance because water is colorless.",
        "Higher absorbance → calculated [CuSO₄] is too LOW."
      ],
      correctIndex: 1,
      hint: "What do leftover water droplets do to the concentration of the CuSO₄ sample inside the cuvette?",
      explanation: "Residual distilled water dilutes the unknown CuSO₄ sample inside the cuvette. Lower actual concentration produces a LOWER measured absorbance (A = εbc), which makes the student read a concentration that is TOO LOW from the calibration curve.",
      trap: "Contrast the two AP favorites: water inside cuvette → dilutes → A too LOW → [c] too LOW; fingerprints outside cuvette → block light → A too HIGH → [c] too HIGH!"
    },
    {
      id: "ps25-mcq-3",
      psId: "PS25",
      unit: "soln",
      type: "mcq",
      difficulty: "Core",
      title: "Precision Glassware for Solution Preparation",
      prompt: "To prepare <strong>100.0 mL of 0.150 M NaCl(aq)</strong> from solid NaCl with the highest precision, which procedure is correct?",
      choices: [
        "Dissolve 0.877 g NaCl in exactly 100.0 mL of water in a 250 mL beaker.",
        "Place 0.877 g NaCl into a 100.0 mL volumetric flask, dissolve in ~50 mL distilled water, fill with distilled water TO the 100.0 mL calibration mark, cap, and invert.",
        "Pour 100.0 mL of water from a graduated cylinder into a flask, then add 0.877 g NaCl.",
        "Add 0.877 g NaCl to a 100 mL Erlenmeyer flask and fill to the 100 mL line."
      ],
      correctIndex: 1,
      hint: "Molarity is moles per liter of TOTAL SOLUTION (not liters of solvent added), and volumetric flasks are the gold standard.",
      explanation: "A volumetric flask is calibrated to contain an exact total solution volume (100.0 mL). Dissolving the solid first and then adding distilled water TO the calibration mark ensures the final total volume of solution is precisely 100.0 mL.",
      trap: "Never write 'add 100 mL of water' on an AP FRQ — always write 'add distilled water TO the 100.0 mL calibration mark of a volumetric flask'!"
    },
    {
      id: "ps25-num-1",
      psId: "PS25",
      unit: "soln",
      type: "numeric",
      difficulty: "Core",
      title: "Stock Solution Dilution (M₁V₁ = M₂V₂)",
      prompt: "What volume (in <strong>mL</strong>) of a <strong>2.40 M CuSO₄</strong> stock solution is needed to prepare <strong>250.0 mL of 0.300 M CuSO₄</strong>?",
      unitLabel: "mL",
      answer: 31.25,
      tolerancePct: 1.5,
      absTolerance: 0.2,
      displayAnswer: "31.3 mL (or 31.25 mL)",
      hint: "Use M₁V₁ = M₂V₂. Since both volumes can be in mL, solve V₁ = (M₂ × V₂) / M₁.",
      steps: [
        "Set up M₁V₁ = M₂V₂: (2.40 M)(V₁) = (0.300 M)(250.0 mL).",
        "V₁ = (0.300 × 250.0) / 2.40 = 75.0 / 2.40 = 31.25 mL ≈ 31.3 mL."
      ],
      trap: "Sanity check: when diluting a concentrated stock, V₁ MUST be smaller than the final volume V₂ (250 mL)!"
    },
    {
      id: "ps25-num-2",
      psId: "PS25",
      unit: "soln",
      type: "numeric",
      difficulty: "AP Exam",
      title: "Beer-Lambert Law Calculation (A = εbc)",
      prompt: "A colored dye solution has a molar absorptivity of <strong>ε = 125 M⁻¹·cm⁻¹</strong> at λ_max = 520 nm. In a cuvette with path length <strong>b = 1.00 cm</strong>, an unknown sample gives an absorbance of <strong>A = 0.625</strong>. Calculate the dye concentration <strong>c</strong> in <strong>M</strong>.",
      unitLabel: "M",
      answer: 0.005,
      tolerancePct: 2.0,
      absTolerance: 0.0001,
      displayAnswer: "0.00500 M (or 5.00 × 10⁻³ M)",
      hint: "Rearrange A = εbc to solve for c = A / (ε · b). You can enter 0.005 or 5.0e-3.",
      steps: [
        "Beer-Lambert Law: A = ε · b · c.",
        "c = A / (ε · b) = 0.625 / (125 M⁻¹·cm⁻¹ × 1.00 cm) = 0.00500 M (5.00 × 10⁻³ M)."
      ],
      trap: "Check units: M⁻¹·cm⁻¹ × cm = M⁻¹, so dividing unitless A by M⁻¹ yields M!"
    },
    {
      id: "ps25-frq-1",
      psId: "PS25",
      unit: "soln",
      type: "frq",
      difficulty: "AP Exam",
      title: "Dilution Prep & Beer's Law Calibration Curve",
      diagram: "beersLawCurve",
      prompt: "A student needs to prepare a calibration standard of <strong>100.0 mL of 0.080 M CoCl₂(aq)</strong> from a <strong>0.400 M CoCl₂</strong> stock solution, then uses the Beer-Lambert calibration curve above (slope = 4.50 M⁻¹, intercept = 0) to analyze an unknown CoCl₂ sample.",
      parts: [
        { label: "(a)", text: "Calculate the volume of 0.400 M stock solution needed and describe the glassware/steps to prepare the 100.0 mL standard." },
        { label: "(b)", text: "Why should the colorimeter be set to λ_max (around 510 nm for pink CoCl₂) rather than a wavelength where absorbance is very small?" },
        { label: "(c)", text: "The unknown sample gives A = 0.270. Using the calibration line (A = 4.50 · c), calculate [CoCl₂] of the unknown." },
        { label: "(d)", text: "If the student left smudged fingerprints on the outside of the cuvette when measuring the unknown, how would the calculated [CoCl₂] be affected? Explain." }
      ],
      hint: "Part (a): M₁V₁ = M₂V₂ + pipette + 100.0 mL volumetric flask. Part (d): fingerprints block/scatter extra light.",
      rubric: [
        {
          pts: 1,
          criteria: "Computes V₁ = 20.0 mL and names a pipette + 100.0 mL volumetric flask, diluting with distilled water TO the calibration mark and inverting.",
          modelAnswer: "V₁ = (0.080 M)(100.0 mL) / 0.400 M = 20.0 mL. Use a volumetric pipette to transfer 20.0 mL of 0.400 M stock into a 100.0 mL volumetric flask, add distilled water to the 100.0 mL mark, cap, and invert to mix."
        },
        {
          pts: 1,
          criteria: "Explains that λ_max gives maximum sensitivity / largest change in absorbance per unit concentration (minimizing relative error).",
          modelAnswer: "At λ_max, the solution absorbs the most light, producing the steepest calibration slope and highest sensitivity so small concentration differences are accurately distinguished."
        },
        {
          pts: 1,
          criteria: "Calculates [CoCl₂] = 0.270 / 4.50 = 0.060 M.",
          modelAnswer: "c = A / slope = 0.270 / 4.50 M⁻¹ = 0.060 M."
        },
        {
          pts: 1,
          criteria: "States calculated [CoCl₂] is too HIGH because fingerprints scatter/block light, artificially inflating measured absorbance A.",
          modelAnswer: "Too high. Fingerprints block/scatter incident light so less light reaches the detector → artificially higher absorbance reading → calculated concentration is too high."
        }
      ],
      trap: "Always wipe cuvettes with a Kimwipe before inserting into the colorimeter!"
    },

    // =========================================================================
    // PS26 — SOLUBILITY EQUILIBRIUM Ksp (6 problems: 3 MCQ, 2 Numeric, 1 FRQ)
    // =========================================================================
    {
      id: "ps26-mcq-1",
      psId: "PS26",
      unit: "soln",
      type: "mcq",
      difficulty: "AP Exam",
      title: "Comparing Ksp vs. Molar Solubility Across Ion Ratios",
      prompt: "At 25 °C, <strong>AgCl</strong> (1:1 salt) has Ksp = 1.8 × 10⁻¹⁰ and <strong>Ag₂CrO₄</strong> (2:1 salt) has Ksp = 1.1 × 10⁻¹². Which salt has the <strong>GREATER molar solubility (s)</strong> in pure water?",
      choices: [
        "AgCl, because its Ksp value is 100 times larger.",
        "Ag₂CrO₄, because s = (Ksp / 4)^(1/3) ≈ 6.5 × 10⁻⁵ M, which is larger than s = √Ksp ≈ 1.3 × 10⁻⁵ M for AgCl.",
        "They have the exact same molar solubility because both contain Ag⁺.",
        "Neither dissolves at all because Ksp < 1."
      ],
      correctIndex: 1,
      hint: "NEVER compare Ksp directly when ion ratios differ! Solve s = √Ksp (1:1) vs s = (Ksp/4)^(1/3) (2:1).",
      explanation: "For AgCl (1:1): s = √(1.8 × 10⁻¹⁰) = 1.3 × 10⁻⁵ M. For Ag₂CrO₄ (2:1): Ksp = 4s³ → s = (1.1 × 10⁻¹² / 4)^(1/3) = 6.5 × 10⁻⁵ M. Even though Ag₂CrO₄ has a smaller Ksp, its molar solubility is 5× GREATER!",
      trap: "You can ONLY compare Ksp values directly to rank solubility when the salts have the EXACT SAME ion stoichiometry!"
    },
    {
      id: "ps26-mcq-2",
      psId: "PS26",
      unit: "soln",
      type: "mcq",
      difficulty: "Core",
      title: "Common Ion Effect on Solubility vs. Ksp",
      prompt: "Solid PbCl₂ is added to a beaker of <strong>0.20 M NaCl(aq)</strong> instead of pure water at 25 °C. How do the <strong>molar solubility (s)</strong> and <strong>Ksp</strong> of PbCl₂ compare to their values in pure water?",
      choices: [
        "Both molar solubility (s) and Ksp decrease.",
        "Molar solubility (s) decreases, while Ksp remains unchanged.",
        "Molar solubility (s) increases, while Ksp remains unchanged.",
        "Both molar solubility (s) and Ksp remain unchanged."
      ],
      correctIndex: 1,
      hint: "What is the ONLY variable that changes an equilibrium constant Ksp?",
      explanation: "Cl⁻ from NaCl is a common ion, shifting PbCl₂(s) ⇌ Pb²⁺(aq) + 2 Cl⁻(aq) to the LEFT (Le Chatelier) and decreasing molar solubility s. However, Ksp depends ONLY on temperature, so Ksp stays constant at 25 °C!",
      trap: "Common ions change SOLUBILITY (s), NEVER the equilibrium constant Ksp!"
    },
    {
      id: "ps26-mcq-3",
      psId: "PS26",
      unit: "soln",
      type: "mcq",
      difficulty: "AP Exam",
      title: "Effect of Lowering pH (Adding Acid) on Salt Solubility",
      prompt: "Adding strong acid (HNO₃) to lower the pH will <strong>significantly INCREASE</strong> the solubility of which of the following slightly soluble salts?",
      choices: [
        "AgCl(s)",
        "PbBr₂(s)",
        "CaCO₃(s)",
        "AgI(s)"
      ],
      correctIndex: 2,
      hint: "Ask: which salt contains a BASIC anion (conjugate base of a weak acid) that reacts with H⁺?",
      explanation: "CO₃²⁻ is a basic anion (weak base). Adding H⁺ converts CO₃²⁻ into HCO₃⁻ / H₂CO₃, removing CO₃²⁻ from solution and shifting CaCO₃(s) ⇌ Ca²⁺ + CO₃²⁻ to the RIGHT (more dissolves). Cl⁻, Br⁻, and I⁻ are neutral conjugates of strong acids (HCl, HBr, HI), so pH has no effect on them.",
      trap: "Basic anions (OH⁻, CO₃²⁻, F⁻, S²⁻, PO₄³⁻) dissolve MORE in acid; strong-acid anions (Cl⁻, Br⁻, I⁻) are unaffected by pH!"
    },
    {
      id: "ps26-num-1",
      psId: "PS26",
      unit: "soln",
      type: "numeric",
      difficulty: "AP Exam",
      title: "Calculating Ksp for a 1:2 Salt (PbI₂)",
      prompt: "At 25 °C, the molar solubility of <strong>PbI₂(s)</strong> in pure water is <strong>s = 1.3 × 10⁻³ M</strong>. Calculate <strong>Ksp</strong> of PbI₂. (You can enter scientific notation like <code>8.8e-9</code>.)",
      unitLabel: "(unitless)",
      answer: 8.788e-9,
      tolerancePct: 3.0,
      absTolerance: 2e-10,
      displayAnswer: "8.8 × 10⁻⁹",
      hint: "PbI₂(s) ⇌ Pb²⁺ + 2 I⁻ gives [Pb²⁺] = s and [I⁻] = 2s, so Ksp = (s)(2s)² = 4s³!",
      steps: [
        "Dissolution: PbI₂(s) ⇌ Pb²⁺(aq) + 2 I⁻(aq).",
        "[Pb²⁺] = 1.3 × 10⁻³ M; [I⁻] = 2(1.3 × 10⁻³) = 2.6 × 10⁻³ M.",
        "Ksp = [Pb²⁺][I⁻]² = 4s³ = 4(1.3 × 10⁻³)³ = 4(2.197 × 10⁻⁹) = 8.8 × 10⁻⁹."
      ],
      trap: "Remember to BOTH double AND square for 2 I⁻: (2s)² = 4s², then multiply by s to get 4s³ (not 2s³ or s³)!"
    },
    {
      id: "ps26-num-2",
      psId: "PS26",
      unit: "soln",
      type: "numeric",
      difficulty: "AP Exam",
      title: "Molar Solubility in a Common Ion Solution",
      prompt: "Given <strong>Ksp of AgCl = 1.8 × 10⁻¹⁰</strong> at 25 °C, calculate the molar solubility (<strong>s</strong>, in M) of AgCl in a <strong>0.10 M NaCl(aq)</strong> solution. (Enter scientific notation like <code>1.8e-9</code>.)",
      unitLabel: "M",
      answer: 1.8e-9,
      tolerancePct: 3.0,
      absTolerance: 5e-11,
      displayAnswer: "1.8 × 10⁻⁹ M",
      hint: "ICE table: [Ag⁺] = s, [Cl⁻] = 0.10 + s ≈ 0.10. Plug into Ksp = [Ag⁺][Cl⁻]!",
      steps: [
        "AgCl(s) ⇌ Ag⁺(aq) + Cl⁻(aq), with initial [Cl⁻] = 0.10 M from NaCl.",
        "Ksp = (s)(0.10 + s) ≈ (s)(0.10) = 1.8 × 10⁻¹⁰.",
        "s = (1.8 × 10⁻¹⁰) / 0.10 = 1.8 × 10⁻⁹ M (much smaller than 1.3 × 10⁻⁵ M in pure water!)."
      ],
      trap: "Check the small-x assumption: 1.8 × 10⁻⁹ is negligible compared to 0.10 M!"
    },
    {
      id: "ps26-frq-1",
      psId: "PS26",
      unit: "soln",
      type: "frq",
      difficulty: "Challenge",
      title: "Calcium Fluoride (CaF₂) Equilibrium & Precipitation",
      prompt: "Calcium fluoride dissolves according to <strong>CaF₂(s) ⇌ Ca²⁺(aq) + 2 F⁻(aq)</strong> with <strong>Ksp = 4.0 × 10⁻¹¹</strong> at 25 °C.",
      parts: [
        { label: "(a)", text: "Write the Ksp expression for CaF₂(s)." },
        { label: "(b)", text: "Calculate the molar solubility of CaF₂ in pure water at 25 °C." },
        { label: "(c)", text: "Calculate the molar solubility of CaF₂ in 0.10 M NaF(aq) at 25 °C." },
        { label: "(d)", text: "A student mixes 50.0 mL of 2.0 × 10⁻³ M Ca(NO₃)₂(aq) with 50.0 mL of 2.0 × 10⁻³ M NaF(aq). Show by calculation (Q vs. Ksp) whether a CaF₂(s) precipitate forms." }
      ],
      hint: "In part (d), mixing equal volumes DOUBLES total volume (100 mL) and cuts EVERY concentration in HALF before computing Q!",
      rubric: [
        {
          pts: 1,
          criteria: "Writes Ksp = [Ca²⁺][F⁻]² (excluding solid CaF₂ and including exponent 2 on [F⁻]).",
          modelAnswer: "Ksp = [Ca²⁺][F⁻]²."
        },
        {
          pts: 1,
          criteria: "Solves 4s³ = 4.0 × 10⁻¹¹ → s = (1.0 × 10⁻¹¹)^(1/3) = 2.15 × 10⁻⁴ M (or 2.2 × 10⁻⁴ M).",
          modelAnswer: "Ksp = (s)(2s)² = 4s³ = 4.0 × 10⁻¹¹ → s³ = 1.0 × 10⁻¹¹ → s = 2.15 × 10⁻⁴ M (≈ 2.2 × 10⁻⁴ M)."
        },
        {
          pts: 1,
          criteria: "Uses [F⁻] ≈ 0.10 M (not 2×0.10!) to solve s(0.10)² = 4.0 × 10⁻¹¹ → s = 4.0 × 10⁻⁹ M.",
          modelAnswer: "In 0.10 M NaF: [F⁻] = 0.10 + 2s ≈ 0.10 M. Ksp = (s)(0.10)² = 4.0 × 10⁻¹¹ → s = 4.0 × 10⁻¹¹ / 0.010 = 4.0 × 10⁻⁹ M."
        },
        {
          pts: 1,
          criteria: "Dilutes both concentrations by half to 1.0 × 10⁻³ M, calculates Q = (1.0 × 10⁻³)(1.0 × 10⁻³)² = 1.0 × 10⁻⁹, compares Q > Ksp, and concludes a precipitate FORMS.",
          modelAnswer: "After mixing 50 mL + 50 mL = 100 mL, [Ca²⁺] = 1.0 × 10⁻³ M and [F⁻] = 1.0 × 10⁻³ M. Q = (1.0 × 10⁻³)(1.0 × 10⁻³)² = 1.0 × 10⁻⁹. Since Q (1.0 × 10⁻⁹) > Ksp (4.0 × 10⁻¹¹), a CaF₂(s) precipitate FORMS."
        }
      ],
      trap: "TWO classic AP traps in one FRQ: in (c), do NOT double 0.10 M (NaF supplies 0.10 M F⁻ directly, just square it!); in (d), ALWAYS dilute before plugging into Q!"
    }
  ];
})();
