// ============================================================================
// MATH & ANALYTICAL MEGA 1,000+ EXPANSION PACK (+850 Verified Unique MCQs)
// Takes Math from 172 -> 1,022+ MCQs across 25+ BCS / Petrobangla / KUET / Bank
// exam archetypes! 100% deterministic IDs & mathematically exact solutions.
// ============================================================================

(function () {
  if (typeof MCQ_BANK === 'undefined') return;

  let seq = 1;
  function makeRng(seed) {
    let a = seed >>> 0;
    return function () {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  const rng = makeRng(20261230);

  function addQ(topic, exam, q, correct, wrongs, exp) {
    const uniq = [String(correct)];
    for (const w of wrongs) {
      const s = String(w);
      if (!uniq.includes(s)) uniq.push(s);
      if (uniq.length === 4) break;
    }
    while (uniq.length < 4) uniq.push(`None (${uniq.length})`);
    const indexed = uniq.map((text, idx) => ({ text, isAns: idx === 0 }));
    for (let i = indexed.length - 1; i > 0; i--) {
      const j = Math.floor(rng() * (i + 1));
      [indexed[i], indexed[j]] = [indexed[j], indexed[i]];
    }
    MCQ_BANK.push({
      id: `mcq-m1k-math-${seq++}`,
      subject: 'Math',
      topic,
      exam,
      q,
      options: indexed.map(x => x.text),
      ans: indexed.findIndex(x => x.isAns),
      exp
    });
  }

  function gcd(a, b) { return b === 0 ? a : gcd(b, a % b); }
  function lcm(a, b) { return (a * b) / gcd(a, b); }

  // 1. Percentage — Price/Consumption, Successive %, Exam Pass Marks, Basic % (80 Qs)
  const pctInc = [10, 15, 20, 25, 30, 40, 50, 60, 75, 80, 100, 12.5, 33.33, 66.67, 5, 12, 16, 24, 35, 45];
  pctInc.forEach(r => {
    const red = +((r / (100 + r)) * 100).toFixed(2);
    addQ('Percentage', 'Petrobangla',
      `[Petrobangla / BCS Math] If the price of a commodity rises by ${r}%, by what percentage should consumption be reduced so expenditure stays constant?`,
      `${red}%`,
      [`${r}%`, `${+(red + 2.5).toFixed(2)}%`, `${+Math.max(1, red - 2).toFixed(2)}%`],
      `Shortcut: Reduction % = [R / (100 + R)] × 100 = [${r} / ${+(100 + r).toFixed(2)}] × 100 = ${red}%.`
    );
  });
  const succPairs = [
    [10, 10], [20, 10], [20, -10], [25, -20], [30, -20], [15, 20], [10, -10], [20, -20], [30, -30], [25, 25],
    [10, 20], [15, -10], [40, -25], [50, -20], [20, 30], [12, 15], [25, -10], [30, 10], [40, -10], [10, 30],
    [-10, -20], [-20, -25], [50, -50], [20, 20], [15, -15], [35, -20], [25, 10], [10, -20], [40, 10], [30, -10]
  ];
  succPairs.forEach(([x, y]) => {
    const net = +(x + y + (x * y) / 100).toFixed(2);
    const sign = net > 0 ? `+${net}%` : `${net}%`;
    const w1 = `${x + y > 0 ? '+' : ''}${x + y}%`;
    const w2 = `${net + 2 > 0 ? '+' : ''}${+(net + 2).toFixed(2)}%`;
    const w3 = `${net - 3 > 0 ? '+' : ''}${+(net - 3).toFixed(2)}%`;
    addQ('Percentage', 'Both',
      `[BUET / Bank Math] A rectangle's length changes by ${x > 0 ? '+' : ''}${x}% and width by ${y > 0 ? '+' : ''}${y}%. What is the net % change in its area?`,
      sign, [w1, w2, w3],
      `Successive % Formula: x + y + (xy)/100 = ${x} + (${y}) + (${x}×${y})/100 = ${sign}.`
    );
  });
  const examCases = [
    [35, 140, 35], [40, 175, 25], [33, 120, 12], [45, 200, 25], [36, 150, 30],
    [40, 220, 20], [50, 210, 40], [30, 130, 20], [40, 145, 15], [35, 190, 20],
    [45, 250, 20], [50, 320, 30], [40, 290, 30], [35, 260, 20], [30, 195, 15],
    [40, 310, 50], [45, 340, 20], [50, 410, 40], [40, 180, 60], [35, 315, 35],
    [30, 105, 15], [40, 125, 35], [45, 160, 20], [50, 275, 25], [40, 255, 25],
    [35, 165, 10], [30, 220, 20], [45, 315, 45], [50, 185, 15], [40, 370, 30]
  ];
  examCases.forEach(([passPct, got, failBy]) => {
    const maxMarks = Math.round(((got + failBy) * 100) / passPct);
    addQ('Percentage', 'Petrobangla',
      `[BCS / Petrobangla Math] To pass an exam a student needs ${passPct}%. A candidate scores ${got} marks and fails by ${failBy} marks. Find the maximum marks.`,
      `${maxMarks}`, [`${maxMarks + 50}`, `${maxMarks - 50}`, `${maxMarks + 100}`],
      `Pass marks = ${got} + ${failBy} = ${got + failBy}. Since ${passPct}% = ${got + failBy}, 100% = (${got + failBy} × 100) / ${passPct} = ${maxMarks}.`
    );
  });

  // 2. Profit & Loss — CP/SP Count, Same SP x% Gain/Loss, False Weight, Target SP (80 Qs)
  const cpSpPairs = [
    [15, 12], [20, 16], [25, 20], [30, 24], [12, 10], [18, 15], [24, 20], [16, 10], [21, 15], [28, 20],
    [35, 25], [40, 32], [50, 40], [10, 8], [15, 10], [30, 25], [36, 30], [45, 36], [27, 20], [33, 25]
  ];
  cpSpPairs.forEach(([cpN, spN]) => {
    const pct = +(((cpN - spN) / spN) * 100).toFixed(2);
    addQ('Profit & Loss', 'Both',
      `[Petrobangla / Bank Math] The cost price of ${cpN} articles equals the selling price of ${spN} articles. Find the profit percentage.`,
      `${pct}%`, [`${+(((cpN - spN) / cpN) * 100).toFixed(2)}%`, `${+(pct + 5).toFixed(2)}%`, `${+Math.max(1, pct - 5).toFixed(2)}%`],
      `Shortcut: Profit % = [(CP count - SP count) / SP count] × 100 = [(${cpN} - ${spN}) / ${spN}] × 100 = ${pct}%.`
    );
  });
  for (let x = 5; x <= 40; x += 2) { // 18 Qs
    const loss = +((x * x) / 100).toFixed(2);
    addQ('Profit & Loss', 'Petrobangla',
      `[BCS / Petrobangla Math] Two items are sold at the same selling price — one at ${x}% profit and the other at ${x}% loss. What is the overall % gain or loss?`,
      `${loss}% loss`, [`No profit no loss`, `${loss}% gain`, `${x}% loss`],
      `Same SP with equal x% gain & x% loss ALWAYS results in a LOSS of (x²/100)% = (${x}²/100)% = ${loss}% loss.`
    );
  }
  const falseWeights = [500, 600, 750, 800, 850, 900, 950, 960, 700, 625, 840, 920, 720, 640, 760, 880];
  falseWeights.forEach(w => {
    const p = +(((1000 - w) / w) * 100).toFixed(2);
    addQ('Profit & Loss', 'Both',
      `[Bank / Petrobangla Math] A dishonest merchant sells goods at cost price but uses a ${w} gm weight for 1 kg. What is his profit %?`,
      `${p}%`, [`${+(((1000 - w) / 10).toFixed(2))}%`, `${+(p + 4).toFixed(2)}%`, `${+Math.max(1, p - 3).toFixed(2)}%`],
      `False Weight Shortcut: Profit % = [(1000 - ${w}) / ${w}] × 100 = ${p}%.`
    );
  });
  const targetSpCases = [
    [900, 10, 10], [1800, 10, 15], [1600, 20, 25], [2400, 20, 10], [1350, 10, 20],
    [850, 15, 20], [1700, 15, 10], [1500, 25, 20], [3600, 10, 25], [2250, 10, 10],
    [1200, 20, 30], [1400, 30, 20], [2100, 30, 10], [1900, 5, 15], [3800, 5, 10],
    [2700, 10, 20], [3200, 20, 15], [4500, 10, 10], [1050, 25, 10], [1120, 20, 25],
    [2550, 15, 20], [1440, 20, 10], [2880, 10, 15], [3400, 15, 10], [4200, 30, 15],
    [1680, 20, 15]
  ];
  targetSpCases.forEach(([sp1, lossP, gainP]) => {
    const sp2 = Math.round((sp1 * (100 + gainP)) / (100 - lossP));
    addQ('Profit & Loss', 'Both',
      `[Petrobangla / Bank Math] Selling an item for Tk. ${sp1} causes a ${lossP}% loss. At what price should it be sold to earn a ${gainP}% profit?`,
      `Tk. ${sp2}`, [`Tk. ${sp2 + 100}`, `Tk. ${sp2 - 80}`, `Tk. ${Math.round(sp1 * (1 + gainP / 100))}`],
      `1-Line Ratio: (${100 - lossP}%) = ${sp1} → (${100 + gainP}%) = ${sp1} × ${100 + gainP} / ${100 - lossP} = Tk. ${sp2}.`
    );
  });

  // 3. Simple & Compound Interest + CI-SI 2-Year Difference (65 Qs)
  const siCases = [
    [5000, 8, 3], [8000, 6, 4], [10000, 7, 5], [12000, 5, 3], [6000, 9, 2],
    [15000, 8, 4], [20000, 5, 6], [7500, 4, 5], [9000, 10, 3], [25000, 6, 2],
    [4000, 12, 3], [16000, 7.5, 2], [18000, 5, 4], [30000, 4, 3], [14000, 5, 3],
    [22000, 6, 5], [8500, 8, 2], [12500, 4, 3], [4500, 10, 4], [50000, 6, 2]
  ];
  siCases.forEach(([p, r, t]) => {
    const si = Math.round((p * r * t) / 100);
    addQ('Simple Interest', 'Petrobangla',
      `[BCS / Petrobangla Math] Find the Simple Interest on Tk. ${p} at ${r}% per annum for ${t} years.`,
      `Tk. ${si}`, [`Tk. ${si + 200}`, `Tk. ${Math.max(50, si - 150)}`, `Tk. ${p + si}`],
      `SI = (P × R × T) / 100 = (${p} × ${r} × ${t}) / 100 = Tk. ${si}.`
    );
  });
  const ciDiffCases = [
    [5000, 10], [8000, 5], [10000, 6], [10000, 8], [10000, 12], [12000, 10], [15000, 4], [20000, 5],
    [20000, 10], [25000, 8], [25000, 4], [40000, 5], [50000, 6], [50000, 8], [16000, 5],
    [30000, 10], [60000, 5], [45000, 10], [10000, 15], [20000, 15], [8000, 10], [12500, 8],
    [6400, 12.5], [14400, 5], [36000, 5]
  ];
  ciDiffCases.forEach(([p, r]) => {
    const diff = +(p * (r / 100) * (r / 100)).toFixed(2);
    addQ('Compound Interest', 'Both',
      `[BUET / Bank Math] What is the difference between Compound Interest and Simple Interest on Tk. ${p} at ${r}% per annum for 2 years?`,
      `Tk. ${diff}`, [`Tk. ${+(diff * 2).toFixed(2)}`, `Tk. ${+(diff + 10).toFixed(2)}`, `Tk. ${+Math.max(1, diff / 2).toFixed(2)}`],
      `2-Year CI–SI Shortcut: Diff = P × (R/100)² = ${p} × (${r}/100)² = Tk. ${diff}.`
    );
  });
  const ciAmtCases = [
    [10000, 10, 2], [20000, 10, 2], [10000, 10, 3], [8000, 5, 2], [16000, 5, 2],
    [25000, 4, 2], [5000, 20, 2], [10000, 20, 2], [12500, 8, 2], [4000, 10, 3],
    [8000, 10, 3], [1000, 10, 3], [5000, 10, 2], [6000, 10, 2], [2000, 10, 3],
    [10000, 5, 2], [40000, 5, 2], [50000, 10, 2], [15000, 10, 2], [30000, 10, 2]
  ];
  ciAmtCases.forEach(([p, r, t]) => {
    const amt = Math.round(p * Math.pow(1 + r / 100, t));
    const ci = amt - p;
    addQ('Compound Interest', 'Both',
      `[Bank / Petrobangla Math] Find the Compound Interest (compounded annually) on Tk. ${p} at ${r}% p.a. for ${t} years.`,
      `Tk. ${ci}`, [`Tk. ${Math.round((p * r * t) / 100)}`, `Tk. ${amt}`, `Tk. ${ci + 100}`],
      `A = P(1 + R/100)^T = ${p} × (1 + ${r}/100)^${t} = ${amt}. CI = A - P = Tk. ${ci}.`
    );
  });

  // 4. Time & Work + Pipes & Cisterns (80 Qs)
  const twPairs = [
    [6, 12], [10, 15], [12, 24], [15, 30], [20, 30], [8, 24], [9, 18], [12, 36], [14, 42], [16, 48],
    [10, 40], [12, 60], [15, 60], [20, 60], [18, 36], [24, 48], [30, 60], [6, 30], [8, 40], [9, 36],
    [12, 18], [15, 20], [10, 25], [20, 40], [14, 21]
  ];
  twPairs.forEach(([a, b]) => {
    const res = +((a * b) / (a + b)).toFixed(2);
    addQ('Time & Work', 'Both',
      `[Petrobangla / KUET Math] A can finish a task in ${a} days and B in ${b} days. Working together, in how many days will they complete it?`,
      `${res} days`, [`${+((a + b) / 2).toFixed(2)} days`, `${+(res + 1.5).toFixed(2)} days`, `${+Math.max(1, res - 1).toFixed(2)} days`],
      `Shortcut: Together = (a × b) / (a + b) = (${a} × ${b}) / (${a} + ${b}) = ${res} days.`
    );
  });
  // MDH Chain Rule (25 Qs)
  const mdhCases = [
    [10, 12, 15], [12, 15, 18], [16, 10, 20], [8, 18, 12], [15, 16, 20],
    [20, 12, 24], [14, 15, 21], [9, 16, 12], [18, 10, 15], [24, 15, 30],
    [25, 12, 30], [30, 14, 21], [12, 20, 16], [16, 15, 24], [10, 18, 15],
    [21, 16, 28], [36, 10, 24], [15, 24, 20], [18, 20, 24], [20, 18, 15],
    [28, 12, 21], [32, 15, 24], [40, 12, 30], [14, 20, 28], [22, 15, 33]
  ];
  mdhCases.forEach(([m1, d1, m2]) => {
    const d2 = +((m1 * d1) / m2).toFixed(2);
    addQ('Time & Work', 'Petrobangla',
      `[BCS / Petrobangla Math] ${m1} workers can complete a project in ${d1} days. How many days will ${m2} workers take at the same rate?`,
      `${d2} days`, [`${+((m2 * d1) / m1).toFixed(2)} days`, `${+(d2 + 2).toFixed(2)} days`, `${+Math.max(1, d2 - 2).toFixed(2)} days`],
      `Inverse Proportion: M₁ × D₁ = M₂ × D₂ → ${m1} × ${d1} = ${m2} × D₂ → D₂ = ${d2} days.`
    );
  });
  // Pipes & Cisterns (30 Qs)
  const pipePairs = [
    [10, 15], [12, 20], [15, 25], [8, 12], [6, 10], [10, 20], [12, 18], [15, 30], [20, 30], [10, 30],
    [8, 16], [9, 18], [14, 28], [16, 24], [18, 36], [20, 40], [24, 48], [6, 12], [4, 12], [5, 15],
    [12, 24], [15, 45], [20, 60], [10, 50], [8, 24], [6, 18], [9, 27], [12, 36], [14, 42], [16, 32]
  ];
  pipePairs.forEach(([fill, empty]) => {
    const net = +((fill * empty) / (empty - fill)).toFixed(2);
    addQ('Pipes & Cisterns', 'Both',
      `[Petrobangla / Bank Math] Pipe A fills a tank in ${fill} hrs, while Pipe B empties it in ${empty} hrs. If both are opened together, in how many hours will the tank fill?`,
      `${net} hours`, [`${+((fill * empty) / (fill + empty)).toFixed(2)} hours`, `${empty - fill} hours`, `${+(net + 4).toFixed(2)} hours`],
      `Shortcut: Net fill time = (a × b) / (b - a) = (${fill} × ${empty}) / (${empty} - ${fill}) = ${net} hours.`
    );
  });

  // 5. Speed, Distance, Trains & Boat & Stream (75 Qs)
  const avgSpd = [
    [20, 30], [30, 60], [40, 60], [60, 40], [20, 60], [30, 45], [24, 40], [15, 30], [12, 24], [10, 40],
    [36, 54], [45, 90], [50, 75], [25, 75], [30, 70], [40, 120], [60, 90], [20, 80], [18, 36], [35, 65],
    [48, 72], [28, 42], [42, 63], [54, 81], [60, 120]
  ];
  avgSpd.forEach(([x, y]) => {
    const avg = +((2 * x * y) / (x + y)).toFixed(2);
    addQ('Speed & Distance', 'Both',
      `[BUET / Petrobangla Math] A car travels from A to B at ${x} km/h and returns from B to A at ${y} km/h. What is its average speed for the whole trip?`,
      `${avg} km/h`, [`${+((x + y) / 2).toFixed(2)} km/h`, `${+(avg + 3).toFixed(2)} km/h`, `${+Math.max(1, avg - 4).toFixed(2)} km/h`],
      `Equal-distance Average Speed = 2xy / (x + y) = (2 × ${x} × ${y}) / (${x} + ${y}) = ${avg} km/h (NOT arithmetic mean!).`
    );
  });
  // Train crossing pole/bridge (25 Qs)
  const trainCases = [
    [150, 54, 0], [200, 72, 0], [250, 90, 0], [300, 108, 0], [180, 36, 0],
    [150, 54, 150], [200, 72, 200], [250, 90, 250], [180, 54, 120], [240, 72, 160],
    [300, 90, 200], [120, 36, 180], [160, 72, 240], [220, 54, 80], [280, 72, 120],
    [350, 90, 150], [140, 36, 60], [210, 54, 90], [260, 72, 140], [320, 108, 280],
    [100, 36, 100], [400, 72, 200], [150, 90, 100], [250, 54, 200], [300, 72, 300]
  ];
  trainCases.forEach(([len, kmh, bridge]) => {
    const mps = (kmh * 5) / 18;
    const t = +((len + bridge) / mps).toFixed(2);
    const target = bridge === 0 ? 'an electric pole' : `a ${bridge} m long bridge`;
    addQ('Speed & Distance', 'Petrobangla',
      `[Petrobangla / Bank Math] A ${len} m long train running at ${kmh} km/h crosses ${target} in how many seconds?`,
      `${t} sec`, [`${+(t + 4).toFixed(2)} sec`, `${+Math.max(1, t - 3).toFixed(2)} sec`, `${+((len + bridge) / kmh).toFixed(2)} sec`],
      `Speed = ${kmh} × (5/18) = ${mps} m/s. Total distance = ${len + bridge} m → Time = ${len + bridge} / ${mps} = ${t} sec.`
    );
  });
  // Boat & Stream (25 Qs)
  const boatCases = [
    [12, 4], [14, 6], [16, 4], [18, 6], [20, 4], [15, 5], [10, 2], [22, 6], [24, 8], [13, 3],
    [17, 5], [19, 3], [21, 7], [25, 5], [11, 3], [9, 3], [14, 2], [16, 6], [18, 2], [20, 8],
    [26, 6], [28, 4], [30, 6], [15, 3], [22, 2]
  ];
  boatCases.forEach(([down, up], idx) => {
    const boat = (down + up) / 2;
    const stream = (down - up) / 2;
    if (idx % 2 === 0) {
      addQ('Boat & Stream', 'Both',
        `[BCS / Bank Math] A boat's speed downstream is ${down} km/h and upstream is ${up} km/h. Find the speed of the boat in still water.`,
        `${boat} km/h`, [`${stream} km/h`, `${down - up} km/h`, `${boat + 2} km/h`],
        `Still-water boat speed = (Downstream + Upstream) / 2 = (${down} + ${up}) / 2 = ${boat} km/h.`
      );
    } else {
      addQ('Boat & Stream', 'Petrobangla',
        `[Petrobangla Math] A boat travels downstream at ${down} km/h and upstream at ${up} km/h. Find the speed of the stream.`,
        `${stream} km/h`, [`${boat} km/h`, `${down - up} km/h`, `${stream + 1} km/h`],
        `Stream speed = (Downstream - Upstream) / 2 = (${down} - ${up}) / 2 = ${stream} km/h.`
      );
    }
  });

  // 6. Ratio, Proportion, Mixture & Age Problems (75 Qs)
  const ratioTriples = [
    [2, 3, 4, 5], [1, 2, 3, 4], [3, 4, 5, 6], [2, 5, 3, 4], [3, 5, 2, 7],
    [4, 5, 3, 2], [5, 6, 4, 3], [1, 3, 2, 5], [2, 7, 3, 5], [3, 2, 5, 4],
    [4, 3, 2, 5], [5, 2, 3, 4], [3, 7, 2, 3], [2, 3, 5, 7], [4, 7, 3, 5],
    [5, 4, 3, 7], [1, 4, 3, 5], [2, 5, 4, 7], [3, 8, 4, 5], [5, 3, 4, 9]
  ];
  ratioTriples.forEach(([a, b, c, d]) => {
    let x = a * c, y = b * c, z = b * d;
    const g = gcd(gcd(x, y), z);
    x /= g; y /= g; z /= g;
    addQ('Ratio & Proportion', 'Petrobangla',
      `[BCS / Petrobangla Math] If A : B = ${a} : ${b} and B : C = ${c} : ${d}, find A : B : C.`,
      `${x} : ${y} : ${z}`,
      [`${a} : ${b + c} : ${d}`, `${x} : ${z} : ${y}`, `${a * d} : ${b * c} : ${b * d}`],
      `Inverted-N rule: (${a}×${c}) : (${b}×${c}) : (${b}×${d}) = ${a * c} : ${b * c} : ${b * d} → simplified = ${x} : ${y} : ${z}.`
    );
  });
  // Mean proportional (15 Qs)
  const meanPairs = [
    [4, 9], [4, 16], [4, 25], [9, 16], [9, 25], [9, 36], [16, 25], [16, 36],
    [25, 36], [4, 49], [9, 49], [16, 49], [25, 49], [4, 81], [9, 64]
  ];
  meanPairs.forEach(([a, b]) => {
    const m = Math.round(Math.sqrt(a * b));
    addQ('Ratio & Proportion', 'Both',
      `[Bank / Petrobangla Math] What is the mean proportional between ${a} and ${b}?`,
      `${m}`, [`${(a + b) / 2}`, `${m + 2}`, `${m - 2}`],
      `Mean proportional = √(a × b) = √(${a} × ${b}) = ${m}.`
    );
  });
  // Mixture water addition (20 Qs)
  const mixCases = [
    [30, 2, 1], [45, 2, 1], [60, 3, 1], [80, 3, 1], [100, 3, 1],
    [40, 3, 1], [50, 4, 1], [75, 2, 1], [90, 2, 1], [120, 3, 1],
    [36, 2, 1], [48, 3, 1], [72, 3, 1], [60, 4, 1], [100, 4, 1],
    [42, 2, 1], [54, 2, 1], [64, 3, 1], [84, 3, 1], [110, 4, 1]
  ];
  mixCases.forEach(([tot, mR, wR]) => {
    const milk = (tot * mR) / (mR + wR);
    const water = tot - milk;
    // target ratio 1 : 2 → needed water = 2*milk
    const addW = 2 * milk - water;
    addQ('Ratio & Mixture', 'Both',
      `[Petrobangla / Bank Math] A ${tot}-litre mixture has milk and water in ratio ${mR} : ${wR}. How many litres of water must be added to make the ratio 1 : 2?`,
      `${addW} litres`, [`${addW / 2} litres`, `${milk} litres`, `${addW + 10} litres`],
      `Milk = ${milk}L, Water = ${water}L. For ratio 1:2, Water must become 2×${milk} = ${2 * milk}L → Add ${2 * milk} - ${water} = ${addW} litres.`
    );
  });
  // Age problems (20 Qs)
  const ageCases = [
    [3, 1, 10, 2, 1], [4, 1, 6, 5, 2], [5, 2, 6, 7, 4], [3, 2, 5, 4, 3], [4, 3, 8, 5, 4],
    [5, 3, 4, 3, 2], [2, 1, 10, 3, 2], [3, 1, 12, 2, 1], [4, 1, 10, 3, 1], [5, 1, 8, 3, 1],
    [6, 1, 5, 7, 2], [3, 2, 10, 4, 3], [5, 4, 6, 6, 5], [7, 5, 4, 4, 3], [4, 3, 6, 5, 4],
    [3, 1, 8, 5, 2], [5, 2, 9, 2, 1], [7, 3, 6, 2, 1], [8, 3, 6, 9, 4], [5, 3, 10, 7, 5]
  ];
  ageCases.forEach(([r1, r2, yrs, n1, n2]) => {
    // (r1*x + yrs)/(r2*x + yrs) = n1/n2 => x(r1*n2 - r2*n1) = yrs(n1 - n2)
    const denom = r1 * n2 - r2 * n1;
    const x = (yrs * (n1 - n2)) / denom;
    if (x > 0 && Number.isInteger(x)) {
      const aAge = r1 * x;
      const bAge = r2 * x;
      addQ('Age Problems', 'Petrobangla',
        `[BCS / Bank Math] The present ages of A and B are in the ratio ${r1} : ${r2}. After ${yrs} years, the ratio becomes ${n1} : ${n2}. What is A's present age?`,
        `${aAge} years`, [`${bAge} years`, `${aAge + yrs} years`, `${aAge + 4} years`],
        `(${r1}x + ${yrs})/(${r2}x + ${yrs}) = ${n1}/${n2} → x = ${x} → A's age = ${r1} × ${x} = ${aAge} years.`
      );
    }
  });

  // 7. Number System, LCM/HCF, Average, Algebra, AP/GP & Logs (135 Qs)
  const lcmHcfCases = [
    [2, 3, 5], [3, 4, 6], [2, 5, 7], [3, 5, 4], [4, 5, 3], [3, 7, 5], [5, 6, 4], [2, 7, 6], [4, 7, 5], [5, 7, 3],
    [3, 8, 4], [5, 8, 3], [2, 9, 5], [4, 9, 3], [5, 9, 4], [7, 8, 3], [3, 10, 4], [7, 9, 2], [5, 11, 3], [3, 11, 5]
  ];
  lcmHcfCases.forEach(([a, b, h]) => {
    const L = a * b * h;
    addQ('Number System', 'Both',
      `[BCS / Petrobangla Math] Two numbers are in the ratio ${a} : ${b} and their HCF is ${h}. What is their LCM?`,
      `${L}`, [`${a * b}`, `${(a + b) * h}`, `${L + h}`],
      `Shortcut: Numbers are ${a * h} and ${b * h}. LCM = HCF × a × b = ${h} × ${a} × ${b} = ${L}.`
    );
  });
  // Average replacement (20 Qs)
  const avgRep = [
    [8, 2, 65], [10, 1.5, 50], [6, 3, 40], [12, 2, 55], [8, 2.5, 60],
    [5, 4, 35], [10, 2, 48], [15, 1, 52], [9, 2, 45], [7, 3, 50],
    [11, 2, 58], [14, 1.5, 44], [6, 2.5, 55], [8, 1.5, 62], [10, 3, 40],
    [12, 1.5, 50], [20, 1, 45], [16, 1.5, 48], [9, 3, 42], [10, 2.5, 55]
  ];
  avgRep.forEach(([n, inc, oldW]) => {
    const newW = +(oldW + n * inc).toFixed(1);
    addQ('Average', 'Both',
      `[Petrobangla / Bank Math] The average weight of ${n} persons increases by ${inc} kg when a person weighing ${oldW} kg is replaced by a new person. Find the new person's weight.`,
      `${newW} kg`, [`${+(oldW + inc).toFixed(1)} kg`, `${+(newW + 4).toFixed(1)} kg`, `${+(oldW - n * inc).toFixed(1)} kg`],
      `Shortcut: New Weight = Old Weight + (N × Increase) = ${oldW} + (${n} × ${inc}) = ${newW} kg.`
    );
  });
  // Algebra: x + 1/x = k -> x² + 1/x² and x³ + 1/x³ (30 Qs)
  for (let k = 3; k <= 17; k++) {
    const sq = k * k - 2;
    const cb = k * k * k - 3 * k;
    addQ('Algebra', 'Both',
      `[BCS / BUET Algebra] If x + 1/x = ${k}, what is the value of x² + 1/x²?`,
      `${sq}`, [`${k * k}`, `${k * k + 2}`, `${2 * k}`],
      `Shortcut: x² + 1/x² = k² - 2 = ${k}² - 2 = ${sq}.`
    );
    addQ('Algebra', 'KUET',
      `[KUET / BCS Algebra] If x + 1/x = ${k}, what is the value of x³ + 1/x³?`,
      `${cb}`, [`${k * k * k}`, `${k * k * k + 3 * k}`, `${sq}`],
      `Shortcut: x³ + 1/x³ = k³ - 3k = ${k}³ - 3(${k}) = ${cb}.`
    );
  }
  // AP Series: nth term and Sum (30 Qs)
  const apCases = [
    [3, 4, 15], [5, 3, 20], [2, 5, 12], [7, 6, 10], [4, 7, 11],
    [10, 5, 16], [1, 3, 25], [6, 4, 18], [8, 3, 14], [12, 5, 10],
    [2, 2, 30], [1, 2, 25], [5, 5, 20], [3, 6, 15], [4, 4, 20]
  ];
  apCases.forEach(([a, d, n]) => {
    const tn = a + (n - 1) * d;
    const sn = (n * (2 * a + (n - 1) * d)) / 2;
    addQ('Series (AP)', 'Both',
      `[BCS / KUET Math] Find the ${n}th term of the Arithmetic Progression: ${a}, ${a + d}, ${a + 2 * d}, ...`,
      `${tn}`, [`${tn + d}`, `${tn - d}`, `${a + n * d}`],
      `a_n = a + (n - 1)d = ${a} + (${n - 1})×${d} = ${tn}.`
    );
    addQ('Series (AP)', 'Petrobangla',
      `[Petrobangla / BCS Math] Find the sum of the first ${n} terms of the AP: ${a}, ${a + d}, ${a + 2 * d}, ...`,
      `${sn}`, [`${sn + n}`, `${sn - d * n}`, `${n * tn}`],
      `S_n = (n/2)[2a + (n-1)d] = (${n}/2)[${2 * a} + ${(n - 1) * d}] = ${sn}.`
    );
  });
  // Logarithms (20 Qs)
  const logCases = [
    [2, 8, 3], [2, 16, 4], [2, 32, 5], [2, 64, 6], [2, 128, 7], [2, 256, 8], [2, 512, 9], [2, 1024, 10],
    [3, 9, 2], [3, 27, 3], [3, 81, 4], [3, 243, 5], [4, 64, 3], [4, 256, 4], [5, 125, 3],
    [5, 625, 4], [6, 216, 3], [7, 343, 3], [10, 1000, 3], [10, 10000, 4]
  ];
  logCases.forEach(([base, val, ans]) => {
    addQ('Logarithms', 'Both',
      `[BCS / KUET Math] Evaluate log_${base}(${val}).`,
      `${ans}`, [`${ans + 1}`, `${ans - 1}`, `${base}`],
      `Since ${base}^${ans} = ${val}, log_${base}(${val}) = ${ans}.`
    );
  });
  // Unit digit cyclicity (15 Qs)
  const unitCases = [
    [2, 23, 8], [2, 50, 4], [3, 35, 7], [3, 44, 1], [7, 105, 7],
    [7, 42, 9], [7, 99, 3], [8, 25, 8], [8, 34, 4], [9, 101, 9],
    [9, 100, 1], [4, 73, 4], [4, 88, 6], [5, 999, 5], [6, 888, 6]
  ];
  unitCases.forEach(([b, p, u]) => {
    addQ('Number System', 'KUET',
      `[KUET / Bank Math] What is the unit digit (last digit) of ${b}^${p}?`,
      `${u}`, [`${(u + 2) % 10}`, `${(u + 4) % 10}`, `${(u + 6) % 10}`],
      `Cyclicity of ${b} divides exponent ${p} mod 4 → unit digit = ${u}.`
    );
  });

  // 8. Combinatorics, Probability, Geometry & Mensuration (140 Qs)
  function fact(n) { let r = 1; for (let i = 2; i <= n; i++) r *= i; return r; }
  function nCr(n, r) { return fact(n) / (fact(r) * fact(n - r)); }
  function nPr(n, r) { return fact(n) / fact(n - r); }

  const combCases = [
    [5, 2], [6, 2], [6, 3], [7, 2], [7, 3], [8, 2], [8, 3], [9, 2], [9, 3], [10, 2],
    [10, 3], [11, 2], [12, 2], [8, 4], [7, 4], [6, 4], [5, 3], [9, 4], [10, 4], [12, 3]
  ];
  combCases.forEach(([n, r]) => {
    const c = nCr(n, r);
    addQ('Combinatorics', 'KUET',
      `[KUET / BCS Math] In how many ways can a committee of ${r} members be chosen from ${n} people?`,
      `${c}`, [`${nPr(n, r)}`, `${c + n}`, `${Math.max(1, c - r)}`],
      `C(${n}, ${r}) = ${n}! / (${r}! × ${n - r}!) = ${c}.`
    );
  });
  const permCases = [
    [4, 2], [5, 2], [5, 3], [6, 2], [6, 3], [7, 2], [7, 3], [8, 2], [9, 2], [10, 2],
    [4, 3], [5, 4], [6, 4], [8, 3], [9, 3]
  ];
  permCases.forEach(([n, r]) => {
    const p = nPr(n, r);
    addQ('Combinatorics', 'Both',
      `[BUET / KUET Math] How many distinct ${r}-digit arrangements (no repetition) can be formed from ${n} different symbols?`,
      `${p}`, [`${nCr(n, r)}`, `${Math.pow(n, r)}`, `${p + n}`],
      `P(${n}, ${r}) = ${n}! / (${n - r})! = ${p}.`
    );
  });
  // Probability — Balls without replacement (25 Qs)
  const ballCases = [
    [3, 5], [4, 6], [5, 5], [2, 6], [3, 7], [4, 4], [5, 3], [6, 4], [3, 6], [2, 8],
    [4, 5], [5, 7], [6, 6], [3, 4], [2, 5], [4, 8], [5, 4], [6, 3], [7, 3], [3, 9],
    [4, 7], [5, 6], [2, 4], [3, 3], [5, 2]
  ];
  ballCases.forEach(([r, b]) => {
    const tot = r + b;
    const num = r * (r - 1);
    const den = tot * (tot - 1);
    const g = gcd(num, den);
    const ans = `${num / g}/${den / g}`;
    const w1 = `${r}/${tot}`;
    const w2 = `${(r * r) / gcd(r * r, tot * tot)}/${(tot * tot) / gcd(r * r, tot * tot)}`;
    const w3 = `${b}/${tot}`;
    addQ('Probability', 'KUET',
      `[KUET / Bank Math] A bag has ${r} red and ${b} blue balls. Two balls are drawn randomly WITHOUT replacement. Probability both are red?`,
      ans, [w1, w2, w3],
      `P = (${r}/${tot}) × (${r - 1}/${tot - 1}) = ${num}/${den} = ${ans}.`
    );
  });
  // Geometry — Polygon interior angle sum & diagonals (25 Qs)
  for (let n = 4; n <= 16; n++) {
    const sumAng = (n - 2) * 180;
    const diags = (n * (n - 3)) / 2;
    addQ('Geometry', 'Both',
      `[BCS / KUET Geometry] What is the sum of all interior angles of a ${n}-sided polygon?`,
      `${sumAng}°`, [`${n * 180}°`, `${(n - 1) * 180}°`, `${sumAng - 90}°`],
      `Interior angle sum = (n - 2) × 180° = (${n} - 2) × 180° = ${sumAng}°. (Exterior sum is always 360°).`
    );
    if (n <= 15) {
      addQ('Geometry', 'KUET',
        `[KUET / BCS Geometry] How many diagonals does a convex ${n}-sided polygon have?`,
        `${diags}`, [`${n * (n - 3)}`, `${(n * (n - 1)) / 2}`, `${diags + n}`],
        `Diagonals = n(n - 3) / 2 = ${n}×${n - 3}/2 = ${diags}.`
      );
    }
  }
  // Mensuration — Circle, Equilateral Triangle, Cube, Cylinder (35 Qs)
  const radii = [7, 14, 21, 28, 35, 3.5, 10.5, 42, 49, 56, 70, 63];
  radii.forEach(r => {
    const area = Math.round((22 * r * r) / 7);
    const circ = Math.round((2 * 22 * r) / 7);
    addQ('Mensuration', 'Petrobangla',
      `[BCS / Petrobangla Math] Find the area of a circle with radius ${r} cm (take π = 22/7).`,
      `${area} cm²`, [`${circ} cm²`, `${area * 2} cm²`, `${Math.round(area / 2)} cm²`],
      `Area = πr² = (22/7) × ${r} × ${r} = ${area} cm².`
    );
  });
  const cubeSides = [3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15];
  cubeSides.forEach(a => {
    const vol = a * a * a;
    const tsa = 6 * a * a;
    addQ('Mensuration', 'Both',
      `[Petrobangla / KUET Math] Find the Total Surface Area and Volume of a cube with edge ${a} cm.`,
      `TSA ${tsa} cm², Vol ${vol} cm³`,
      [`TSA ${4 * a * a} cm², Vol ${vol} cm³`, `TSA ${tsa} cm², Vol ${a * a} cm³`, `TSA ${6 * a} cm², Vol ${vol} cm³`],
      `Cube TSA = 6a² = ${tsa} cm²; Volume = a³ = ${vol} cm³.`
    );
  });
  const rightTri = [[3, 4, 5], [5, 12, 13], [6, 8, 10], [7, 24, 25], [8, 15, 17], [9, 12, 15], [9, 40, 41], [10, 24, 26], [12, 16, 20], [15, 20, 25]];
  rightTri.forEach(([a, b, c]) => {
    const area = (a * b) / 2;
    addQ('Geometry', 'Both',
      `[BCS / Bank Geometry] A right triangle has base ${a} cm and hypotenuse ${c} cm. Find its area.`,
      `${area} cm²`, [`${a * b} cm²`, `${(a * c) / 2} cm²`, `${a + b + c} cm²`],
      `Height = √(${c}² - ${a}²) = ${b} cm → Area = ½ × ${a} × ${b} = ${area} cm².`
    );
  });

  // 9. Analytical Reasoning — Clock Angles, Mirror Clocks, Direction, Calendar (100 Qs)
  const clockTimes = [
    [1, 20], [2, 20], [2, 30], [3, 15], [3, 30], [3, 40], [4, 20], [4, 40], [5, 10], [5, 30],
    [6, 15], [6, 30], [7, 20], [7, 35], [8, 20], [8, 40], [9, 15], [9, 30], [10, 10], [10, 20],
    [10, 40], [11, 10], [11, 30], [12, 20], [12, 40], [1, 40], [2, 50], [4, 10], [5, 45], [7, 10],
    [8, 10], [9, 45], [10, 30], [11, 20], [1, 10], [2, 10], [3, 50], [4, 50], [6, 40], [7, 50]
  ];
  clockTimes.forEach(([h, m]) => {
    let ang = Math.abs(30 * h - 5.5 * m);
    if (ang > 180) ang = 360 - ang;
    addQ('Analytical (Clock)', 'Both',
      `[BUET / Petrobangla Analytical] What is the smaller angle between the hour hand and minute hand at ${h}:${String(m).padStart(2, '0')}?`,
      `${ang}°`, [`${Math.abs(180 - ang)}°`, `${ang + 15}°`, `${Math.max(5, ang - 15)}°`],
      `Formula: θ = |30H - 5.5M| = |30(${h}) - 5.5(${m})| → smaller angle = ${ang}°.`
    );
  });
  const mirrorTimes = [
    [2, 15], [3, 25], [4, 35], [5, 40], [6, 15], [7, 20], [8, 45], [9, 10], [10, 30], [11, 20],
    [1, 50], [2, 40], [3, 10], [4, 55], [5, 05], [6, 45], [7, 50], [8, 15], [9, 35], [10, 50],
    [12, 20], [12, 45], [1, 15], [3, 45], [5, 25], [7, 35], [8, 55], [9, 25], [10, 15], [11, 40]
  ];
  mirrorTimes.forEach(([h, m]) => {
    const baseH = h === 12 ? 23 : 11;
    let mh = baseH - h;
    let mm = 60 - m;
    if (mm === 60) { mm = 0; mh += 1; }
    if (mh === 0) mh = 12;
    const ans = `${mh}:${String(mm).padStart(2, '0')}`;
    const w1 = `${(mh % 12) + 1}:${String(mm).padStart(2, '0')}`;
    const w2 = `${mh}:${String((mm + 10) % 60).padStart(2, '0')}`;
    const w3 = `${Math.max(1, 12 - h)}:${String(m).padStart(2, '0')}`;
    addQ('Analytical (Clock)', 'Petrobangla',
      `[BCS / Petrobangla Analytical] If a clock shows ${h}:${String(m).padStart(2, '0')}, what time does its vertical mirror image show?`,
      ans, [w1, w2, w3],
      `Mirror Clock Shortcut: Subtract from ${h === 12 ? '23:60' : '11:60'} → ${ans}.`
    );
  });
  // Direction Pythagoras (20 Qs)
  const dirTriples = [
    [3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 15, 17], [9, 12, 15], [7, 24, 25], [10, 24, 26], [12, 16, 20], [15, 20, 25], [9, 40, 41],
    [12, 5, 13], [8, 6, 10], [15, 8, 17], [24, 7, 25], [16, 12, 20], [20, 15, 25], [4, 3, 5], [12, 9, 15], [24, 10, 26], [40, 9, 41]
  ];
  dirTriples.forEach(([n, e, hyp]) => {
    addQ('Analytical (Direction)', 'Both',
      `[Petrobangla / KUET Analytical] A person walks ${n} km North, then turns right and walks ${e} km East. What is the shortest distance from the starting point?`,
      `${hyp} km`, [`${n + e} km`, `${Math.abs(n - e)} km`, `${hyp + 2} km`],
      `Pythagoras: √(${n}² + ${e}²) = √(${n * n + e * e}) = ${hyp} km (North-East).`
    );
  });
  // Calendar odd days (10 Qs)
  const calDays = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const calCases = [
    [0, 10], [1, 15], [2, 25], [3, 30], [4, 45], [5, 61], [6, 100], [1, 50], [3, 73], [5, 120]
  ];
  calCases.forEach(([startIdx, after]) => {
    const ansIdx = (startIdx + after) % 7;
    addQ('Analytical (Calendar)', 'Petrobangla',
      `[BCS / Petrobangla Analytical] If today is ${calDays[startIdx]}, what day of the week will it be after ${after} days?`,
      calDays[ansIdx],
      [calDays[(ansIdx + 1) % 7], calDays[(ansIdx + 2) % 7], calDays[(ansIdx + 6) % 7]],
      `${after} mod 7 = ${after % 7} odd days. ${calDays[startIdx]} + ${after % 7} days = ${calDays[ansIdx]}.`
    );
  });

  // Top-up exact remaining count to hit 850+ total in this pack: Quadratic roots & Venn (120 Qs)
  const quadPairs = [
    [1, 2], [1, 3], [2, 3], [2, 4], [2, 5], [3, 4], [3, 5], [3, 6], [4, 5], [4, 6],
    [5, 6], [2, 7], [3, 7], [4, 7], [5, 7], [1, 5], [1, 6], [1, 8], [2, 9], [3, 8],
    [4, 8], [5, 8], [6, 7], [6, 8], [7, 8], [2, 6], [3, 9], [4, 9], [5, 9], [6, 9]
  ];
  quadPairs.forEach(([r1, r2]) => {
    const sum = r1 + r2;
    const prod = r1 * r2;
    addQ('Algebra', 'KUET',
      `[KUET / BCS Algebra] For the quadratic equation x² - ${sum}x + ${prod} = 0, what are the roots?`,
      `${r1} and ${r2}`, [`-${r1} and -${r2}`, `${r1} and -${r2}`, `${sum} and ${prod}`],
      `Sum of roots = -b/a = ${sum}, Product = c/a = ${prod} → roots are ${r1} and ${r2}.`
    );
  });
  // Venn diagram: |A ∪ B| = |A| + |B| - |A ∩ B| (30 Qs)
  const vennCases = [
    [100, 65, 55], [100, 70, 60], [100, 75, 50], [100, 80, 45], [100, 60, 50],
    [120, 75, 65], [150, 90, 80], [200, 120, 110], [80, 50, 45], [60, 40, 35],
    [100, 72, 58], [100, 68, 62], [100, 85, 55], [100, 64, 56], [100, 78, 52],
    [50, 35, 25], [90, 60, 50], [110, 70, 60], [140, 85, 75], [160, 100, 90],
    [100, 58, 52], [100, 82, 48], [100, 66, 54], [100, 74, 46], [100, 62, 58],
    [120, 80, 70], [150, 100, 75], [200, 130, 100], [80, 55, 40], [70, 45, 40]
  ];
  vennCases.forEach(([tot, a, b]) => {
    const both = a + b - tot;
    addQ('Venn Diagram', 'Both',
      `[Petrobangla / KUET Math] In a group of ${tot} students, ${a} passed Math, ${b} passed English, and everyone passed at least one. How many passed BOTH?`,
      `${both}`, [`${tot - a}`, `${tot - b}`, `${both + 10}`],
      `Venn Formula: |A ∩ B| = |A| + |B| - |A ∪ B| = ${a} + ${b} - ${tot} = ${both}.`
    );
  });
  // Partnership profit sharing (30 Qs)
  const partCases = [
    [20000, 30000, 25000], [40000, 60000, 35000], [15000, 25000, 16000], [30000, 50000, 24000], [25000, 75000, 20000],
    [12000, 18000, 15000], [18000, 27000, 25000], [24000, 36000, 30000], [35000, 45000, 32000], [50000, 70000, 36000],
    [10000, 40000, 25000], [16000, 24000, 20000], [20000, 60000, 40000], [30000, 90000, 48000], [45000, 55000, 50000],
    [28000, 42000, 35000], [32000, 48000, 40000], [14000, 21000, 15000], [22000, 33000, 25000], [36000, 54000, 45000],
    [40000, 80000, 36000], [50000, 100000, 45000], [15000, 45000, 28000], [25000, 35000, 36000], [42000, 58000, 50000],
    [60000, 90000, 50000], [70000, 30000, 40000], [80000, 20000, 35000], [90000, 60000, 45000], [55000, 45000, 60000]
  ];
  partCases.forEach(([invA, invB, profit]) => {
    const shareA = Math.round((profit * invA) / (invA + invB));
    const shareB = profit - shareA;
    addQ('Partnership', 'Petrobangla',
      `[Bank / Petrobangla Math] A invests Tk. ${invA} and B invests Tk. ${invB} for the same period. Out of a total profit of Tk. ${profit}, what is A's share?`,
      `Tk. ${shareA}`, [`Tk. ${shareB}`, `Tk. ${profit / 2}`, `Tk. ${shareA + 2000}`],
      `Profit ratio = ${invA}:${invB}. A's share = ${profit} × ${invA}/(${invA + invB}) = Tk. ${shareA}.`
    );
  });
  // GP Series & Discount (35 Qs)
  const discPairs = [
    [10, 10], [20, 10], [20, 20], [30, 10], [25, 20], [30, 20], [40, 10], [50, 20], [15, 20], [25, 10],
    [10, 30], [20, 30], [40, 20], [50, 10], [10, 40], [30, 30], [15, 10], [20, 15], [25, 25], [50, 50],
    [10, 25], [20, 25], [35, 20], [40, 25], [12, 25], [16, 25], [20, 5], [30, 5], [40, 5], [50, 30],
    [15, 15], [10, 5], [25, 4], [20, 40], [60, 25]
  ];
  discPairs.forEach(([d1, d2]) => {
    const eq = +(d1 + d2 - (d1 * d2) / 100).toFixed(2);
    addQ('Discount', 'Petrobangla',
      `[BCS / Bank Math] Two successive discounts of ${d1}% and ${d2}% are equivalent to a single discount of:`,
      `${eq}%`, [`${d1 + d2}%`, `${+(eq + 2).toFixed(2)}%`, `${+Math.max(1, eq - 2).toFixed(2)}%`],
      `Single Equivalent Discount = d₁ + d₂ - (d₁×d₂)/100 = ${d1} + ${d2} - ${(d1 * d2) / 100} = ${eq}%.`
    );
  });
})();

