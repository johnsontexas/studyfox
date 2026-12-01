// Full-year regular high school courses: extra unit lessons for Algebra 1, Geometry, Algebra 2 and Precalculus,
// Biology, Chemistry, and Physics. Each course has 8 units, one lesson per unit, and the question bank
// (supabase/seed/hs-bank.mjs -> public.ap_questions) is tagged with these lesson titles as units.
// Existing lessons keep their ids so nobody loses progress; these are inserted after the lesson named in `after`.
import { rule, tip, worked, table } from './lesson-kit.js';

const R = String.raw;

export const HS_TITLES = {
  'algebra-1': ['Algebra 1', 'All of Algebra 1 in eight units: expressions, equations, inequalities, functions, slope, systems, exponents, and quadratics. Every unit has practice questions and a unit test.', 'Grades 8 to 10'],
  geometry: ['Geometry', 'All of Geometry in eight units: logic and proof, angles, triangles, congruence and similarity, right triangle trig, transformations, area and volume, and circles.', 'Grades 9 to 10'],
  precalc: ['Algebra 2 and Precalculus', 'Quadratics and complex numbers, radicals, functions, polynomials, exponentials and logs, sequences, probability, and trig, with practice and unit tests for each unit.', 'Grades 10 to 12'],
  biology: ['Biology', 'A full year of high school biology in eight units, from the chemistry of life to body systems, with practice questions and a unit test for each.', 'Grades 9 to 10'],
  chemistry: ['Chemistry', 'A full year of high school chemistry in eight units, from atoms to acids and bases, with practice questions and a unit test for each.', 'Grades 10 to 11'],
  physics: ['Physics', 'A full year of high school physics in eight units, from motion to circuits and waves, with practice questions and a unit test for each.', 'Grades 11 to 12'],
};

