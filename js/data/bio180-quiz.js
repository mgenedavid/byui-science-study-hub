/* ==========================================================================
   BIO 180 (Introduction to Biology I) — Original TA-Style Practice Bank
   Application & reasoning questions written originally to mirror exam
   style and common misconceptions (never actual past/current exam items).
   ========================================================================== */

export const BIO180_TOPICS = [
  'Macromolecules & Membranes',
  'Cellular Energetics',
  'Cell Division & Genetics',
  'Molecular Biology',
];

export const BIO180_QUESTIONS = [
  // --- Macromolecules & Membranes ---
  {
    id: 'b180-1',
    topic: 'Macromolecules & Membranes',
    difficulty: 'Application',
    question:
      'A researcher disrupts only the hydrogen bonds in the backbone of a folded polypeptide while leaving all R-group interactions and covalent bonds intact. Which levels of protein structure are directly affected?',
    options: [
      'Primary structure only',
      'Secondary structure (and consequently tertiary folding)',
      'Peptide bonds only',
      'Disulfide bridges in tertiary structure only',
    ],
    answer: 1,
    explanation:
      'Alpha helices and beta sheets (<strong>secondary structure</strong>) are stabilized specifically by <em>backbone</em> hydrogen bonds. Losing them also disrupts overall 3D tertiary folding, while covalent peptide bonds (primary) and disulfide bridges remain intact.',
  },
  {
    id: 'b180-2',
    topic: 'Macromolecules & Membranes',
    difficulty: 'Data / Lab',
    question:
      'An animal cell with an internal solute concentration of 0.30 M is placed into a beaker containing 0.15 M NaCl (which dissociates into Na⁺ and Cl⁻). Assuming the membrane is impermeable to Na⁺ and Cl⁻, what happens to the cell?',
    options: [
      'Water rushes in and the cell swells/lyses.',
      'Water rushes out and the cell shrinks.',
      'No net water movement occurs because 0.15 M NaCl ≈ 0.30 M total particles (isotonic).',
      'Active transport immediately pumps water out of the cell.',
    ],
    answer: 2,
    explanation:
      'Classic BIO 180 exam trap! Dissociation matters for osmosis: <code>0.15 M NaCl → 0.15 M Na⁺ + 0.15 M Cl⁻ = 0.30 M total particles</code>. Because total particle concentration matches inside and outside, it is <strong>isotonic</strong> with no net water movement.',
  },
  {
    id: 'b180-3',
    topic: 'Macromolecules & Membranes',
    difficulty: 'Application',
    question:
      'A mutant bacterium living at 5 °C needs to keep its plasma membrane fluid. Which fatty acid adjustment would BEST prevent the membrane from solidifying?',
    options: [
      'Longer saturated fatty acid tails',
      'Shorter tails with more cis-unsaturated double bonds',
      'Converting all double bonds from cis to trans',
      'Removing phospholipids completely',
    ],
    answer: 1,
    explanation:
      '<strong>Cis double bonds</strong> introduce kinks that prevent tight packing, and <strong>shorter chains</strong> weaken van der Waals interactions—both keep membranes fluid in cold temperatures.',
  },

  // --- Cellular Energetics ---
  {
    id: 'b180-4',
    topic: 'Cellular Energetics',
    difficulty: 'Application',
    question:
      'A toxin pokes holes in the inner mitochondrial membrane, allowing H⁺ ions to leak freely back into the matrix without passing through ATP synthase. What is the immediate effect on oxygen consumption and ATP synthesis?',
    options: [
      'O₂ consumption stops; ATP synthesis increases.',
      'O₂ consumption decreases; ATP synthesis stays normal.',
      'O₂ consumption continues (or increases); ATP synthesis drops sharply and heat increases.',
      'Both glycolysis and the citric acid cycle shut down immediately.',
    ],
    answer: 2,
    explanation:
      'This is an <strong>uncoupler</strong> (like brown fat UCP1 / DNP). Without a steep H⁺ gradient, ATP synthase stalls—and the ETC actually runs <em>faster</em> consuming O₂ while releasing energy as heat.',
  },
  {
    id: 'b180-5',
    topic: 'Cellular Energetics',
    difficulty: 'Core',
    question:
      'In eukaryotic cells, where does the carbon atom released as CO₂ during pyruvate oxidation and the citric acid cycle ultimately go?',
    options: [
      'It stays in the mitochondrial matrix to build ATP directly.',
      'It is reduced to water by the electron transport chain.',
      'It diffuses out of the cell as waste CO₂ (while O₂ accepts electrons to form H₂O).',
      'It is incorporated into NADH.',
    ],
    answer: 2,
    explanation:
      'Don’t confuse carbon fate with oxygen fate! Carbon leaves as <strong>CO₂</strong>; oxygen (O₂) is the final electron acceptor at Complex IV and becomes <strong>H₂O</strong>.',
  },
  {
    id: 'b180-6',
    topic: 'Cellular Energetics',
    difficulty: 'Application',
    question:
      'If a plant is placed in the dark after a burst of bright light, why does the Calvin cycle stop shortly afterward even when plenty of CO₂ is available?',
    options: [
      'Rubisco is permanently denatured in darkness.',
      'It runs out of ATP and NADPH supplied by the light-dependent reactions.',
      'Water cannot enter the stomata in the dark.',
      'Chlorophyll immediately releases all stored glucose.',
    ],
    answer: 1,
    explanation:
      'Although the Calvin cycle does not absorb photons directly, it consumes <strong>ATP and NADPH</strong> made by the light reactions. Once those pools drain, carbon fixation stalls.',
  },

  // --- Cell Division & Genetics ---
  {
    id: 'b180-7',
    topic: 'Cell Division & Genetics',
    difficulty: 'Application',
    question:
      'A diploid organism has 2n = 12 chromosomes. At the end of Meiosis I (after telophase I & cytokinesis), how many chromosomes and sister chromatids are in each daughter cell?',
    options: [
      '12 chromosomes, 24 chromatids',
      '6 chromosomes, 12 chromatids',
      '6 chromosomes, 6 chromatids',
      '12 chromosomes, 12 chromatids',
    ],
    answer: 1,
    explanation:
      'Meiosis I separates <em>homologous pairs</em>, cutting ploidy in half (12 → <strong>6 chromosomes</strong>). Sister chromatids remain attached until Meiosis II, so each cell has 6 × 2 = <strong>12 chromatids</strong>.',
  },
  {
    id: 'b180-8',
    topic: 'Cell Division & Genetics',
    difficulty: 'Application',
    question:
      'In a cross AaBb × AaBb (independent assortment, complete dominance), what fraction of offspring are expected to show the dominant phenotype for A AND the recessive phenotype for b (A_bb)?',
    options: ['1/16', '3/16', '6/16', '9/16'],
    answer: 1,
    explanation:
      'Treat each gene separately with the multiplication rule: P(A_) = 3/4, P(bb) = 1/4. Multiply: (3/4) × (1/4) = <code>3/16</code>. Way faster than drawing a 16-box Punnett square!',
  },
  {
    id: 'b180-9',
    topic: 'Cell Division & Genetics',
    difficulty: 'Data / Lab',
    question:
      'Two unaffected parents have a daughter affected by a rare genetic trait. Assuming complete penetrance and no new mutation, what is the MOST likely mode of inheritance?',
    options: [
      'Autosomal dominant',
      'Autosomal recessive',
      'X-linked dominant',
      'Y-linked',
    ],
    answer: 1,
    explanation:
      'Unaffected parents having an affected child rules out dominant traits (parents would have to show it). Because the affected child is a daughter with an unaffected father, X-linked recessive is also ruled out—leaving <strong>autosomal recessive</strong>.',
  },

  // --- Molecular Biology ---
  {
    id: 'b180-10',
    topic: 'Molecular Biology',
    difficulty: 'Application',
    question:
      'Why must the lagging strand of DNA be synthesized discontinuously as Okazaki fragments?',
    options: [
      'DNA ligase can only join fragments on one strand.',
      'DNA helicase unwinds the lagging strand more slowly.',
      'DNA polymerase can only add nucleotides to a free 3′-OH end (5′ → 3′ synthesis).',
      'RNA primase cannot bind near the replication fork origin.',
    ],
    answer: 2,
    explanation:
      'Because the two strands are antiparallel and DNA polymerase strictly synthesizes <strong>5′ → 3′</strong>, the lagging strand must synthesize away from the moving fork in short Okazaki fragments.',
  },
  {
    id: 'b180-11',
    topic: 'Molecular Biology',
    difficulty: 'Application',
    question:
      'A single-base substitution inside a protein-coding exon changes a UAC codon (Tyr) into a UAG codon (Stop). What type of mutation is this, and what is its typical effect?',
    options: [
      'Silent mutation — identical protein',
      'Missense mutation — one amino acid swapped',
      'Nonsense mutation — premature stop codon producing a truncated protein',
      'Frameshift mutation — shifts every downstream codon',
    ],
    answer: 2,
    explanation:
      'A substitution creating a premature stop codon (UAA, UAG, or UGA) is a <strong>nonsense mutation</strong>, typically producing a shortened, nonfunctional polypeptide.',
  },
  {
    id: 'b180-12',
    topic: 'Molecular Biology',
    difficulty: 'Core',
    question:
      'Which statement accurately distinguishes eukaryotic mRNA processing from prokaryotic gene expression?',
    options: [
      'Prokaryotes add a 5′ cap and poly-A tail before translation.',
      'Eukaryotes transcribe and translate the exact same mRNA molecule simultaneously in the cytoplasm.',
      'Eukaryotic pre-mRNA undergoes 5′ capping, 3′ polyadenylation, and intron splicing before leaving the nucleus.',
      'Introns are translated into functional domains in both groups.',
    ],
    answer: 2,
    explanation:
      'Eukaryotes separate transcription (nucleus) from translation (cytoplasm), allowing time for <strong>5′ cap</strong>, <strong>poly-A tail</strong>, and <strong>splicing out introns</strong> prior to nuclear export.',
  },
];
