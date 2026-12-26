// CBSE Class 10 Science, one lesson per chapter of the current NCERT textbook, for the February to March board exams.
// Original explanations written for StudyFox; chapter names follow the NCERT book so students can find their chapter.
// Practice questions for each chapter live in supabase/seed/unit-bank/cbse-10-science.txt (unit = lesson title).
import { rule, tip, worked, table } from './lesson-kit.js';

export const CBSE_COURSES = [
  {
    id: 'cbse-10-science',
    subject: 'Science',
    icon: 'flask',
    title: 'CBSE Class 10 Science (NCERT)',
    blurb: 'Every chapter of the NCERT Class 10 Science book, explained simply, with board-style practice questions for each chapter.',
    level: 'CBSE Class 10 · Board exams',
    lessons: [
      {
        id: 'ch1-chemical-reactions',
        title: 'Ch 1: Chemical Reactions and Equations',
        mins: 7,
        body: `
<p>In a <b>chemical reaction</b>, substances (reactants) change into new substances (products). Signs that a reaction happened: a gas is given off, a precipitate forms, the colour changes, or the temperature changes.</p>
<h3>Balancing equations</h3>
<p>Atoms are never created or destroyed, so both sides of an equation must have the same number of each atom (the <b>law of conservation of mass</b>). Change only the numbers in front (coefficients), never the small subscripts.</p>
${worked('Example', '<p>Balance $\\text{Fe} + \\text{H}_2\\text{O} \\rightarrow \\text{Fe}_3\\text{O}_4 + \\text{H}_2$.</p><p>Fe: put 3 in front of Fe. O: put 4 in front of H<sub>2</sub>O. H: now 8 H on the left, so put 4 in front of H<sub>2</sub>.</p><p>$3\\text{Fe} + 4\\text{H}_2\\text{O} \\rightarrow \\text{Fe}_3\\text{O}_4 + 4\\text{H}_2$</p>')}
<h3>Types of reactions</h3>
${table(['Type', 'What happens', 'Example'], [
  ['Combination', 'Two or more substances form one', '$\\text{CaO} + \\text{H}_2\\text{O} \\rightarrow \\text{Ca(OH)}_2$'],
  ['Decomposition', 'One substance breaks into two or more (by heat, light or electricity)', '$\\text{CaCO}_3 \\rightarrow \\text{CaO} + \\text{CO}_2$'],
  ['Displacement', 'A more reactive element pushes out a less reactive one', '$\\text{Fe} + \\text{CuSO}_4 \\rightarrow \\text{FeSO}_4 + \\text{Cu}$'],
  ['Double displacement', 'Two compounds swap partners, often giving a precipitate', '$\\text{Na}_2\\text{SO}_4 + \\text{BaCl}_2 \\rightarrow \\text{BaSO}_4\\downarrow + 2\\text{NaCl}$'],
])}
${rule('<b>Oxidation</b> is gain of oxygen (or loss of hydrogen). <b>Reduction</b> is loss of oxygen (or gain of hydrogen). When both happen together, it is a <b>redox</b> reaction.')}
<p><b>Corrosion</b> (like rusting of iron) and <b>rancidity</b> (oils and fats going stale) are everyday effects of oxidation. Painting, galvanising and storing food in airtight containers or with nitrogen slow them down.</p>
${tip('Exothermic reactions release heat (burning, respiration). Endothermic reactions absorb heat (decomposing calcium carbonate needs heating).')}`,
        check: { q: 'In $\\text{CuO} + \\text{H}_2 \\rightarrow \\text{Cu} + \\text{H}_2\\text{O}$, which substance is oxidised?', choices: ['$\\text{H}_2$', '$\\text{CuO}$', '$\\text{Cu}$', '$\\text{H}_2\\text{O}$'], answer: 0, why: 'Hydrogen gains oxygen to become water, so it is oxidised. Copper oxide loses oxygen, so it is reduced.' },
      },
      {
        id: 'ch2-acids-bases-salts',
        title: 'Ch 2: Acids, Bases and Salts',
        mins: 7,
        body: `
<p><b>Acids</b> taste sour, turn blue litmus red, and give H<sup>+</sup> ions in water. <b>Bases</b> taste bitter, feel soapy, turn red litmus blue, and give OH<sup>−</sup> ions in water. Bases that dissolve in water are called <b>alkalis</b>.</p>
${table(['Indicator', 'In acid', 'In base'], [['Litmus', 'Red', 'Blue'], ['Phenolphthalein', 'Colourless', 'Pink'], ['Methyl orange', 'Red', 'Yellow']])}
<h3>Key reactions</h3>
<ul>
  <li>Acid + metal → salt + hydrogen gas (the gas burns with a pop).</li>
  <li>Acid + metal carbonate or hydrogencarbonate → salt + water + carbon dioxide (turns lime water milky).</li>
  <li>Acid + base → salt + water. This is <b>neutralisation</b>.</li>
</ul>
${rule('<b>pH scale</b>: 0 to 14. Below 7 is acidic, 7 is neutral, above 7 is basic. Each step down means 10 times more H<sup>+</sup> ions.')}
<p>pH matters in daily life: our stomach makes hydrochloric acid, antacids neutralise extra acid, tooth decay starts when mouth pH falls below about 5.5, and farmers treat acidic soil with lime.</p>
<h3>Important salts</h3>
${table(['Common name', 'Formula', 'Use'], [
  ['Baking soda', '$\\text{NaHCO}_3$', 'Cooking, antacids, fire extinguishers'],
  ['Washing soda', '$\\text{Na}_2\\text{CO}_3\\cdot10\\text{H}_2\\text{O}$', 'Cleaning, removing hardness of water'],
  ['Bleaching powder', '$\\text{CaOCl}_2$', 'Disinfecting water, bleaching cloth'],
  ['Plaster of Paris', '$\\text{CaSO}_4\\cdot\\frac{1}{2}\\text{H}_2\\text{O}$', 'Plaster for broken bones, statues'],
])}
${tip('Always add acid to water slowly, never water to acid: diluting is very exothermic and the mixture can splash.')}`,
        check: { q: 'A solution turns phenolphthalein pink. What could its pH be?', choices: ['10', '7', '4', '1'], answer: 0, why: 'Phenolphthalein turns pink only in basic solutions, which have pH above 7.' },
      },
      {
        id: 'ch3-metals-non-metals',
        title: 'Ch 3: Metals and Non-metals',
        mins: 7,
        body: `
<p><b>Metals</b> are usually shiny, hard, malleable (beaten into sheets), ductile (drawn into wires), good conductors of heat and electricity, and sonorous. <b>Non-metals</b> are usually dull, brittle and poor conductors. Exceptions are popular in exams: mercury is a liquid metal, sodium and potassium are soft, graphite (a non-metal) conducts electricity, and iodine is shiny.</p>
<h3>Reactivity series (most to least reactive)</h3>
<p>K &gt; Na &gt; Ca &gt; Mg &gt; Al &gt; Zn &gt; Fe &gt; Pb &gt; [H] &gt; Cu &gt; Hg &gt; Ag &gt; Au</p>
${rule('A metal higher in the series displaces a metal lower down from its salt solution. Metals above hydrogen release hydrogen from dilute acids.')}
<ul>
  <li>Metals + oxygen → metal oxides, which are <b>basic</b>. Some, like Al<sub>2</sub>O<sub>3</sub> and ZnO, are <b>amphoteric</b> (react with both acids and bases).</li>
  <li>Non-metal oxides are usually <b>acidic</b>, like SO<sub>2</sub> and CO<sub>2</sub>.</li>
</ul>
<h3>Ionic compounds</h3>
<p>Metals lose electrons and non-metals gain them, forming ions held by strong electrostatic forces. Ionic compounds have high melting points, dissolve in water, and conduct electricity when molten or dissolved, but not as solids.</p>
<h3>Getting metals from ores</h3>
${table(['Reactivity', 'Method', 'Example'], [
  ['High (K to Al)', 'Electrolysis of the molten compound', 'Sodium, aluminium'],
  ['Middle (Zn to Pb)', 'Roasting (sulphide ores) or calcination (carbonate ores), then reduction with carbon', 'Zinc'],
  ['Low (Cu, Hg)', 'Heating the ore alone', 'Mercury from cinnabar'],
])}
${tip('Remember: roasting is heating in excess air (for sulphides); calcination is heating with little or no air (for carbonates).')}`,
        check: { q: 'Which metal will NOT displace copper from copper sulphate solution?', choices: ['Silver', 'Zinc', 'Iron', 'Magnesium'], answer: 0, why: 'Silver is below copper in the reactivity series, so it cannot push copper out. Zinc, iron and magnesium are all above copper.' },
      },
      {
        id: 'ch4-carbon-compounds',
        title: 'Ch 4: Carbon and its Compounds',
        mins: 8,
        body: `
<p>Carbon has 4 valence electrons. It can't easily gain or lose 4, so it <b>shares</b> electrons, forming <b>covalent bonds</b>. Covalent compounds have low melting points and do not conduct electricity.</p>
${rule('Carbon forms so many compounds because of <b>catenation</b> (bonding to other carbon atoms in long chains, branches and rings) and <b>tetravalency</b> (four bonds per atom).')}
<h3>Hydrocarbons</h3>
${table(['Family', 'Bond', 'General formula', 'Example'], [
  ['Alkanes (saturated)', 'Single C–C', '$\\text{C}_n\\text{H}_{2n+2}$', 'Methane $\\text{CH}_4$'],
  ['Alkenes (unsaturated)', 'One C=C', '$\\text{C}_n\\text{H}_{2n}$', 'Ethene $\\text{C}_2\\text{H}_4$'],
  ['Alkynes (unsaturated)', 'One C≡C', '$\\text{C}_n\\text{H}_{2n-2}$', 'Ethyne $\\text{C}_2\\text{H}_2$'],
])}
<p>A <b>homologous series</b> is a family where each member differs from the next by $\\text{CH}_2$ (14 u). Members share chemical properties; physical properties change gradually.</p>
<p><b>Functional groups</b> decide a compound's behaviour: alcohol (–OH), aldehyde (–CHO), ketone (C=O inside the chain), carboxylic acid (–COOH), halogen (–Cl, –Br).</p>
<h3>Important reactions</h3>
<ul>
  <li><b>Combustion</b>: carbon compounds burn in oxygen to give CO<sub>2</sub>, water, heat and light.</li>
  <li><b>Oxidation</b>: ethanol → ethanoic acid using alkaline KMnO<sub>4</sub>.</li>
  <li><b>Addition</b>: unsaturated oils + hydrogen (nickel catalyst) → saturated fats (hydrogenation).</li>
  <li><b>Substitution</b>: methane + chlorine in sunlight → chloromethane + HCl.</li>
  <li><b>Esterification</b>: ethanoic acid + ethanol (acid catalyst) → sweet-smelling ester + water.</li>
</ul>
${tip('Soaps clean because each molecule has a water-loving ionic end and an oil-loving carbon tail. The tails surround oil, forming micelles that rinse away. Detergents still work in hard water; soaps form scum.')}`,
        check: { q: 'Which of these is an unsaturated hydrocarbon?', choices: ['$\\text{C}_3\\text{H}_6$', '$\\text{C}_3\\text{H}_8$', '$\\text{CH}_4$', '$\\text{C}_2\\text{H}_6$'], answer: 0, why: '$\\text{C}_3\\text{H}_6$ fits $\\text{C}_n\\text{H}_{2n}$, an alkene with a double bond. The others fit $\\text{C}_n\\text{H}_{2n+2}$, so they are saturated alkanes.' },
      },
      {
        id: 'ch5-life-processes',
        title: 'Ch 5: Life Processes',
        mins: 9,
        body: `
<p>Life processes keep an organism alive: nutrition, respiration, transportation and excretion.</p>
<h3>Nutrition</h3>
<ul>
  <li><b>Autotrophs</b> (green plants) make food by <b>photosynthesis</b>: $6\\text{CO}_2 + 6\\text{H}_2\\text{O} \\xrightarrow{\\text{sunlight, chlorophyll}} \\text{C}_6\\text{H}_{12}\\text{O}_6 + 6\\text{O}_2$. Gases move through <b>stomata</b>.</li>
  <li><b>Heterotrophs</b> (animals, fungi) take in ready-made food.</li>
  <li>Human digestion: mouth (salivary amylase breaks starch) → stomach (HCl and pepsin start protein digestion) → small intestine (bile emulsifies fats; pancreatic and intestinal enzymes finish digestion; <b>villi</b> absorb food) → large intestine (absorbs water).</li>
</ul>
<h3>Respiration</h3>
${table(['Type', 'Where', 'Products', 'Energy'], [
  ['Aerobic', 'Mitochondria, with oxygen', 'CO<sub>2</sub> + water', 'A lot'],
  ['Anaerobic (yeast)', 'Cytoplasm, no oxygen', 'Ethanol + CO<sub>2</sub>', 'Little'],
  ['Anaerobic (muscles)', 'Cytoplasm, short of oxygen', 'Lactic acid (causes cramps)', 'Little'],
])}
<p>Glucose is first broken into <b>pyruvate</b> in the cytoplasm. The energy is stored as <b>ATP</b>. In humans, air reaches the <b>alveoli</b> of the lungs, where oxygen enters the blood.</p>
<h3>Transportation</h3>
<p>The human heart has <b>four chambers</b>, which keeps oxygen-rich and oxygen-poor blood apart (<b>double circulation</b>). Arteries carry blood away from the heart; veins bring it back and have valves. Plants use <b>xylem</b> (water and minerals, upward) and <b>phloem</b> (food, in both directions, called translocation). Transpiration pulls water up the xylem.</p>
<h3>Excretion</h3>
<p>The <b>nephron</b> is the filtering unit of the kidney. Blood is filtered in the glomerulus, useful substances are reabsorbed, and urine collects. Plants lose waste through leaves that fall, gums and resins.</p>
${tip('Board answers often ask for a labelled diagram: practise the human digestive system, the heart, the nephron and the stomata.')}`,
        check: { q: 'Where is most digested food absorbed in humans?', choices: ['Small intestine', 'Stomach', 'Large intestine', 'Oesophagus'], answer: 0, why: 'The small intestine\'s villi give it a huge surface area for absorbing digested food. The large intestine mainly absorbs water.' },
      },
      {
        id: 'ch6-control-coordination',
        title: 'Ch 6: Control and Coordination',
        mins: 7,
        body: `
<p>Animals coordinate with the <b>nervous system</b> (fast, electrical) and <b>hormones</b> (slower, chemical). Plants use only hormones.</p>
<h3>Nervous system</h3>
<p>A <b>neuron</b> has dendrites (receive), a cell body, and an axon (send). The gap between two neurons is a <b>synapse</b>, crossed by chemicals.</p>
${rule('<b>Reflex arc</b>: receptor → sensory neuron → spinal cord (relay) → motor neuron → effector (muscle or gland). Reflexes are quick because the spinal cord responds before the brain thinks.')}
${table(['Brain part', 'Main job'], [
  ['Fore-brain (cerebrum)', 'Thinking, memory, senses, voluntary actions'],
  ['Mid-brain', 'Involuntary actions such as reflex movements of the head and eyes'],
  ['Hind-brain: cerebellum', 'Balance and posture'],
  ['Hind-brain: medulla', 'Breathing, heartbeat, blood pressure, vomiting'],
])}
<h3>Plant hormones</h3>
<ul>
  <li><b>Auxin</b>: cell growth toward light (phototropism).</li>
  <li><b>Gibberellins</b>: stem growth. <b>Cytokinins</b>: cell division.</li>
  <li><b>Abscisic acid</b>: slows growth, wilting of leaves.</li>
</ul>
<p>Roots grow toward gravity (geotropism) and water (hydrotropism). Touch-sensitive plants like <i>Mimosa</i> move without growth.</p>
<h3>Human hormones</h3>
${table(['Gland', 'Hormone', 'Job'], [
  ['Thyroid', 'Thyroxine (needs iodine)', 'Controls metabolism; lack of iodine causes goitre'],
  ['Pituitary', 'Growth hormone', 'Growth; too little causes dwarfism'],
  ['Pancreas', 'Insulin', 'Lowers blood sugar; lack causes diabetes'],
  ['Adrenal', 'Adrenaline', 'Emergency response: faster heartbeat and breathing'],
  ['Testes / ovaries', 'Testosterone / oestrogen', 'Changes at puberty'],
])}
${tip('Hormone levels are controlled by feedback: when blood sugar rises, insulin is released; as sugar falls, less insulin is released.')}`,
        check: { q: 'Which part of the brain keeps your balance while riding a bicycle?', choices: ['Cerebellum', 'Medulla', 'Cerebrum', 'Spinal cord'], answer: 0, why: 'The cerebellum, in the hind-brain, controls balance and posture.' },
      },
      {
        id: 'ch7-reproduction',
        title: 'Ch 7: How do Organisms Reproduce?',
        mins: 7,
        body: `
<p>Reproduction makes new individuals. DNA copying is never perfect, so small <b>variations</b> appear, which help a species survive changes.</p>
<h3>Asexual reproduction (one parent)</h3>
${table(['Method', 'Example'], [
  ['Fission (binary or multiple)', 'Amoeba, Leishmania (binary); Plasmodium (multiple)'],
  ['Fragmentation', 'Spirogyra'],
  ['Regeneration', 'Planaria, Hydra'],
  ['Budding', 'Hydra, yeast'],
  ['Vegetative propagation', 'Potato tubers, Bryophyllum leaves, sugarcane stem cuttings'],
  ['Spore formation', 'Rhizopus (bread mould)'],
])}
<h3>Sexual reproduction in flowering plants</h3>
<p>The <b>stamen</b> (male) makes pollen; the <b>pistil</b> or carpel (female: stigma, style, ovary) holds ovules. <b>Pollination</b> carries pollen to the stigma. After <b>fertilisation</b>, the ovule becomes the seed and the ovary becomes the fruit.</p>
<h3>Human reproduction</h3>
<ul>
  <li>Male: testes make sperm and testosterone; the sperm travel through the vas deferens.</li>
  <li>Female: ovaries release an egg each month; fertilisation happens in the oviduct (fallopian tube); the embryo implants in the uterus and is nourished through the <b>placenta</b>.</li>
  <li>If no fertilisation happens, the uterus lining breaks down: <b>menstruation</b>.</li>
</ul>
${rule('Sexual reproduction combines DNA from two parents. Each gamete carries half the chromosomes, so the offspring has the full number.')}
${tip('Questions on reproductive health ask about methods of contraception and how sexually transmitted infections such as HIV spread. Learn the categories: barrier, hormonal, and surgical methods.')}`,
        check: { q: 'After fertilisation in a flower, what does the ovary develop into?', choices: ['Fruit', 'Seed', 'Petal', 'Pollen'], answer: 0, why: 'The ovary becomes the fruit, and the ovules inside it become the seeds.' },
      },
      {
        id: 'ch8-heredity',
        title: 'Ch 8: Heredity',
        mins: 6,
        body: `
<p><b>Heredity</b> is how traits pass from parents to offspring. <b>Genes</b> on chromosomes carry the information, and each trait is controlled by a pair of genes, one from each parent.</p>
<h3>Mendel's experiments with pea plants</h3>
<p>Mendel crossed tall (TT) and short (tt) plants. All first-generation (F<sub>1</sub>) plants were tall (Tt): tall is <b>dominant</b>, short is <b>recessive</b>. Self-pollinating F<sub>1</sub> gave F<sub>2</sub> plants in a <b>3 : 1</b> ratio of tall to short.</p>
${worked('Monohybrid cross', '<p>Tt × Tt gives TT, Tt, Tt, tt.</p><p>Phenotype ratio: 3 tall : 1 short. Genotype ratio: 1 TT : 2 Tt : 1 tt.</p>')}
${rule('In a <b>dihybrid</b> cross (two traits, like seed shape and colour), the F<sub>2</sub> ratio is <b>9 : 3 : 3 : 1</b>, showing that the traits are inherited independently.')}
<h3>Sex determination in humans</h3>
<p>Women have XX chromosomes and men have XY. Every egg carries X. A sperm carries either X or Y, so the father's sperm decides whether the baby is a girl (XX) or a boy (XY). The chance is 50% each time.</p>
${tip('A recessive trait shows only when both genes are recessive (tt). A short plant can come from two tall parents if both are Tt.')}`,
        check: { q: 'In Mendel\'s F<sub>2</sub> generation from a monohybrid cross, what fraction of plants were short?', choices: ['1/4', '1/2', '3/4', 'None'], answer: 0, why: 'Tt × Tt gives a 3 : 1 ratio, so 1 out of every 4 plants is short (tt).' },
      },
      {
        id: 'ch9-light',
        title: 'Ch 9: Light – Reflection and Refraction',
        mins: 9,
        body: `
<h3>Reflection</h3>
<p>Angle of incidence = angle of reflection, and both rays and the normal lie in one plane. A plane mirror gives a virtual, erect image the same size as the object.</p>
<h3>Spherical mirrors</h3>
<p>Concave mirrors converge light; convex mirrors diverge it. The <b>focal length</b> is half the radius of curvature: $f = R/2$.</p>
${rule('Mirror formula: $\\dfrac{1}{v} + \\dfrac{1}{u} = \\dfrac{1}{f}$. Magnification: $m = -\\dfrac{v}{u} = \\dfrac{h\'}{h}$. Use the New Cartesian sign convention: distances measured from the pole, against the incoming light are negative.')}
${worked('Example', '<p>An object is 30 cm in front of a concave mirror with $f = -15$ cm. Find the image.</p><p>$u = -30$. $\\dfrac{1}{v} = \\dfrac{1}{f} - \\dfrac{1}{u} = -\\dfrac{1}{15} + \\dfrac{1}{30} = -\\dfrac{1}{30}$, so $v = -30$ cm.</p><p>$m = -\\dfrac{v}{u} = -1$: a real, inverted image of the same size, at C.</p>')}
<p>Uses: concave mirrors in torches, shaving mirrors and solar furnaces; convex mirrors as rear-view mirrors because they give a wider view.</p>
<h3>Refraction</h3>
<p>Light bends when it passes from one medium to another because its speed changes. Going into a denser medium, it bends <b>toward</b> the normal.</p>
${rule('Snell\'s law: $\\dfrac{\\sin i}{\\sin r}$ = constant. Refractive index $n = \\dfrac{c}{v}$ (speed of light in vacuum ÷ speed in the medium).')}
<h3>Lenses</h3>
<p>Convex lenses converge light; concave lenses diverge it.</p>
${rule('Lens formula: $\\dfrac{1}{v} - \\dfrac{1}{u} = \\dfrac{1}{f}$. Magnification: $m = \\dfrac{v}{u}$. Power $P = \\dfrac{1}{f}$ with $f$ in metres, measured in dioptres (D). Convex lenses have positive power.')}
${tip('The mirror formula has a plus sign and the lens formula a minus sign. Mixing them up is the most common error in board numericals.')}`,
        check: { q: 'What is the power of a convex lens with focal length 25 cm?', choices: ['+4 D', '+0.25 D', '−4 D', '+25 D'], answer: 0, why: 'Convert to metres: $f = 0.25$ m. $P = 1/0.25 = +4$ D, positive because the lens is convex.' },
      },
      {
        id: 'ch10-human-eye',
        title: 'Ch 10: The Human Eye and the Colourful World',
        mins: 7,
        body: `
<p>The eye's lens focuses light on the <b>retina</b>, which sends signals along the optic nerve. The <b>iris</b> controls the size of the <b>pupil</b>. The <b>ciliary muscles</b> change the lens's shape so we can focus at different distances. This is called <b>accommodation</b>.</p>
${rule('A normal eye sees clearly from about 25 cm (near point) to infinity (far point).')}
<h3>Defects of vision</h3>
${table(['Defect', 'Can\'t see clearly', 'Why', 'Correction'], [
  ['Myopia (near-sightedness)', 'Far objects', 'Image forms in front of the retina', 'Concave lens'],
  ['Hypermetropia (far-sightedness)', 'Near objects', 'Image forms behind the retina', 'Convex lens'],
  ['Presbyopia', 'Near objects, with age', 'Ciliary muscles weaken', 'Bifocal lenses'],
])}
<h3>Prisms and dispersion</h3>
<p>A glass prism splits white light into seven colours (VIBGYOR). This is <b>dispersion</b>: each colour bends by a different amount. Violet bends the most and red the least. A <b>rainbow</b> forms when sunlight is dispersed, refracted and reflected inside raindrops.</p>
<h3>Atmospheric refraction and scattering</h3>
<ul>
  <li>Stars <b>twinkle</b> because moving layers of air keep bending their light. Planets look steady because they are closer and appear larger.</li>
  <li>The Sun is visible about 2 minutes before actual sunrise and after sunset because of refraction.</li>
  <li>The sky is <b>blue</b> because air molecules scatter blue light more than red. At sunrise and sunset, light travels farther through air, the blue is scattered away, and the Sun looks red.</li>
</ul>
${tip('Danger signals are red because red light scatters the least, so it can be seen from far away, even in fog.')}`,
        check: { q: 'A student can read a book but can\'t see the board clearly. Which lens corrects this?', choices: ['Concave lens', 'Convex lens', 'Bifocal lens', 'Plane glass'], answer: 0, why: 'Not seeing far objects is myopia. A concave lens spreads the light so the image moves back onto the retina.' },
      },
      {
        id: 'ch11-electricity',
        title: 'Ch 11: Electricity',
        mins: 9,
        body: `
<p><b>Current</b> is the rate of flow of charge: $I = Q/t$, measured in amperes (A). <b>Potential difference</b> is the work done per unit charge: $V = W/Q$, in volts (V).</p>
${rule('<b>Ohm\'s law</b>: at constant temperature, $V = IR$. Resistance $R$ is measured in ohms (Ω).')}
<p>Resistance depends on the wire: $R = \\rho \\dfrac{L}{A}$. It grows with length, falls with area, and depends on the material through resistivity $\\rho$.</p>
<h3>Combining resistors</h3>
${table(['', 'Series', 'Parallel'], [
  ['Total resistance', '$R = R_1 + R_2 + R_3$', '$\\dfrac{1}{R} = \\dfrac{1}{R_1} + \\dfrac{1}{R_2} + \\dfrac{1}{R_3}$'],
  ['Current', 'Same through each', 'Splits between branches'],
  ['Voltage', 'Splits between resistors', 'Same across each'],
])}
${worked('Example', '<p>Two 6 Ω resistors are connected in parallel to a 3 V battery. Find the current from the battery.</p><p>$\\dfrac{1}{R} = \\dfrac{1}{6} + \\dfrac{1}{6} = \\dfrac{1}{3}$, so $R = 3$ Ω. $I = V/R = 3/3 = 1$ A.</p>')}
<h3>Heating effect and power</h3>
${rule('Heat produced: $H = I^2Rt$ (Joule\'s law). Power: $P = VI = I^2R = \\dfrac{V^2}{R}$, in watts (W). 1 kWh (one "unit" on an electricity bill) = $3.6 \\times 10^6$ J.')}
<p>Household appliances are connected in <b>parallel</b> so each gets the full voltage and can be switched on and off on its own. Fuses and heater coils use the heating effect.</p>
${tip('In numericals, write the formula first, then the values with units. Board marking often gives a mark for the formula alone.')}`,
        check: { q: 'A bulb draws 0.5 A from a 220 V supply. What is its power?', choices: ['110 W', '440 W', '220.5 W', '0.0023 W'], answer: 0, why: '$P = VI = 220 \\times 0.5 = 110$ W.' },
      },
      {
        id: 'ch12-magnetic-effects',
        title: 'Ch 12: Magnetic Effects of Electric Current',
        mins: 7,
        body: `
<p>A current-carrying wire makes a <b>magnetic field</b> around it. Field lines go from north to south outside a magnet, never cross, and are closer together where the field is stronger.</p>
${rule('<b>Right-hand thumb rule</b>: hold the wire with your right thumb along the current; your curled fingers show the direction of the magnetic field lines.')}
<ul>
  <li>Around a straight wire, the field forms circles; it is stronger closer to the wire and with more current.</li>
  <li>A <b>solenoid</b> (long coil) makes a uniform field inside, like a bar magnet. With a soft iron core, it becomes an <b>electromagnet</b>.</li>
</ul>
<h3>Force on a current in a magnetic field</h3>
${rule('<b>Fleming\'s left-hand rule</b>: stretch the thumb, forefinger and middle finger at right angles. Forefinger = field, middle finger = current, thumb = force (motion). This is how electric motors work.')}
<h3>Domestic circuits</h3>
<p>Homes get a live wire (red insulation), a neutral wire (black) and an earth wire (green). In India the supply is 220 V AC at 50 Hz.</p>
<ul>
  <li>A <b>fuse</b> melts and breaks the circuit when too much current flows, during overloading or a short circuit.</li>
  <li>The <b>earth wire</b> connects metal bodies of appliances to the ground, so a leaking current flows safely to earth instead of through a person.</li>
</ul>
${tip('Overloading means too many appliances on one socket. A short circuit means the live and neutral wires touch. Both cause a sudden large current.')}`,
        check: { q: 'In Fleming\'s left-hand rule, what does the thumb show?', choices: ['Direction of force on the conductor', 'Direction of current', 'Direction of the magnetic field', 'Direction of induced voltage'], answer: 0, why: 'The forefinger shows the field, the middle finger shows the current, and the thumb shows the force or motion.' },
      },
      {
        id: 'ch13-our-environment',
        title: 'Ch 13: Our Environment',
        mins: 6,
        body: `
<p>An <b>ecosystem</b> is all the living things in an area (biotic) together with the non-living surroundings (abiotic), like air, water and soil.</p>
<h3>Food chains and food webs</h3>
<p>Producers (green plants) → herbivores (primary consumers) → carnivores (secondary and tertiary consumers). <b>Decomposers</b> such as bacteria and fungi break down dead matter and return nutrients to the soil.</p>
${rule('<b>10% law</b>: only about 10% of the energy at one trophic level passes to the next. The rest is lost, mostly as heat. That is why food chains rarely have more than four or five levels.')}
<p><b>Biological magnification</b>: harmful chemicals like pesticides don't break down, so they build up in larger amounts at each higher trophic level. Top consumers, including humans, end up with the most.</p>
<h3>Ozone and waste</h3>
<ul>
  <li><b>Ozone</b> (O<sub>3</sub>) in the upper atmosphere absorbs harmful ultraviolet rays from the Sun. <b>CFCs</b> from old refrigerants and sprays damaged the ozone layer, so they are now restricted.</li>
  <li><b>Biodegradable</b> waste (peels, paper) is broken down by microbes. <b>Non-biodegradable</b> waste (plastic, glass, some chemicals) stays for a very long time and pollutes.</li>
</ul>
${tip('Reduce, reuse and recycle, and separate wet and dry waste at home. Board questions often ask for two ways to manage waste.')}`,
        check: { q: 'If producers in a food chain capture 10,000 J of energy, about how much reaches the secondary consumers?', choices: ['100 J', '1,000 J', '10 J', '5,000 J'], answer: 0, why: 'About 10% passes at each step: 10,000 J → 1,000 J (herbivores) → 100 J (secondary consumers).' },
      },
    ],
  },
];