// [course id, insert after lesson id (null = first), lesson]
export const HS_LESSONS = [
  // ---------- Algebra 1 ----------
  ['algebra-1', 'equations', {
    id: 'inequalities', title: 'Inequalities and absolute value', mins: 6,
    body: R`
<p>An <b>inequality</b> compares two sides with $<$, $>$, $\le$, or $\ge$. Solve it like an equation, with one extra rule.</p>
${rule(R`When you multiply or divide both sides by a <b>negative</b> number, flip the inequality sign.`)}
${worked('Example', R`<p>Solve $-3x + 4 > 19$.</p><p>Subtract 4: $-3x > 15$. Divide by $-3$ and flip: $x < -5$.</p>`)}
<h3>Graphing on a number line</h3>
<p>Use an open circle for $<$ or $>$ (the point is not included) and a closed circle for $\le$ or $\ge$.</p>
<h3>Compound inequalities</h3>
<p>"And" means both must be true, like $-2 < x \le 3$. "Or" means at least one is true, like $x < -1$ or $x > 4$.</p>
<h3>Absolute value</h3>
<p>$|x|$ is the distance from 0, so it is never negative.</p>
<ul><li>$|x - 2| = 5$ means $x - 2 = 5$ or $x - 2 = -5$, so $x = 7$ or $x = -3$.</li>
<li>$|x| < 4$ means $-4 < x < 4$ (an "and"). $|x| > 4$ means $x < -4$ or $x > 4$ (an "or").</li></ul>
${tip('If an absolute value equals a negative number, like $|x| = -3$, there is no solution.')}`,
    check: { q: 'Solve $-2x + 1 \\le 9$.', choices: ['$x \\ge -4$', '$x \\le -4$', '$x \\ge 4$', '$x \\le 5$'], answer: 0, why: 'Subtract 1: $-2x \\le 8$. Divide by $-2$ and flip the sign: $x \\ge -4$.' },
  }],
  ['algebra-1', 'inequalities', {
    id: 'functions', title: 'Functions and their graphs', mins: 6,
    body: R`
<p>A <b>function</b> gives exactly one output for each input. We write $f(x)$, read "f of x."</p>
${rule(R`<b>Vertical line test:</b> a graph is a function if no vertical line crosses it more than once.`)}
<h3>Evaluating</h3>
<p>To find $f(3)$ for $f(x) = 2x^2 - 1$, replace every $x$ with 3: $2(9) - 1 = 17$.</p>
<h3>Domain and range</h3>
<ul><li><b>Domain:</b> all allowed inputs ($x$-values).</li><li><b>Range:</b> all outputs ($y$-values).</li></ul>
<h3>Reading graphs</h3>
<ul><li>$f(a) = b$ means the point $(a, b)$ is on the graph.</li>
<li>The <b>x-intercepts</b> (zeros) are where $f(x) = 0$. The <b>y-intercept</b> is $f(0)$.</li>
<li>A function is <b>increasing</b> where its graph rises left to right.</li></ul>
${table(['Type', 'Example', 'Graph'], [['Linear', '$f(x) = 2x + 1$', 'Line'], ['Quadratic', '$f(x) = x^2$', 'Parabola'], ['Exponential', '$f(x) = 2^x$', 'Curve that grows faster and faster']])}
${tip('A table is a function if no input repeats with two different outputs.')}`,
    check: { q: 'If $f(x) = 3x - 5$, what is $f(-2)$?', choices: ['$-11$', '$1$', '$-1$', '$11$'], answer: 0, why: '$3(-2) - 5 = -6 - 5 = -11$.' },
  }],

  // ---------- Geometry ----------
  ['geometry', null, {
    id: 'logic-proof', title: 'Logic and proof', mins: 6,
    body: R`
<p>Geometry builds every fact from definitions, postulates, and earlier theorems. A <b>proof</b> is a chain of statements, each with a reason.</p>
<h3>Conditional statements</h3>
${table(['Form', 'Pattern', 'Example'], [['Conditional', 'If p, then q', 'If it is a square, then it is a rectangle.'], ['Converse', 'If q, then p', 'If it is a rectangle, then it is a square. (false)'], ['Inverse', 'If not p, then not q', 'If it is not a square, then it is not a rectangle. (false)'], ['Contrapositive', 'If not q, then not p', 'If it is not a rectangle, then it is not a square. (true)']])}
${rule('A conditional and its <b>contrapositive</b> are always both true or both false. The converse and inverse are a matching pair too.')}
<h3>Reasons you will use</h3>
<ul><li><b>Reflexive property:</b> $\overline{AB} \cong \overline{AB}$.</li>
<li><b>Vertical angles</b> are congruent.</li>
<li><b>Linear pair:</b> two angles that form a line add to $180^\circ$.</li>
<li><b>Substitution</b> and <b>transitive</b> properties let you swap equal things.</li></ul>
${tip('A single <b>counterexample</b> proves a statement false. No number of examples proves one true.')}`,
    check: { q: 'What is the contrapositive of "If a shape is a triangle, then it has three sides"?', choices: ['If a shape does not have three sides, then it is not a triangle.', 'If a shape has three sides, then it is a triangle.', 'If a shape is not a triangle, then it does not have three sides.', 'A shape is a triangle if and only if it has three sides.'], answer: 0, why: 'The contrapositive negates and swaps both parts: if not q, then not p.' },
  }],
  ['geometry', 'similarity', {
    id: 'right-trig', title: 'Right triangle trigonometry', mins: 7,
    body: R`
<p>In a right triangle, the trig ratios link an acute angle to the ratio of two sides.</p>
${rule(R`<b>SOH CAH TOA:</b> $\sin\theta = \dfrac{\text{opp}}{\text{hyp}}$, $\cos\theta = \dfrac{\text{adj}}{\text{hyp}}$, $\tan\theta = \dfrac{\text{opp}}{\text{adj}}$`)}
${worked('Finding a side', R`<p>A ramp makes a $30^\circ$ angle with the ground and is 12 ft long. How high does it rise?</p><p>The rise is opposite the angle and 12 is the hypotenuse: $\sin 30^\circ = \frac{h}{12}$, so $h = 12(0.5) = 6$ ft.</p>`)}
<h3>Finding an angle</h3>
<p>Use the inverse: if $\tan\theta = \frac{5}{12}$, then $\theta = \tan^{-1}\left(\frac{5}{12}\right) \approx 22.6^\circ$.</p>
<h3>Special right triangles</h3>
<ul><li><b>45-45-90:</b> sides $x$, $x$, $x\sqrt2$.</li><li><b>30-60-90:</b> sides $x$, $x\sqrt3$, $2x$ (short leg opposite $30^\circ$).</li></ul>
${tip(R`For complementary angles, $\sin A = \cos(90^\circ - A)$. So $\sin 40^\circ = \cos 50^\circ$.`)}`,
    check: { q: 'In a right triangle, the side opposite angle $A$ is 8 and the hypotenuse is 10. What is $\\cos A$?', choices: ['$\\frac{3}{5}$', '$\\frac{4}{5}$', '$\\frac{4}{3}$', '$\\frac{5}{4}$'], answer: 0, why: 'The adjacent leg is $\\sqrt{10^2 - 8^2} = 6$, so $\\cos A = \\frac{6}{10} = \\frac{3}{5}$.' },
  }],
  ['geometry', 'right-trig', {
    id: 'transformations', title: 'Transformations and coordinate geometry', mins: 6,
    body: R`
<p>A <b>transformation</b> moves or resizes a figure. Rigid motions (translations, reflections, rotations) keep size and shape, so the image is congruent.</p>
${table(['Transformation', 'Rule'], [['Translate right $a$, up $b$', '$(x, y) \\to (x + a, y + b)$'], ['Reflect over the x-axis', '$(x, y) \\to (x, -y)$'], ['Reflect over the y-axis', '$(x, y) \\to (-x, y)$'], ['Reflect over $y = x$', '$(x, y) \\to (y, x)$'], ['Rotate $90^\\circ$ counterclockwise', '$(x, y) \\to (-y, x)$'], ['Rotate $180^\\circ$', '$(x, y) \\to (-x, -y)$'], ['Dilate by $k$ from the origin', '$(x, y) \\to (kx, ky)$']])}
<p>A <b>dilation</b> is not rigid: it makes a similar figure, with every length multiplied by $k$ and area by $k^2$.</p>
<h3>Coordinate formulas</h3>
${rule(R`Distance: $d = \sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}$ &nbsp; Midpoint: $\left(\frac{x_1 + x_2}{2}, \frac{y_1 + y_2}{2}\right)$`)}
<p>Parallel lines have equal slopes. Perpendicular lines have slopes that are negative reciprocals, like $2$ and $-\frac12$.</p>
${tip('Sketch the point before and after. A quick drawing catches most sign mistakes.')}`,
    check: { q: 'Point $(3, -2)$ is rotated $90^\\circ$ counterclockwise about the origin. Where does it land?', choices: ['$(2, 3)$', '$(-2, 3)$', '$(-3, 2)$', '$(2, -3)$'], answer: 0, why: '$(x, y) \\to (-y, x)$ gives $(2, 3)$.' },
  }],

  // ---------- Algebra 2 and Precalculus ----------
  ['precalc', null, {
    id: 'quadratics-complex', title: 'Quadratics and complex numbers', mins: 7,
    body: R`
<p>Every quadratic $ax^2 + bx + c = 0$ can be solved with the quadratic formula.</p>
${rule(R`$x = \dfrac{-b \pm \sqrt{b^2 - 4ac}}{2a}$`)}
<h3>The discriminant</h3>
<p>$b^2 - 4ac$ tells you the kind of solutions before you solve:</p>
<ul><li>Positive: two real solutions.</li><li>Zero: one real (double) solution.</li><li>Negative: two complex solutions.</li></ul>
<h3>Complex numbers</h3>
<p>The imaginary unit is $i = \sqrt{-1}$, so $i^2 = -1$. A complex number looks like $a + bi$.</p>
${worked('Example', R`<p>$(3 + 2i)(1 - i) = 3 - 3i + 2i - 2i^2 = 3 - i + 2 = 5 - i$.</p>`)}
<h3>Vertex form</h3>
<p>$y = a(x - h)^2 + k$ has vertex $(h, k)$. Complete the square to get there: $x^2 + 6x + 2 = (x + 3)^2 - 7$.</p>
${tip('Powers of $i$ repeat every 4: $i, -1, -i, 1$. For $i^{23}$, use the remainder of $23 \\div 4$, which is 3, so $i^{23} = -i$.')}`,
    check: { q: 'How many real solutions does $2x^2 - 4x + 5 = 0$ have?', choices: ['None', 'One', 'Two', 'Infinitely many'], answer: 0, why: 'The discriminant is $16 - 40 = -24 < 0$, so both solutions are complex.' },
  }],
  ['precalc', 'quadratics-complex', {
    id: 'radicals', title: 'Radicals and rational exponents', mins: 6,
    body: R`
${rule(R`$x^{m/n} = \sqrt[n]{x^m} = \left(\sqrt[n]{x}\right)^m$. The denominator is the root, the numerator is the power.`)}
${worked('Example', R`<p>$8^{2/3} = \left(\sqrt[3]{8}\right)^2 = 2^2 = 4$, and $16^{-1/2} = \frac{1}{\sqrt{16}} = \frac14$.</p>`)}
<h3>Simplifying radicals</h3>
<p>Pull out perfect squares: $\sqrt{72} = \sqrt{36 \cdot 2} = 6\sqrt2$. Only like radicals combine: $3\sqrt2 + 5\sqrt2 = 8\sqrt2$.</p>
<h3>Rationalizing</h3>
<p>Remove a root from a denominator: $\frac{6}{\sqrt3} = \frac{6\sqrt3}{3} = 2\sqrt3$. For $\frac{1}{2 + \sqrt3}$, multiply by the conjugate $2 - \sqrt3$.</p>
<h3>Radical equations</h3>
<p>Isolate the radical, then raise both sides to the matching power. Always check: squaring can create <b>extraneous</b> solutions.</p>
${worked('Example', R`<p>$\sqrt{x + 6} = x$. Square: $x + 6 = x^2$, so $x^2 - x - 6 = 0$ and $x = 3$ or $x = -2$. Check: $x = -2$ gives $\sqrt4 = -2$, false. Only $x = 3$ works.</p>`)}
${tip('$\\sqrt{a + b}$ is not $\\sqrt a + \\sqrt b$. Try $a = 9$, $b = 16$: $5 \\ne 7$.')}`,
    check: { q: 'What is $27^{2/3}$?', choices: ['$9$', '$18$', '$3$', '$6$'], answer: 0, why: '$\\sqrt[3]{27} = 3$, and $3^2 = 9$.' },
  }],
  ['precalc', 'polynomials', {
    id: 'sequences', title: 'Sequences and series', mins: 6,
    body: R`
${table(['', 'Arithmetic', 'Geometric'], [['Pattern', 'Add $d$ each time', 'Multiply by $r$ each time'], ['nth term', '$a_n = a_1 + (n - 1)d$', '$a_n = a_1 r^{n - 1}$'], ['Sum of $n$ terms', '$S_n = \\frac{n}{2}(a_1 + a_n)$', '$S_n = a_1 \\frac{1 - r^n}{1 - r}$']])}
${worked('Arithmetic', R`<p>3, 7, 11, 15, ... has $d = 4$. The 20th term is $3 + 19(4) = 79$. The sum of the first 20 terms is $\frac{20}{2}(3 + 79) = 820$.</p>`)}
${worked('Geometric', R`<p>5, 10, 20, ... has $r = 2$. The 8th term is $5 \cdot 2^7 = 640$.</p>`)}
<h3>Infinite geometric series</h3>
${rule(R`If $|r| < 1$, the series adds up to $S = \dfrac{a_1}{1 - r}$. If $|r| \ge 1$, it has no sum.`)}
<p>Sigma notation $\sum_{k=1}^{5} 2k$ means add $2k$ for $k = 1$ through 5: $2 + 4 + 6 + 8 + 10 = 30$.</p>
${tip('Linear functions match arithmetic sequences, and exponential functions match geometric ones.')}`,
    check: { q: 'What is the sum of the infinite series $12 + 6 + 3 + \\dots$?', choices: ['$24$', '$21$', '$18$', 'It has no sum'], answer: 0, why: '$r = \\frac12$, so $S = \\frac{12}{1 - \\frac12} = 24$.' },
  }],
  ['precalc', 'sequences', {
    id: 'probability', title: 'Probability and statistics', mins: 7,
    body: R`
${rule(R`$P(\text{event}) = \dfrac{\text{favorable outcomes}}{\text{total outcomes}}$, always between 0 and 1.`)}
<h3>Combining events</h3>
<ul><li><b>And</b> (independent): $P(A \text{ and } B) = P(A) \cdot P(B)$.</li>
<li><b>Or:</b> $P(A \text{ or } B) = P(A) + P(B) - P(A \text{ and } B)$.</li>
<li><b>Conditional:</b> $P(A \mid B) = \dfrac{P(A \text{ and } B)}{P(B)}$.</li></ul>
<h3>Counting</h3>
<p>Order matters: permutations, $_nP_r = \frac{n!}{(n - r)!}$. Order does not matter: combinations, $_nC_r = \frac{n!}{r!(n - r)!}$.</p>
${worked('Example', R`<p>Choose 3 of 7 students for a committee: $_7C_3 = 35$ ways. Choose a president, vice president, and secretary from 7: $_7P_3 = 210$ ways.</p>`)}
<h3>Statistics</h3>
<ul><li>The <b>mean</b> is pulled by outliers; the <b>median</b> is not.</li>
<li>In a normal distribution, about 68% of data is within 1 standard deviation of the mean, 95% within 2, and 99.7% within 3.</li></ul>
${tip('Read "given" as "only look at the group where this is true." It shrinks the denominator.')}`,
    check: { q: 'A fair coin is flipped 3 times. What is the probability of getting all heads?', choices: ['$\\frac18$', '$\\frac13$', '$\\frac16$', '$\\frac12$'], answer: 0, why: 'Independent flips multiply: $\\left(\\frac12\\right)^3 = \\frac18$.' },
  }],

  // ---------- Biology ----------
  ['biology', null, {
    id: 'biochem', title: 'The chemistry of life', mins: 6,
    body: R`
<p>Living things are built mostly from carbon, hydrogen, oxygen, and nitrogen, arranged into four kinds of large molecules.</p>
${table(['Molecule', 'Building block', 'Main jobs', 'Examples'], [['Carbohydrates', 'Monosaccharides (sugars)', 'Quick energy, structure', 'Glucose, starch, cellulose'], ['Lipids', 'Fatty acids and glycerol', 'Long-term energy, membranes, hormones', 'Fats, phospholipids, steroids'], ['Proteins', 'Amino acids', 'Enzymes, structure, transport, signals', 'Hemoglobin, amylase'], ['Nucleic acids', 'Nucleotides', 'Store and use genetic information', 'DNA, RNA']])}
<h3>Enzymes</h3>
<p>Enzymes are proteins that speed up reactions by lowering the <b>activation energy</b>. Each fits its <b>substrate</b> at the active site.</p>
${rule('Heat, extreme pH, or salt can <b>denature</b> an enzyme: its shape changes, so it stops working.')}
<h3>Water</h3>
<p>Water is polar, so it forms hydrogen bonds. That gives it cohesion, high heat capacity, and the ability to dissolve many substances.</p>
${tip('Proteins are the only group on the list with nitrogen in every building block (the amino group). Nucleic acids have nitrogen and phosphorus.')}`,
    check: { q: 'What happens to an enzyme at a very high temperature?', choices: ['It denatures and loses its shape', 'It speeds up forever', 'It turns into a carbohydrate', 'It becomes a substrate'], answer: 0, why: 'High heat breaks the bonds holding the enzyme in shape, so the active site no longer fits the substrate.' },
  }],
  ['biology', 'dna', {
    id: 'cell-division', title: 'Mitosis and meiosis', mins: 7,
    body: R`
${table(['', 'Mitosis', 'Meiosis'], [['Purpose', 'Growth and repair', 'Making gametes (sperm and egg)'], ['Divisions', '1', '2'], ['Daughter cells', '2, identical', '4, all different'], ['Chromosome number', 'Diploid ($2n$), same as parent', 'Haploid ($n$), half of parent'], ['Crossing over', 'No', 'Yes, in prophase I']])}
<h3>The cell cycle</h3>
<p>Most of a cell's life is <b>interphase</b>: it grows (G1), copies its DNA (S), and prepares (G2). Then comes mitosis and cytokinesis.</p>
${rule('Mitosis phases: <b>P</b>rophase (chromosomes condense), <b>M</b>etaphase (line up in the middle), <b>A</b>naphase (pulled apart), <b>T</b>elophase (two nuclei form). PMAT.')}
<h3>Why meiosis makes variety</h3>
<ul><li><b>Crossing over</b> swaps pieces between homologous chromosomes.</li><li><b>Independent assortment</b> shuffles which chromosomes go to each cell.</li><li>Fertilization combines two different gametes.</li></ul>
<p>Uncontrolled cell division is <b>cancer</b>: checkpoints that normally stop damaged cells fail.</p>
${tip('Humans have 46 chromosomes ($2n = 46$). Gametes have 23.')}`,
    check: { q: 'A cell with 20 chromosomes goes through meiosis. How many chromosomes does each resulting cell have?', choices: ['10', '20', '40', '5'], answer: 0, why: 'Meiosis halves the chromosome number: $20 \\to 10$.' },
  }],
  ['biology', 'evolution-ecology', {
    id: 'body-systems', title: 'Human body systems', mins: 6,
    body: R`
<p>Body systems work together to keep conditions stable, called <b>homeostasis</b>.</p>
${table(['System', 'Main job', 'Key organs'], [['Circulatory', 'Moves blood, oxygen, and nutrients', 'Heart, arteries, veins, capillaries'], ['Respiratory', 'Takes in oxygen, removes carbon dioxide', 'Lungs, alveoli, diaphragm'], ['Digestive', 'Breaks down food and absorbs nutrients', 'Stomach, small intestine, liver'], ['Nervous', 'Senses and sends fast signals', 'Brain, spinal cord, neurons'], ['Endocrine', 'Sends slow signals with hormones', 'Pancreas, thyroid, adrenal glands'], ['Immune', 'Defends against pathogens', 'White blood cells, lymph nodes'], ['Excretory', 'Removes wastes, balances water', 'Kidneys, bladder']])}
<h3>Feedback loops</h3>
${rule('<b>Negative feedback</b> reverses a change to bring the body back to normal. Most homeostasis works this way. <b>Positive feedback</b> pushes a change further, like contractions during childbirth.')}
${worked('Example', '<p>After a meal, blood sugar rises. The pancreas releases <b>insulin</b>, cells take in glucose, and blood sugar falls back to normal.</p>')}
${tip('Oxygen and carbon dioxide trade places in the alveoli of the lungs and in the capillaries of the tissues, by diffusion.')}`,
    check: { q: 'Sweating when you get hot is an example of:', choices: ['Negative feedback', 'Positive feedback', 'Natural selection', 'Meiosis'], answer: 0, why: 'Sweating cools the body, reversing the change and bringing temperature back to normal.' },
  }],

  // ---------- Chemistry ----------
  ['chemistry', 'moles', {
    id: 'gases', title: 'Gas laws', mins: 7,
    body: R`
<p>Gas behavior depends on pressure ($P$), volume ($V$), temperature ($T$), and amount ($n$, in moles).</p>
${rule(R`Always use <b>Kelvin</b> in gas laws: $K = {}^\circ C + 273$.`)}
${table(['Law', 'Equation', 'Held constant'], [["Boyle's", '$P_1V_1 = P_2V_2$', '$T$, $n$'], ["Charles's", '$\\frac{V_1}{T_1} = \\frac{V_2}{T_2}$', '$P$, $n$'], ["Gay-Lussac's", '$\\frac{P_1}{T_1} = \\frac{P_2}{T_2}$', '$V$, $n$'], ['Combined', '$\\frac{P_1V_1}{T_1} = \\frac{P_2V_2}{T_2}$', '$n$'], ['Ideal gas', '$PV = nRT$', 'nothing']])}
${worked('Example', R`<p>A gas takes up 4.0 L at 2.0 atm. If the pressure rises to 8.0 atm at the same temperature, what is the new volume?</p><p>$P_1V_1 = P_2V_2$: $(2.0)(4.0) = (8.0)V_2$, so $V_2 = 1.0$ L.</p>`)}
<p>At STP (0°C and 1 atm), one mole of any ideal gas takes up 22.4 L.</p>
${tip('Pressure and volume move opposite ways. Temperature and volume move the same way.')}`,
    check: { q: 'A balloon has 2.0 L of gas at 300 K. At constant pressure, what is its volume at 600 K?', choices: ['4.0 L', '1.0 L', '2.0 L', '8.0 L'], answer: 0, why: "Charles's law: doubling the Kelvin temperature doubles the volume." },
  }],
  ['chemistry', 'gases', {
    id: 'solutions', title: 'Solutions and concentration', mins: 6,
    body: R`
<p>A <b>solution</b> is a solute dissolved in a solvent. In salt water, salt is the solute and water is the solvent.</p>
${rule(R`<b>Molarity:</b> $M = \dfrac{\text{moles of solute}}{\text{liters of solution}}$`)}
${worked('Example', R`<p>0.50 mol of NaCl dissolved to make 2.0 L of solution: $M = \frac{0.50}{2.0} = 0.25\ M$.</p>`)}
<h3>Dilution</h3>
<p>Adding water does not change the moles of solute: $M_1V_1 = M_2V_2$.</p>
<h3>What dissolves</h3>
<ul><li>"Like dissolves like": polar dissolves polar, nonpolar dissolves nonpolar.</li>
<li>Most solids dissolve better in hotter water. Gases dissolve better in <b>colder</b> water and at higher pressure.</li></ul>
<h3>Saturation</h3>
<p>Unsaturated: can dissolve more. Saturated: holding the maximum. Supersaturated: holding more than the maximum, unstable.</p>
${tip('Molarity uses liters of the whole solution, not liters of water added.')}`,
    check: { q: 'How many moles of solute are in 0.50 L of a 2.0 M solution?', choices: ['1.0 mol', '4.0 mol', '0.25 mol', '2.5 mol'], answer: 0, why: 'Moles $= M \\times V = 2.0 \\times 0.50 = 1.0$.' },
  }],
  ['chemistry', 'solutions', {
    id: 'energy-rates', title: 'Energy, reaction rates, and equilibrium', mins: 7,
    body: R`
<h3>Energy in reactions</h3>
<ul><li><b>Exothermic:</b> releases heat, surroundings get warmer, $\Delta H < 0$.</li>
<li><b>Endothermic:</b> absorbs heat, surroundings get colder, $\Delta H > 0$.</li></ul>
${rule(R`$q = mc\Delta T$: heat equals mass times specific heat times change in temperature.`)}
<h3>Reaction rates</h3>
<p>Particles must collide with enough energy and the right orientation. Rates go up with:</p>
<ul><li>Higher temperature</li><li>Higher concentration</li><li>More surface area (smaller pieces)</li><li>A <b>catalyst</b>, which lowers activation energy and is not used up</li></ul>
<h3>Equilibrium</h3>
<p>In a reversible reaction, equilibrium is reached when the forward and reverse rates are equal. Amounts stay constant but are not necessarily equal.</p>
${rule("<b>Le Chatelier's principle:</b> if you stress a system at equilibrium, it shifts to relieve the stress.")}
${worked('Example', R`<p>For $\text{N}_2 + 3\text{H}_2 \rightleftharpoons 2\text{NH}_3$, adding $\text{H}_2$ shifts it right, making more $\text{NH}_3$. Raising the pressure also shifts it right, toward fewer gas moles.</p>`)}
${tip('A catalyst speeds up reaching equilibrium but does not change where equilibrium ends up.')}`,
    check: { q: 'What does a catalyst do?', choices: ['Lowers the activation energy', 'Raises the temperature', 'Gets used up in the reaction', 'Shifts equilibrium to the right'], answer: 0, why: 'A catalyst gives the reaction an easier path with lower activation energy, and it is not consumed.' },
  }],

  // ---------- Physics ----------
  ['physics', 'motion', {
    id: 'projectiles', title: 'Vectors and projectile motion', mins: 7,
    body: R`
<p>A <b>vector</b> has size and direction (velocity, force). A <b>scalar</b> has only size (speed, mass).</p>
<h3>Components</h3>
${rule(R`A vector of size $v$ at angle $\theta$ above horizontal has $v_x = v\cos\theta$ and $v_y = v\sin\theta$.`)}
<h3>Projectiles</h3>
<p>Treat horizontal and vertical motion separately. They share only the time.</p>
<ul><li><b>Horizontal:</b> no acceleration, so $x = v_x t$.</li>
<li><b>Vertical:</b> acceleration $g = 9.8$ m/s² downward, so $y = v_y t - \frac12 g t^2$.</li></ul>
${worked('Example', R`<p>A ball rolls off a 4.9 m table at 3 m/s. When does it land, and how far out?</p><p>Vertical: $4.9 = \frac12(9.8)t^2$, so $t = 1$ s. Horizontal: $x = 3(1) = 3$ m.</p>`)}
${rule('A ball dropped and a ball thrown horizontally from the same height hit the ground at the same time.')}
${tip('At the top of its path, a projectile still has its horizontal velocity. Only the vertical velocity is zero.')}`,
    check: { q: 'At the highest point of a projectile’s path, its vertical velocity is:', choices: ['Zero', 'Equal to its launch speed', '9.8 m/s', 'Equal to its horizontal velocity'], answer: 0, why: 'The vertical velocity changes from up to down, passing through zero at the top.' },
  }],
  ['physics', 'forces', {
    id: 'circular-gravity', title: 'Circular motion and gravity', mins: 6,
    body: R`
<p>An object moving in a circle at constant speed is still accelerating, because its direction keeps changing.</p>
${rule(R`Centripetal acceleration points to the center: $a_c = \dfrac{v^2}{r}$, and the net force is $F_c = \dfrac{mv^2}{r}$.`)}
<p>Centripetal force is not a new force. It is whatever force pulls toward the center: tension in a string, friction on tires, or gravity on a planet.</p>
<h3>Universal gravitation</h3>
${rule(R`$F = G\dfrac{m_1 m_2}{r^2}$, with $G = 6.67 \times 10^{-11}$ N·m²/kg²`)}
<ul><li>Double one mass: force doubles.</li><li>Double the distance: force drops to $\frac14$ (inverse square).</li></ul>
<p>Weight is the gravitational force on you: $W = mg$. Your mass is the same on the Moon; your weight is about $\frac16$ as much.</p>
${tip('If the string breaks, the object flies off in a straight line tangent to the circle, not outward.')}`,
    check: { q: 'If the distance between two objects triples, the gravitational force between them becomes:', choices: ['$\\frac19$ as strong', '$\\frac13$ as strong', '3 times as strong', '9 times as strong'], answer: 0, why: 'Gravity follows an inverse square law: $\\frac{1}{3^2} = \\frac19$.' },
  }],
  ['physics', 'momentum', {
    id: 'thermal', title: 'Heat and thermodynamics', mins: 6,
    body: R`
<p><b>Temperature</b> measures the average kinetic energy of particles. <b>Heat</b> is energy that flows from hotter to colder objects.</p>
${rule(R`$Q = mc\Delta T$: heat needed equals mass times specific heat times temperature change.`)}
<h3>How heat moves</h3>
<ul><li><b>Conduction:</b> through direct contact, like a hot pan handle.</li><li><b>Convection:</b> by moving fluids, like warm air rising.</li><li><b>Radiation:</b> by electromagnetic waves, like sunlight, even through empty space.</li></ul>
<h3>Phase changes</h3>
<p>While a substance melts or boils, its temperature stays constant. The energy goes into breaking bonds between particles, called <b>latent heat</b>: $Q = mL$.</p>
<h3>Laws of thermodynamics</h3>
<ul><li><b>First:</b> energy is conserved: $\Delta U = Q - W$.</li><li><b>Second:</b> heat flows naturally from hot to cold, and entropy (disorder) of an isolated system tends to increase. No engine is 100% efficient.</li></ul>
${tip('Water has a very high specific heat (4184 J/kg·°C), which is why oceans warm and cool slowly.')}`,
    check: { q: 'How much heat raises 2 kg of water by 10°C? ($c = 4184$ J/kg·°C)', choices: ['83,680 J', '41,840 J', '8,368 J', '20,920 J'], answer: 0, why: '$Q = mc\\Delta T = 2 \\times 4184 \\times 10 = 83{,}680$ J.' },
  }],
];

/** Insert the new unit lessons and the full-course titles into the built-in course list. */
export function applyHSUnits(courses) {
  for (const [cid, [title, blurb, level]] of Object.entries(HS_TITLES)) {
    const c = courses.find((x) => x.id === cid);
    if (c) Object.assign(c, { title, blurb, level });
  }
  for (const [cid, after, lesson] of HS_LESSONS) {
    const c = courses.find((x) => x.id === cid);
    if (!c || c.lessons.some((l) => l.id === lesson.id)) continue;
    const i = after ? c.lessons.findIndex((l) => l.id === after) + 1 : 0;
    c.lessons.splice(i, 0, lesson);
  }
}
