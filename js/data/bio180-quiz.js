/* ==========================================================================
   BIO 180 (Introduction to Biology I) — Original Practice Bank
   Mapped to the 5 course units:
   1. Inorganic Chemistry
   2. Organic Chemistry & Biomolecules
   3. Cell Structure
   4. Cellular Metabolism
   5. Cell Processes
   All questions are 100% original concept/application practice items.
   ========================================================================== */

export const BIO180_TOPICS = [
  'Inorganic Chemistry',
  'Organic Chemistry & Biomolecules',
  'Cell Structure',
  'Cellular Metabolism',
  'Cell Processes',
];

export const BIO180_QUESTIONS = [
  // --- Unit 1: Inorganic Chemistry ---
  {
    id: 'b180-u1-1',
    topic: 'Inorganic Chemistry',
    difficulty: 'Core',
    question:
      'Which statement correctly distinguishes the bonds holding a single water molecule together from the attractions between neighboring water molecules?',
    options: [
      'Hydrogen bonds hold H and O together inside one molecule; ionic bonds link separate molecules.',
      'Polar covalent bonds hold H and O together inside one molecule; hydrogen bonds attract separate molecules.',
      'Nonpolar covalent bonds hold H and O together; van der Waals forces produce water’s high specific heat.',
      'Ionic bonds hold H and O together inside one molecule; covalent bonds form between neighboring molecules.',
    ],
    answer: 1,
    explanation:
      'Because oxygen is more electronegative than hydrogen, electrons are shared unequally inside H₂O (<strong>polar covalent bonds</strong>). The resulting partial charges (δ− on O, δ+ on H) allow <strong>hydrogen bonds</strong> to form <em>between</em> separate water molecules.',
  },
  {
    id: 'b180-u1-2',
    topic: 'Inorganic Chemistry',
    difficulty: 'Application',
    question:
      'A solution’s pH shifts from 7.0 down to 4.0 after adding acid. How did the hydrogen ion concentration [H⁺] change?',
    options: [
      'It decreased by a factor of 3.',
      'It increased by a factor of 3.',
      'It increased by a factor of 1,000.',
      'It decreased by a factor of 1,000.',
    ],
    answer: 2,
    explanation:
      'pH is logarithmic (<code>pH = −log[H⁺]</code>). A drop of 3 pH units means [H⁺] rose by <code>10³ = 1,000×</code>.',
  },
  {
    id: 'b180-u1-3',
    topic: 'Inorganic Chemistry',
    difficulty: 'Application',
    question:
      'A biological buffer consists of a weak acid (HA) and its conjugate base (A⁻). What happens when a small amount of strong acid (H⁺) is added to the buffer?',
    options: [
      'HA donates extra H⁺ ions, causing pH to drop sharply.',
      'A⁻ binds the added H⁺ to form HA, minimizing the pH drop.',
      'The buffer evaporates water so concentration stays constant.',
      'Both HA and A⁻ are completely destroyed.',
    ],
    answer: 1,
    explanation:
      'A buffer resists pH swings by soaking up added H⁺ with its conjugate base (<code>A⁻ + H⁺ → HA</code>) and neutralizing added OH⁻ with its weak acid (<code>HA + OH⁻ → A⁻ + H₂O</code>).',
  },

  // --- Unit 2: Organic Chemistry & Biomolecules ---
  {
    id: 'b180-u2-1',
    topic: 'Organic Chemistry & Biomolecules',
    difficulty: 'Core',
    question:
      'Joining five glucose monomers together into a single unbranched starch fragment requires how many dehydration reactions, and what small molecule is released each time?',
    options: [
      '5 reactions; O₂ released',
      '4 reactions; H₂O released',
      '5 reactions; H₂O released',
      '4 reactions; CO₂ released',
    ],
    answer: 1,
    explanation:
      'Linking <em>n</em> monomers creates <code>n − 1</code> covalent bonds. Joining 5 glucose molecules needs <strong>4 dehydration (condensation) reactions</strong>, each removing one <strong>H₂O</strong> molecule.',
  },
  {
    id: 'b180-u2-2',
    topic: 'Organic Chemistry & Biomolecules',
    difficulty: 'Core',
    question:
      'Which functional group makes a molecule act as an acid in water by donating a proton (H⁺), giving it a negative charge at cellular pH?',
    options: [
      'Amino group (–NH₂)',
      'Hydroxyl group (–OH)',
      'Carboxyl group (–COOH)',
      'Methyl group (–CH₃)',
    ],
    answer: 2,
    explanation:
      'A <strong>carboxyl group (–COOH)</strong> donates H⁺ to become –COO⁻ at physiological pH. Amino groups act as bases (accepting H⁺ to become –NH₃⁺), and methyl groups are nonpolar.',
  },
  {
    id: 'b180-u2-3',
    topic: 'Organic Chemistry & Biomolecules',
    difficulty: 'Application',
    question:
      'A researcher disrupts only the hydrogen bonds in the polypeptide backbone of a folded protein while leaving covalent bonds intact. Which structural levels are directly affected?',
    options: [
      'Primary structure only',
      'Secondary structure (and consequently tertiary folding)',
      'Peptide bonds only',
      'Disulfide bridges only',
    ],
    answer: 1,
    explanation:
      'Alpha helices and beta sheets (<strong>secondary structure</strong>) are stabilized specifically by <em>backbone</em> hydrogen bonds. Unfolding them also alters overall 3D tertiary shape, while covalent peptide bonds (primary) remain intact.',
  },

  // --- Unit 3: Cell Structure ---
  {
    id: 'b180-u3-1',
    topic: 'Cell Structure',
    difficulty: 'Application',
    question:
      'A bacterium adapting to a freezing 5 °C environment needs to prevent its plasma membrane from solidifying. Which phospholipid change BEST maintains membrane fluidity?',
    options: [
      'Longer saturated fatty acid tails',
      'Shorter fatty acid tails with more cis-unsaturated double bonds',
      'Converting cis double bonds into trans double bonds',
      'Replacing all phospholipids with solid saturated fats',
    ],
    answer: 1,
    explanation:
      '<strong>Cis double bonds</strong> create kinks that stop tails from packing tightly, and <strong>shorter tails</strong> weaken van der Waals attractions—both keep membranes fluid in cold conditions.',
  },
  {
    id: 'b180-u3-2',
    topic: 'Cell Structure',
    difficulty: 'Core',
    question:
      'Which feature correctly distinguishes a typical prokaryote from both a eukaryote and a virus?',
    options: [
      'Prokaryotes contain a membrane-bound nucleus, unlike eukaryotes or viruses.',
      'Prokaryotes lack ribosomes completely, just like viruses.',
      'Prokaryotes have ribosomes and a plasma membrane, but lack a membrane-bound nucleus.',
      'Viruses perform cellular respiration independently using their own mitochondria.',
    ],
    answer: 2,
    explanation:
      'Prokaryotes are living cells with a plasma membrane, DNA, and ribosomes—just no nucleus or membrane-bound organelles. Viruses are non-cellular and rely on host ribosomes to replicate.',
  },
  {
    id: 'b180-u3-3',
    topic: 'Cell Structure',
    difficulty: 'Application',
    question:
      'Which sequence accurately traces the pathway of a protein destined to be secreted OUTSIDE an animal cell?',
    options: [
      'Smooth ER → lysosome → mitochondrion → plasma membrane',
      'Rough ER → transport vesicle → Golgi apparatus → secretory vesicle → plasma membrane',
      'Golgi apparatus → rough ER → peroxisome → plasma membrane',
      'Cytosol → nucleus → nucleolus → plasma membrane',
    ],
    answer: 1,
    explanation:
      'Secreted proteins are synthesized into the <strong>rough ER</strong>, bud off in a transport vesicle to the <strong>Golgi</strong> for modification/sorting, and exit via a secretory vesicle fusing with the plasma membrane (exocytosis).',
  },

  // --- Unit 4: Cellular Metabolism ---
  {
    id: 'b180-u4-1',
    topic: 'Cellular Metabolism',
    difficulty: 'Application',
    question:
      'An enzyme-catalyzed reaction is inhibited by a molecule that closely resembles the substrate and binds reversibly to the active site. How does this competitive inhibitor affect Vmax and apparent Km?',
    options: [
      'Vmax decreases; Km stays the same',
      'Vmax stays the same; apparent Km increases',
      'Both Vmax and Km decrease',
      'Both Vmax and Km stay unchanged',
    ],
    answer: 1,
    explanation:
      'Because a <strong>competitive inhibitor</strong> competes at the active site, high substrate concentration can outcompete it—so <strong>Vmax is unchanged</strong>, but you need more substrate to reach half-Vmax (<strong>apparent Km increases</strong>).',
  },
  {
    id: 'b180-u4-2',
    topic: 'Cellular Metabolism',
    difficulty: 'Application',
    question:
      'A chemical uncoupler makes the inner mitochondrial membrane leaky to H⁺ ions so they bypass ATP synthase. What happens immediately to O₂ consumption and ATP production?',
    options: [
      'O₂ consumption stops; ATP production increases.',
      'O₂ consumption decreases; ATP production stays normal.',
      'O₂ consumption continues (or increases); ATP production drops sharply and heat increases.',
      'Both glycolysis and the citric acid cycle stop instantly.',
    ],
    answer: 2,
    explanation:
      'Collapsing the H⁺ gradient stalls ATP synthase while allowing the ETC to keep pumping and consuming <strong>O₂</strong>—releasing the stored energy as <strong>heat</strong> instead of ATP.',
  },
  {
    id: 'b180-u4-3',
    topic: 'Cellular Metabolism',
    difficulty: 'Application',
    question:
      'If a photosynthesizing leaf is suddenly placed in total darkness while CO₂ remains abundant, why does the Calvin cycle stall shortly afterward?',
    options: [
      'Rubisco permanently denatures without light.',
      'It depletes its supply of ATP and NADPH generated by the light-dependent reactions.',
      'CO₂ cannot diffuse in the dark.',
      'Oxygen is immediately consumed by chlorophyll.',
    ],
    answer: 1,
    explanation:
      'Although the Calvin cycle does not absorb photons directly, it relies on <strong>ATP and NADPH</strong> from the light reactions. Once those pools run out, carbon fixation stops.',
  },

  // --- Unit 5: Cell Processes ---
  {
    id: 'b180-u5-1',
    topic: 'Cell Processes',
    difficulty: 'Data / Lab',
    question:
      'An animal cell with an internal total solute concentration of 0.30 M is placed into 0.15 M NaCl (which dissociates into Na⁺ and Cl⁻). Assuming ions cannot cross the membrane, what happens?',
    options: [
      'Water rushes in and the cell swells/lyses.',
      'Water rushes out and the cell shrinks.',
      'No net water movement occurs because 0.15 M NaCl ≈ 0.30 M total particles (isotonic).',
      'Active transport pumps water directly out of the cell.',
    ],
    answer: 2,
    explanation:
      'Watch dissociation on osmosis questions: <code>0.15 M NaCl → 0.15 M Na⁺ + 0.15 M Cl⁻ = 0.30 M total particles</code>. Equal particle concentration means the solution is <strong>isotonic</strong>.',
  },
  {
    id: 'b180-u5-2',
    topic: 'Cell Processes',
    difficulty: 'Core',
    question:
      'During mitosis, which checkpoint ensures that every sister chromatid is properly attached to spindle microtubules before the cell triggers anaphase?',
    options: [
      'G1 restriction checkpoint',
      'G2/M DNA-damage checkpoint',
      'M (spindle) checkpoint',
      'S-phase origin checkpoint',
    ],
    answer: 2,
    explanation:
      'The <strong>M (spindle assembly) checkpoint</strong> pauses cells at metaphase until all kinetochores attach properly to opposite spindle poles, preventing unequal chromosome separation.',
  },
  {
    id: 'b180-u5-3',
    topic: 'Cell Processes',
    difficulty: 'Application',
    question:
      'Why can a tiny amount of a single hormone (like epinephrine) trigger a massive cellular response inside a target liver cell?',
    options: [
      'One receptor permanently becomes a glucose molecule.',
      'Each step in the signal transduction cascade amplifies the signal by activating many downstream molecules.',
      'Hormones bypass membranes and replicate inside mitochondria.',
      'Phosphorylation permanently locks the receptor in the off state.',
    ],
    answer: 1,
    explanation:
      '<strong>Signal amplification</strong> happens during transduction: one activated receptor turns on many G-proteins → many second-messenger molecules (e.g., cAMP) → huge numbers of phosphorylated target enzymes.',
  },
];
