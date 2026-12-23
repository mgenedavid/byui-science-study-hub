/* ==========================================================================
   CHEM 106 (General Chemistry II) — Original ACS-Style Practice Bank
   Note: 100% original questions mapped to core ACS General Chemistry II
   content areas. Never upload official copyrighted ACS exam items.
   ========================================================================== */

export const CHEM106_TOPICS = [
  'Kinetics',
  'Equilibrium',
  'Acids & Bases',
  'Solubility (Ksp)',
  'Thermodynamics',
  'Electrochemistry',
  'IMFs & Colligative',
];

export const CHEM106_QUESTIONS = [
  // --- Kinetics ---
  {
    id: 'c106-1',
    topic: 'Kinetics',
    difficulty: 'Core',
    question:
      'A first-order decomposition reaction has a half-life of 20.0 minutes. If the initial reactant concentration is 1.00 M, how much time is required for the concentration to drop to 0.125 M?',
    options: ['30.0 min', '40.0 min', '60.0 min', '80.0 min'],
    answer: 2,
    explanation:
      'Each half-life cuts the concentration in half: 1.00 M → 0.500 M (1) → 0.250 M (2) → 0.125 M (3). Three half-lives × 20.0 min = <code>60.0 min</code>. Note: first-order half-life is constant and independent of [A]₀.',
  },
  {
    id: 'c106-2',
    topic: 'Kinetics',
    difficulty: 'Core',
    question:
      'For the reaction A + B → products, doubling [A] at constant [B] doubles the initial rate, while doubling [B] at constant [A] quadruples the initial rate. What is the overall reaction order?',
    options: ['1', '2', '3', '4'],
    answer: 2,
    explanation:
      'Rate = k[A]ᵐ[B]ⁿ. Doubling [A] gives 2¹ = 2, so m = 1. Doubling [B] gives 2² = 4, so n = 2. Overall order = m + n = 1 + 2 = <code>3</code>.',
  },
  {
    id: 'c106-3',
    topic: 'Kinetics',
    difficulty: 'ACS Trap',
    question:
      'Why does increasing the temperature of a chemical reaction markedly increase its rate constant k?',
    options: [
      'It lowers the activation energy Eₐ of the rate-determining step.',
      'It makes the enthalpy change ΔH° more negative.',
      'A larger fraction of molecules possess kinetic energy ≥ Eₐ upon collision.',
      'It shifts the reaction mechanism to a lower-order pathway.',
    ],
    answer: 2,
    explanation:
      'Temperature does NOT lower Eₐ (only a catalyst does that). Higher T raises average kinetic energy, exponentially increasing the fraction of collisions surpassing Eₐ in <code>k = A·e^(−Eₐ/RT)</code>.',
  },

  // --- Equilibrium ---
  {
    id: 'c106-4',
    topic: 'Equilibrium',
    difficulty: 'Core',
    question:
      'For N₂(g) + 3H₂(g) ⇌ 2NH₃(g), Kc = 0.50 at a given temperature. If a flask initially contains [N₂] = 1.0 M, [H₂] = 1.0 M, and [NH₃] = 1.0 M, which statement is true?',
    options: [
      'Q = 0.50; the system is already at equilibrium.',
      'Q = 1.0 > Kc; the reaction shifts left to form more N₂ and H₂.',
      'Q = 1.0 > Kc; the reaction shifts right to form more NH₃.',
      'Q = 0.33 < Kc; the reaction shifts right to form more NH₃.',
    ],
    answer: 1,
    explanation:
      '<code>Q = [NH₃]² / ([N₂][H₂]³) = 1.0² / (1.0 × 1.0³) = 1.0</code>. Because Q (1.0) > Kc (0.50), there is too much product, so the reaction proceeds <strong>left</strong> toward reactants.',
  },
  {
    id: 'c106-5',
    topic: 'Equilibrium',
    difficulty: 'Core',
    question:
      'A reversible reaction is exothermic (ΔH° < 0). If the temperature is increased at constant pressure, how do the equilibrium position and equilibrium constant K change?',
    options: [
      'Shifts left; K decreases',
      'Shifts right; K increases',
      'Shifts left; K stays unchanged',
      'Shifts right; K decreases',
    ],
    answer: 0,
    explanation:
      'Treat heat as a product in an exothermic reaction. Adding heat stresses the product side, shifting equilibrium <strong>left</strong>—and temperature is the ONLY factor that changes K, making <code>K decrease</code>.',
  },
  {
    id: 'c106-6',
    topic: 'Equilibrium',
    difficulty: 'ACS Trap',
    question:
      'For the gas-phase equilibrium 2SO₂(g) + O₂(g) ⇌ 2SO₃(g), how does Kp relate to Kc?',
    options: [
      'Kp = Kc',
      'Kp = Kc(RT)',
      'Kp = Kc(RT)⁻¹',
      'Kp = Kc(RT)⁻²',
    ],
    answer: 2,
    explanation:
      'Use <code>Kp = Kc(RT)^Δn</code>, where Δn = (moles gas products) − (moles gas reactants) = 2 − (2 + 1) = −1. Therefore <code>Kp = Kc(RT)⁻¹</code>.',
  },

  // --- Acids & Bases ---
  {
    id: 'c106-7',
    topic: 'Acids & Bases',
    difficulty: 'Core',
    question:
      'What is the pH of a 0.10 M solution of a monoprotic weak acid HA with Ka = 1.0 × 10⁻⁵?',
    options: ['1.00', '2.50', '3.00', '5.00'],
    answer: 2,
    explanation:
      'By the small-x approximation: <code>[H⁺] = √(Ka · [HA]₀) = √(1.0 × 10⁻⁵ × 0.10) = √(1.0 × 10⁻⁶) = 1.0 × 10⁻³ M</code>. Thus pH = −log(1.0 × 10⁻³) = <code>3.00</code>.',
  },
  {
    id: 'c106-8',
    topic: 'Acids & Bases',
    difficulty: 'Core',
    question:
      'An acetic acid/acetate buffer (pKa = 4.76) contains [CH₃COO⁻] = 0.50 M and [CH₃COOH] = 0.050 M. What is the buffer pH?',
    options: ['3.76', '4.76', '5.76', '6.76'],
    answer: 2,
    explanation:
      'Henderson–Hasselbalch: <code>pH = pKa + log([A⁻]/[HA]) = 4.76 + log(0.50 / 0.050) = 4.76 + log(10) = 5.76</code>.',
  },
  {
    id: 'c106-9',
    topic: 'Acids & Bases',
    difficulty: 'ACS Trap',
    question:
      'Which aqueous 0.10 M salt solution will have the HIGHEST pH at 25 °C?',
    options: ['NH₄Cl', 'NaCl', 'NaF', 'FeCl₃'],
    answer: 2,
    explanation:
      'NH₄Cl and FeCl₃ produce acidic solutions (pH < 7). NaCl is neutral (pH = 7). <code>NaF</code> contains F⁻, the conjugate base of weak acid HF, so F⁻ hydrolyzes water to produce OH⁻ (basic, pH > 7).',
  },

  // --- Solubility (Ksp) ---
  {
    id: 'c106-10',
    topic: 'Solubility (Ksp)',
    difficulty: 'Core',
    question:
      'If the molar solubility (s) of PbCl₂ in pure water is 1.0 × 10⁻² M, what is the Ksp of PbCl₂?',
    options: ['1.0 × 10⁻⁴', '2.0 × 10⁻⁴', '1.0 × 10⁻⁶', '4.0 × 10⁻⁶'],
    answer: 3,
    explanation:
      'PbCl₂(s) ⇌ Pb²⁺ + 2Cl⁻ gives <code>Ksp = [Pb²⁺][Cl⁻]² = (s)(2s)² = 4s³</code>. Plugging in s = 1.0 × 10⁻² M yields <code>4 × (1.0 × 10⁻⁶) = 4.0 × 10⁻⁶</code>.',
  },
  {
    id: 'c106-11',
    topic: 'Solubility (Ksp)',
    difficulty: 'ACS Trap',
    question:
      'Solid NaCl is added to a saturated aqueous solution of AgCl at constant temperature. What happens to the molar solubility of AgCl and its Ksp?',
    options: [
      'Solubility increases; Ksp increases',
      'Solubility decreases; Ksp stays the same',
      'Solubility decreases; Ksp decreases',
      'Both stay the same',
    ],
    answer: 1,
    explanation:
      'Adding Cl⁻ (common ion) shifts AgCl(s) ⇌ Ag⁺ + Cl⁻ <strong>left</strong>, lowering AgCl solubility. Because temperature is unchanged, <code>Ksp remains constant</code>.',
  },

  // --- Thermodynamics ---
  {
    id: 'c106-12',
    topic: 'Thermodynamics',
    difficulty: 'Core',
    question:
      'A reaction has ΔH° > 0 and ΔS° > 0. Under what temperature condition is it thermodynamically spontaneous (ΔG° < 0)?',
    options: [
      'Spontaneous at all temperatures',
      'Nonspontaneous at all temperatures',
      'Spontaneous only at high temperatures',
      'Spontaneous only at low temperatures',
    ],
    answer: 2,
    explanation:
      'From <code>ΔG° = ΔH° − TΔS°</code>, when both ΔH° and ΔS° are positive, the favorable −TΔS° term outweighs the positive ΔH° only at <strong>high temperatures</strong> (T > ΔH°/ΔS°).',
  },
  {
    id: 'c106-13',
    topic: 'Thermodynamics',
    difficulty: 'Core',
    question:
      'Which relationship between ΔG° and the equilibrium constant K is correct?',
    options: [
      'If K > 1, then ΔG° > 0',
      'If K = 1, then ΔG° = 0',
      'If K < 1, then ΔG° < 0',
      'If K = 0, then ΔG° = −1',
    ],
    answer: 1,
    explanation:
      '<code>ΔG° = −RT ln K</code>. When K = 1, ln(1) = 0, so <code>ΔG° = 0</code>. Products favored (K > 1) corresponds to negative ΔG°.',
  },
  {
    id: 'c106-14',
    topic: 'Thermodynamics',
    difficulty: 'Core',
    question:
      'Which process has the LARGEST positive entropy change (ΔS > 0)?',
    options: [
      '2H₂(g) + O₂(g) → 2H₂O(g)',
      'CO₂(g) → CO₂(s)',
      '2H₂O(l) → 2H₂(g) + O₂(g)',
      'N₂(g, 2 L) → N₂(g, 1 L)',
    ],
    answer: 2,
    explanation:
      'Entropy increases most dramatically when moles of gas increase. Converting 2 mol of liquid into <strong>3 mol of gas</strong> (2H₂ + O₂) gives a strongly positive ΔS.',
  },

  // --- Electrochemistry ---
  {
    id: 'c106-15',
    topic: 'Electrochemistry',
    difficulty: 'Core',
    question:
      'Given E°(Cu²⁺/Cu) = +0.34 V and E°(Zn²⁺/Zn) = −0.76 V, what is E°cell for the spontaneous galvanic cell Zn(s) + Cu²⁺(aq) → Zn²⁺(aq) + Cu(s)?',
    options: ['+0.42 V', '−0.42 V', '+1.10 V', '−1.10 V'],
    answer: 2,
    explanation:
      'Cu²⁺ is reduced (cathode) and Zn is oxidized (anode). Use <code>E°cell = E°cathode − E°anode = (+0.34) − (−0.76) = +1.10 V</code>. Never multiply E° by stoichiometric coefficients!',
  },
  {
    id: 'c106-16',
    topic: 'Electrochemistry',
    difficulty: 'ACS Trap',
    question:
      'In a working galvanic (voltaic) cell, which statement correctly describes electron and ion movement?',
    options: [
      'Electrons flow from cathode to anode through the wire; cations move toward the anode.',
      'Electrons flow from anode to cathode through the wire; anions move toward the anode.',
      'Electrons flow through the salt bridge from anode to cathode.',
      'Cations and anions do not migrate until the cell reaches equilibrium.',
    ],
    answer: 1,
    explanation:
      'Electrons always flow <strong>anode → cathode</strong> in the external wire (never through the salt bridge). To maintain charge neutrality, <strong>anions migrate toward the anode</strong> and cations toward the cathode.',
  },

  // --- IMFs & Colligative ---
  {
    id: 'c106-17',
    topic: 'IMFs & Colligative',
    difficulty: 'Core',
    question:
      'Arrange propane (CH₃CH₂CH₃), dimethyl ether (CH₃OCH₃), and ethanol (CH₃CH₂OH) in order of INCREASING normal boiling point.',
    options: [
      'Ethanol < dimethyl ether < propane',
      'Dimethyl ether < propane < ethanol',
      'Propane < dimethyl ether < ethanol',
      'Propane < ethanol < dimethyl ether',
    ],
    answer: 2,
    explanation:
      'All have similar molar mass (~44–46 g/mol). Propane has only dispersion forces (lowest bp); dimethyl ether adds dipole–dipole; ethanol forms hydrogen bonds (highest bp).',
  },
  {
    id: 'c106-18',
    topic: 'IMFs & Colligative',
    difficulty: 'ACS Trap',
    question:
      'Which 0.10 m aqueous solution will exhibit the HIGHEST boiling point?',
    options: [
      'Glucose (C₆H₁₂O₆)',
      'NaCl',
      'CaCl₂',
      'All three have the same boiling point because molality is equal.',
    ],
    answer: 2,
    explanation:
      '<code>ΔTb = i · Kb · m</code>. Boiling point elevation depends on total dissolved particles (van ’t Hoff factor i): CaCl₂ (i ≈ 3) > NaCl (i ≈ 2) > glucose (i = 1).',
  },
];
