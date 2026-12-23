/**
 * Persian Science Lab — آزمایشگاه علوم فارسی
 * Pure HTML/CSS/JS, no build step, GitHub Pages ready.
 *
 * The pure logic functions (solveQuadratic, convertUnit, molarMass,
 * parseFormula, prettifyFormula) are exported so they can be unit-tested
 * with `node --test test.mjs`. DOM wiring only runs in the browser.
 */

/* ------------------------------------------------------------------ */
/* Helpers                                                             */
/* ------------------------------------------------------------------ */

const SUPERSCRIPTS = { "-": "⁻", "0": "⁰", "1": "¹", "2": "²", "3": "³", "4": "⁴", "5": "⁵", "6": "⁶", "7": "⁷", "8": "⁸", "9": "⁹", "+": "⁺" };
const SUBSCRIPTS = { "-": "₋", "0": "₀", "1": "₁", "2": "₂", "3": "₃", "4": "₄", "5": "₅", "6": "₆", "7": "₇", "8": "₈", "9": "₉", "+": "₊" };

export const superscript = (text) => String(text).split("").map((c) => SUPERSCRIPTS[c] ?? c).join("");
export const subscript = (text) => String(text).split("").map((c) => SUBSCRIPTS[c] ?? c).join("");

/** Format a number compactly, using ×10ⁿ scientific notation when needed. */
export function formatNumber(value) {
  if (!Number.isFinite(value)) return value > 0 ? "∞" : "-∞";
  if (value === 0) return "0";
  if (Math.abs(value) >= 1e8 || Math.abs(value) < 1e-4) {
    const [mantissa, exponent] = value.toExponential(6).split("e");
    return `${mantissa.replace(/\.?0+$/, "")}×10${superscript(parseInt(exponent, 10))}`;
  }
  return String(parseFloat(value.toFixed(10)));
}

/** H2SO4 -> H₂SO₄, Ca(OH)2 -> Ca(OH)₂ */
export function prettifyFormula(formula) {
  return String(formula).replace(/(?<=[A-Za-z)])(\d+)/g, (m) => subscript(m));
}

const toFaDigits = (value) =>
  String(value).replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[Number(d)]);

/* ------------------------------------------------------------------ */
/* Quadratic equation solver                                           */
/* ------------------------------------------------------------------ */

/**
 * Solve ax² + bx + c = 0.
 * Returns { kind, delta, roots, steps[] } where kind is one of
 * "two" | "double" | "complex" | "linear" | "none" | "identity".
 */
export function solveQuadratic(a, b, c) {
  const steps = [];
  if (a === 0) {
    if (b === 0) {
      return c === 0
        ? { kind: "identity", delta: null, roots: [], steps: ["0 = 0"], message: "معادله همانی است؛ همهٔ عددهای حقیقی جواب‌اند. ℝ" }
        : { kind: "none", delta: null, roots: [], steps: [`${formatNumber(c)} = 0`], message: "معادله جواب ندارد. ∅" };
    }
    const root = -c / b;
    steps.push(`${formatNumber(b)}x ${c < 0 ? "−" : "+"} ${formatNumber(Math.abs(c))} = 0`);
    steps.push(`x = ${formatNumber(-c)} / ${formatNumber(b)}`);
    return { kind: "linear", delta: null, roots: [root], steps, message: `x = ${formatNumber(root)}` };
  }

  const delta = b * b - 4 * a * c;
  steps.push(`a = ${formatNumber(a)} ، b = ${formatNumber(b)} ، c = ${formatNumber(c)}`);
  steps.push(`Δ = b² − 4ac = (${formatNumber(b)})² − 4×(${formatNumber(a)})×(${formatNumber(c)}) = ${formatNumber(delta)}`);

  if (delta < 0) {
    const real = -b / (2 * a);
    const imag = Math.sqrt(-delta) / (2 * a);
    steps.push("Δ < 0 ⇒ در عددهای حقیقی جواب ندارد. ∅");
    return {
      kind: "complex",
      delta,
      roots: [],
      steps,
      message: `جواب‌های مختلط: x = ${formatNumber(real)} ± ${formatNumber(Math.abs(imag))}i`,
    };
  }
  if (delta === 0) {
    const root = -b / (2 * a);
    steps.push("Δ = 0 ⇒ یک جواب مضاعف دارد.");
    steps.push(`x = −b / (2a) = ${formatNumber(root)}`);
    return { kind: "double", delta, roots: [root], steps, message: `x₁ = x₂ = ${formatNumber(root)}` };
  }
  const sqrtDelta = Math.sqrt(delta);
  const x1 = (-b + sqrtDelta) / (2 * a);
  const x2 = (-b - sqrtDelta) / (2 * a);
  steps.push(`√Δ = √${formatNumber(delta)} = ${formatNumber(sqrtDelta)}`);
  steps.push("x = (−b ± √Δ) / (2a)");
  steps.push(`x₁ = (${formatNumber(-b)} + ${formatNumber(sqrtDelta)}) / ${formatNumber(2 * a)} = ${formatNumber(x1)}`);
  steps.push(`x₂ = (${formatNumber(-b)} − ${formatNumber(sqrtDelta)}) / ${formatNumber(2 * a)} = ${formatNumber(x2)}`);
  return {
    kind: "two",
    delta,
    roots: [x1, x2],
    steps,
    message: `x₁ = ${formatNumber(x1)} ، x₂ = ${formatNumber(x2)}`,
  };
}

/* ------------------------------------------------------------------ */
/* Unit converter                                                      */
/* ------------------------------------------------------------------ */

export const UNIT_CATEGORIES = {
  length: {
    label: "📏 طول",
    units: {
      mm: { label: "میلی‌متر (mm)", factor: 0.001 },
      cm: { label: "سانتی‌متر (cm)", factor: 0.01 },
      m: { label: "متر (m)", factor: 1 },
      km: { label: "کیلومتر (km)", factor: 1000 },
      in: { label: "اینچ (in)", factor: 0.0254 },
      ft: { label: "فوت (ft)", factor: 0.3048 },
      mi: { label: "مایل (mi)", factor: 1609.344 },
    },
  },
  mass: {
    label: "⚖️ جرم",
    units: {
      mg: { label: "میلی‌گرم (mg)", factor: 1e-6 },
      g: { label: "گرم (g)", factor: 0.001 },
      kg: { label: "کیلوگرم (kg)", factor: 1 },
      t: { label: "تن (t)", factor: 1000 },
      lb: { label: "پوند (lb)", factor: 0.45359237 },
      oz: { label: "اونس (oz)", factor: 0.028349523125 },
    },
  },
  temperature: {
    label: "🌡️ دما",
    units: {
      c: { label: "سلسیوس (°C)" },
      f: { label: "فارنهایت (°F)" },
      k: { label: "کلوین (K)" },
    },
  },
  speed: {
    label: "🚀 سرعت",
    units: {
      "m/s": { label: "متر بر ثانیه (m/s)", factor: 1 },
      "km/h": { label: "کیلومتر بر ساعت (km/h)", factor: 1 / 3.6 },
      mph: { label: "مایل بر ساعت (mph)", factor: 0.44704 },
      knot: { label: "گره دریایی (kn)", factor: 0.514444 },
      c: { label: "سرعت نور (c)", factor: 299792458 },
    },
  },
};

function temperatureToCelsius(value, unit) {
  if (unit === "c") return value;
  if (unit === "f") return ((value - 32) * 5) / 9;
  if (unit === "k") return value - 273.15;
  throw new Error(`واحد دمای ناشناخته: ${unit}`);
}

function celsiusToTemperature(value, unit) {
  if (unit === "c") return value;
  if (unit === "f") return (value * 9) / 5 + 32;
  if (unit === "k") return value + 273.15;
  throw new Error(`واحد دمای ناشناخته: ${unit}`);
}

/** Convert `value` between two units of one category. */
export function convertUnit(category, value, from, to) {
  const cat = UNIT_CATEGORIES[category];
  if (!cat) throw new Error(`دستهٔ ناشناخته: ${category}`);
  if (!(from in cat.units) || !(to in cat.units)) {
    throw new Error("واحد انتخاب‌شده در این دسته نیست.");
  }
  if (!Number.isFinite(value)) throw new Error("مقدار عددی معتبر نیست.");
  if (category === "temperature") {
    return celsiusToTemperature(temperatureToCelsius(value, from), to);
  }
  return (value * cat.units[from].factor) / cat.units[to].factor;
}

/* ------------------------------------------------------------------ */
/* Periodic table data (36 elements) + molar mass                      */
/* ------------------------------------------------------------------ */

export const CATEGORIES = {
  "alkali-metal": { label: "فلز قلیایی", color: "#ff5d73" },
  "alkaline-earth": { label: "فلز قلیایی خاکی", color: "#ffb340" },
  "transition-metal": { label: "فلز واسطه", color: "#ffd166" },
  "post-transition": { label: "فلز پس‌واسطه", color: "#7ee08a" },
  metalloid: { label: "شبه‌فلز", color: "#2fd4c4" },
  nonmetal: { label: "نافلز", color: "#4f8cff" },
  halogen: { label: "هالوژن", color: "#b06bff" },
  "noble-gas": { label: "گاز نجیب", color: "#ff7ad9" },
};

// [symbol, Persian name, atomic number, atomic mass, category, group (x), period (y)]
const ELEMENT_ROWS = [
  ["H", "هیدروژن", 1, 1.008, "nonmetal", 1, 1],
  ["He", "هلیوم", 2, 4.003, "noble-gas", 18, 1],
  ["Li", "لیتیم", 3, 6.94, "alkali-metal", 1, 2],
  ["Be", "بریلیم", 4, 9.012, "alkaline-earth", 2, 2],
  ["B", "بور", 5, 10.81, "metalloid", 13, 2],
  ["C", "کربن", 6, 12.011, "nonmetal", 14, 2],
  ["N", "نیتروژن", 7, 14.007, "nonmetal", 15, 2],
  ["O", "اکسیژن", 8, 15.999, "nonmetal", 16, 2],
  ["F", "فلوئور", 9, 18.998, "halogen", 17, 2],
  ["Ne", "نئون", 10, 20.18, "noble-gas", 18, 2],
  ["Na", "سدیم", 11, 22.99, "alkali-metal", 1, 3],
  ["Mg", "منیزیم", 12, 24.305, "alkaline-earth", 2, 3],
  ["Al", "آلومینیم", 13, 26.982, "post-transition", 13, 3],
  ["Si", "سیلیسیم", 14, 28.085, "metalloid", 14, 3],
  ["P", "فسفر", 15, 30.974, "nonmetal", 15, 3],
  ["S", "گوگرد", 16, 32.06, "nonmetal", 16, 3],
  ["Cl", "کلر", 17, 35.45, "halogen", 17, 3],
  ["Ar", "آرگون", 18, 39.948, "noble-gas", 18, 3],
  ["K", "پتاسیم", 19, 39.098, "alkali-metal", 1, 4],
  ["Ca", "کلسیم", 20, 40.078, "alkaline-earth", 2, 4],
  ["Sc", "اسکاندیم", 21, 44.956, "transition-metal", 3, 4],
  ["Ti", "تیتانیم", 22, 47.867, "transition-metal", 4, 4],
  ["V", "وانادیم", 23, 50.942, "transition-metal", 5, 4],
  ["Cr", "کروم", 24, 51.996, "transition-metal", 6, 4],
  ["Mn", "منگنز", 25, 54.938, "transition-metal", 7, 4],
  ["Fe", "آهن", 26, 55.845, "transition-metal", 8, 4],
  ["Co", "کبالت", 27, 58.933, "transition-metal", 9, 4],
  ["Ni", "نیکل", 28, 58.693, "transition-metal", 10, 4],
  ["Cu", "مس", 29, 63.546, "transition-metal", 11, 4],
  ["Zn", "روی", 30, 65.38, "transition-metal", 12, 4],
  ["Ga", "گالیم", 31, 69.723, "post-transition", 13, 4],
  ["Ge", "ژرمانیم", 32, 72.63, "metalloid", 14, 4],
  ["As", "آرسنیک", 33, 74.922, "metalloid", 15, 4],
  ["Se", "سلنیم", 34, 78.971, "nonmetal", 16, 4],
  ["Br", "برم", 35, 79.904, "halogen", 17, 4],
  ["Kr", "کریپتون", 36, 83.798, "noble-gas", 18, 4],
];

export const ELEMENTS = ELEMENT_ROWS.map(([symbol, nameFa, number, mass, category, x, y]) => ({
  symbol, nameFa, number, mass, category, x, y,
}));

export const ATOMIC_MASSES = Object.fromEntries(ELEMENTS.map((e) => [e.symbol, e.mass]));
// A few heavier elements that commonly appear in formulas:
Object.assign(ATOMIC_MASSES, {
  Ag: 107.868, I: 126.904, Ba: 137.327, Pt: 195.084, Au: 196.967, Hg: 200.592, Pb: 207.2, U: 238.029,
});

/** Parse a chemical formula into { elementSymbol: count }. Supports parentheses. */
export function parseFormula(formula) {
  const cleaned = String(formula).replace(/\s+/g, "");
  if (!cleaned || cleaned.length > 80) throw new Error("فرمول شیمیایی را وارد کن، مثل H2SO4");
  let index = 0;

  function parseGroup(depth = 0) {
    const counts = {};
    while (index < cleaned.length) {
      const char = cleaned[index];
      if (char === ")") {
        if (depth === 0) throw new Error("فرمول معتبر نیست؛ پرانتز اضافی دارد.");
        index += 1;
        return counts;
      }
      if (char === "(") {
        index += 1;
        const inner = parseGroup(depth + 1);
        const match = /^\d+/.exec(cleaned.slice(index));
        const multiplier = match ? parseInt(match[0], 10) : 1;
        if (match) index += match[0].length;
        for (const [el, n] of Object.entries(inner)) counts[el] = (counts[el] ?? 0) + n * multiplier;
        continue;
      }
      const match = /^([A-Z][a-z]?)(\d*)/.exec(cleaned.slice(index));
      if (!match) throw new Error("فرمول معتبر نیست؛ مثل H2SO4 یا Ca(OH)2 بنویس.");
      const [, element, digits] = match;
      if (!(element in ATOMIC_MASSES)) throw new Error(`عنصر ${element} در جدول جرم اتمی نیست.`);
      counts[element] = (counts[element] ?? 0) + (digits ? parseInt(digits, 10) : 1);
      index += match[0].length;
    }
    if (depth > 0) throw new Error("فرمول معتبر نیست؛ پرانتز بسته نشده است.");
    return counts;
  }

  const counts = parseGroup();
  if (index !== cleaned.length || Object.keys(counts).length === 0) {
    throw new Error("فرمول معتبر نیست؛ پرانتزها را بررسی کن.");
  }
  return counts;
}

/** Molar mass with a per-element breakdown. */
export function molarMass(formula) {
  const counts = parseFormula(formula);
  const breakdown = Object.entries(counts).map(([element, count]) => ({
    element,
    count,
    atomicMass: ATOMIC_MASSES[element],
    contribution: ATOMIC_MASSES[element] * count,
  }));
  const total = breakdown.reduce((sum, row) => sum + row.contribution, 0);
  return { formula: String(formula).replace(/\s+/g, ""), pretty: prettifyFormula(formula), counts, breakdown, total };
}

/* ------------------------------------------------------------------ */
/* Physics constants + quiz data                                       */
/* ------------------------------------------------------------------ */

export const PHYSICS_CONSTANTS = [
  { symbol: "c", value: "2.998×10⁸ m/s", name: "سرعت نور در خلأ" },
  { symbol: "h", value: "6.626×10⁻³⁴ J·s", name: "ثابت پلانک" },
  { symbol: "ℏ", value: "1.055×10⁻³⁴ J·s", name: "ثابت پلانک کاهش‌یافته" },
  { symbol: "G", value: "6.674×10⁻¹¹ N·m²/kg²", name: "ثابت گرانش" },
  { symbol: "g", value: "9.81 m/s²", name: "شتاب گرانش زمین" },
  { symbol: "N_A", value: "6.022×10²³ mol⁻¹", name: "عدد آووگادرو" },
  { symbol: "R", value: "8.314 J/(mol·K)", name: "ثابت گازها" },
  { symbol: "k_B", value: "1.381×10⁻²³ J/K", name: "ثابت بولتزمن" },
  { symbol: "e", value: "1.602×10⁻¹⁹ C", name: "بار بنیادی" },
  { symbol: "m_e", value: "9.109×10⁻³¹ kg", name: "جرم الکترون" },
  { symbol: "ε₀", value: "8.854×10⁻¹² F/m", name: "گذردهی خلأ" },
  { symbol: "π", value: "3.14159…", name: "عدد پی" },
];

export const QUIZ_QUESTIONS = [
  {
    question: "🧮 ریشه‌های معادلهٔ x² − 5x + 6 = 0 کدام‌اند؟",
    options: ["x₁ = 2 ، x₂ = 3", "x₁ = −2 ، x₂ = −3", "x₁ = 1 ، x₂ = 6", "x₁ = 5 ، x₂ = 6"],
    answer: 0,
    explain: "Δ = 25 − 24 = 1 و x = (5 ± 1)/2 پس ریشه‌ها ۲ و ۳ هستند.",
  },
  {
    question: "⚛️ سرعت نور در خلأ تقریباً چقدر است؟",
    options: ["3×10⁶ m/s", "3×10⁸ m/s", "3×10¹⁰ m/s", "340 m/s"],
    answer: 1,
    explain: "c ≈ 2.998×10⁸ m/s؛ سریع‌ترین سرعت ممکن در جهان.",
  },
  {
    question: "🧪 جرم مولی آب (H₂O) تقریباً چند گرم بر مول است؟",
    options: ["10 g/mol", "16 g/mol", "18 g/mol", "20 g/mol"],
    answer: 2,
    explain: "M(H₂O) = 2×1.008 + 15.999 ≈ 18.015 g/mol",
  },
  {
    question: "🧬 کدام اندامک، نیروگاه سلول است و ATP تولید می‌کند؟",
    options: ["هسته", "ریبوزوم", "دستگاه گلژی", "میتوکندری"],
    answer: 3,
    explain: "میتوکندری با تنفس سلولی انرژی (ATP) تولید می‌کند.",
  },
  {
    question: "🌍 کدام لایهٔ زمین از نظر حجم بزرگ‌ترین است؟",
    options: ["پوسته", "گوشته", "هستهٔ بیرونی", "هستهٔ درونی"],
    answer: 1,
    explain: "گوشته حدود ۸۴٪ حجم زمین را تشکیل می‌دهد.",
  },
  {
    question: "🧮 مقدار ∫ 3x² dx چیست؟",
    options: ["x³ + C", "6x + C", "3x³ + C", "x² + C"],
    answer: 0,
    explain: "∫xⁿ dx = xⁿ⁺¹/(n+1) + C پس ∫3x² dx = x³ + C",
  },
  {
    question: "⚛️ واحد نیرو در دستگاه SI چیست؟",
    options: ["ژول (J)", "وات (W)", "نیوتن (N)", "پاسکال (Pa)"],
    answer: 2,
    explain: "نیوتن: 1 N = 1 kg·m/s² و از قانون دوم نیوتن F = ma می‌آید.",
  },
  {
    question: "🧪 pH محلولی با [H⁺] = 10⁻³ mol/L چقدر است؟",
    options: ["11", "7", "1", "3"],
    answer: 3,
    explain: "pH = −log₁₀[H⁺] = −log₁₀(10⁻³) = 3؛ محلول اسیدی است.",
  },
  {
    question: "🧬 در آمیزش Aa × Aa، نسبت فنوتیپی غالب به مغلوب چقدر است؟",
    options: ["۱ به ۱", "۳ به ۱", "۹ به ۷", "همه غالب"],
    answer: 1,
    explain: "جدول پانت: AA، Aa، Aa، aa ⇒ سه فنوتیپ غالب و یک مغلوب.",
  },
  {
    question: "🌍 عامل اصلی حرکت صفحه‌های سنگ‌کره چیست؟",
    options: ["جزر و مد", "چرخش زمین", "جریان همرفتی گوشته", "بادهای خورشیدی"],
    answer: 2,
    explain: "گرمای درونی زمین جریان‌های همرفتی در گوشته می‌سازد و صفحه‌ها را جابه‌جا می‌کند.",
  },
];

/* ------------------------------------------------------------------ */
/* DOM wiring (browser only)                                           */
/* ------------------------------------------------------------------ */

if (typeof document !== "undefined") {
  const $ = (selector) => document.querySelector(selector);

  /* ---- Quadratic solver ---- */
  const solverForm = $("#solver-form");
  const solverResult = $("#solver-result");
  function runSolver() {
    const a = parseFloat($("#coef-a").value);
    const b = parseFloat($("#coef-b").value);
    const c = parseFloat($("#coef-c").value);
    if (![a, b, c].every(Number.isFinite)) {
      solverResult.innerHTML = `<p class="error">هر سه ضریب را عددی وارد کن.</p>`;
      return;
    }
    const solution = solveQuadratic(a, b, c);
    const equation = `${formatNumber(a)}x² ${b < 0 ? "−" : "+"} ${formatNumber(Math.abs(b))}x ${c < 0 ? "−" : "+"} ${formatNumber(Math.abs(c))} = 0`;
    solverResult.innerHTML = `
      <p class="step"><strong>${equation}</strong></p>
      ${solution.steps.map((step) => `<p class="step">${step}</p>`).join("")}
      <p class="final">✅ پاسخ نهایی: <span class="formula">${solution.message}</span></p>`;
  }
  solverForm.addEventListener("submit", (event) => {
    event.preventDefault();
    runSolver();
  });
  runSolver();

  /* ---- Periodic table ---- */
  const legend = $("#periodic-legend");
  legend.innerHTML = Object.values(CATEGORIES)
    .map((cat) => `<span style="--c:${cat.color}">${cat.label}</span>`)
    .join("");

  const grid = $("#periodic-grid");
  const detail = $("#element-detail");
  for (const element of ELEMENTS) {
    const cat = CATEGORIES[element.category];
    const button = document.createElement("button");
    button.type = "button";
    button.className = "element";
    button.style.setProperty("--c", cat.color);
    button.style.gridColumn = String(element.x);
    button.style.gridRow = String(element.y);
    button.setAttribute("role", "gridcell");
    button.setAttribute("aria-label", `${element.nameFa} ${element.symbol}`);
    button.innerHTML = `
      <span class="num">${element.number}</span>
      <span class="sym">${element.symbol}</span>
      <span class="mass">${formatNumber(element.mass)}</span>`;
    button.addEventListener("click", () => {
      grid.querySelectorAll(".element.selected").forEach((el) => el.classList.remove("selected"));
      button.classList.add("selected");
      detail.innerHTML = `
        <span class="big-sym" style="--c:${cat.color}">${element.symbol}</span>
        <h3>${element.nameFa} <span class="muted">(${element.symbol})</span></h3>
        <ul>
          <li>عدد اتمی: <strong>${toFaDigits(element.number)}</strong></li>
          <li>جرم اتمی: <strong>${formatNumber(element.mass)} u</strong></li>
          <li>دسته: <strong>${cat.label}</strong></li>
          <li>گروه ${toFaDigits(element.x)}، دورهٔ ${toFaDigits(element.y)}</li>
        </ul>`;
    });
    grid.appendChild(button);
  }

  /* ---- Unit converter ---- */
  const convCategory = $("#conv-category");
  const convValue = $("#conv-value");
  const convFrom = $("#conv-from");
  const convTo = $("#conv-to");
  const convResult = $("#conv-result");

  function fillUnits() {
    const units = UNIT_CATEGORIES[convCategory.value].units;
    const options = Object.entries(units)
      .map(([key, unit]) => `<option value="${key}">${unit.label}</option>`)
      .join("");
    convFrom.innerHTML = options;
    convTo.innerHTML = options;
    const keys = Object.keys(units);
    convFrom.value = keys[0];
    convTo.value = keys[Math.min(2, keys.length - 1)];
    runConverter();
  }

  function runConverter() {
    const value = parseFloat(convValue.value);
    if (!Number.isFinite(value)) {
      convResult.innerHTML = `<p class="error">یک مقدار عددی وارد کن.</p>`;
      return;
    }
    try {
      const result = convertUnit(convCategory.value, value, convFrom.value, convTo.value);
      convResult.innerHTML = `
        <p class="conv-answer">${formatNumber(value)} ${convFrom.value} = ${formatNumber(result)} ${convTo.value}</p>`;
    } catch (error) {
      convResult.innerHTML = `<p class="error">${error.message}</p>`;
    }
  }
  convCategory.addEventListener("change", fillUnits);
  [convValue, convFrom, convTo].forEach((el) => el.addEventListener("input", runConverter));
  $("#conv-swap").addEventListener("click", () => {
    [convFrom.value, convTo.value] = [convTo.value, convFrom.value];
    runConverter();
  });
  fillUnits();

  /* ---- Molar mass ---- */
  const molarForm = $("#molar-form");
  const molarInput = $("#molar-input");
  const molarResult = $("#molar-result");

  function runMolar() {
    try {
      const result = molarMass(molarInput.value);
      const rows = result.breakdown
        .map(
          (row) => `<tr>
            <td class="formula">${row.element}</td>
            <td>${toFaDigits(row.count)}</td>
            <td class="formula">${formatNumber(row.atomicMass)}</td>
            <td class="formula">${formatNumber(row.contribution)} g/mol</td>
          </tr>`,
        )
        .join("");
      molarResult.innerHTML = `
        <table>
          <thead><tr><th>عنصر</th><th>تعداد</th><th>جرم اتمی</th><th>سهم در جرم مولی</th></tr></thead>
          <tbody>${rows}</tbody>
        </table>
        <p class="final">✅ M(${result.pretty}) ≈ ${formatNumber(result.total)} g/mol</p>`;
    } catch (error) {
      molarResult.innerHTML = `<p class="error">⚠️ ${error.message}</p>`;
    }
  }
  molarForm.addEventListener("submit", (event) => {
    event.preventDefault();
    runMolar();
  });
  document.querySelectorAll(".chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      molarInput.value = chip.dataset.formula;
      runMolar();
    });
  });
  runMolar();

  /* ---- Physics constants ---- */
  $("#constants-grid").innerHTML = PHYSICS_CONSTANTS.map(
    (constant) => `
      <article class="constant-card">
        <div class="sym">${constant.symbol}</div>
        <div class="value">${constant.value}</div>
        <div class="name">${constant.name}</div>
      </article>`,
  ).join("");

  /* ---- Quiz ---- */
  const quizBody = $("#quiz-body");
  const quizProgress = $("#quiz-progress");
  const quizScore = $("#quiz-score");
  const quizBar = $("#quiz-bar");
  let quizIndex = 0;
  let quizPoints = 0;
  let quizAnswered = false;

  function renderQuiz() {
    if (quizIndex >= QUIZ_QUESTIONS.length) {
      const total = QUIZ_QUESTIONS.length;
      const medal = quizPoints === total ? "🥇 آفرین! دانشمند واقعی!" : quizPoints >= 7 ? "🥈 خیلی خوب بود!" : quizPoints >= 4 ? "🥉 بد نیست، ادامه بده!" : "🌱 تازه شروع راهه، دوباره تلاش کن!";
      quizProgress.textContent = "آزمون تمام شد";
      quizBar.style.width = "100%";
      quizBody.innerHTML = `
        <div class="quiz-final">
          <div class="score-big">${toFaDigits(quizPoints)} از ${toFaDigits(total)}</div>
          <p>${medal}</p>
          <button type="button" class="btn btn-primary" id="quiz-restart">🔄 آزمون دوباره</button>
        </div>`;
      $("#quiz-restart").addEventListener("click", () => {
        quizIndex = 0;
        quizPoints = 0;
        renderQuiz();
      });
      return;
    }

    quizAnswered = false;
    const item = QUIZ_QUESTIONS[quizIndex];
    quizProgress.textContent = `سؤال ${toFaDigits(quizIndex + 1)} از ${toFaDigits(QUIZ_QUESTIONS.length)}`;
    quizScore.textContent = `امتیاز: ${toFaDigits(quizPoints)}`;
    quizBar.style.width = `${(quizIndex / QUIZ_QUESTIONS.length) * 100}%`;
    quizBody.innerHTML = `
      <p class="quiz-question">${item.question}</p>
      <div class="quiz-options">
        ${item.options.map((option, i) => `<button type="button" class="quiz-option" data-index="${i}">${option}</button>`).join("")}
      </div>
      <div class="quiz-feedback" aria-live="polite"></div>`;

    quizBody.querySelectorAll(".quiz-option").forEach((button) => {
      button.addEventListener("click", () => {
        if (quizAnswered) return;
        quizAnswered = true;
        const chosen = Number(button.dataset.index);
        const correct = chosen === item.answer;
        if (correct) quizPoints += 1;
        quizScore.textContent = `امتیاز: ${toFaDigits(quizPoints)}`;
        quizBody.querySelectorAll(".quiz-option").forEach((optionButton) => {
          optionButton.disabled = true;
          if (Number(optionButton.dataset.index) === item.answer) optionButton.classList.add("correct");
          else if (optionButton === button) optionButton.classList.add("wrong");
        });
        const feedback = quizBody.querySelector(".quiz-feedback");
        feedback.className = `quiz-feedback ${correct ? "ok" : "no"}`;
        feedback.innerHTML = `
          ${correct ? "✅ درست گفتی!" : "❌ نشد!"} ${item.explain}
          <br><button type="button" class="btn btn-primary quiz-next" id="quiz-next">
            ${quizIndex === QUIZ_QUESTIONS.length - 1 ? "دیدن نتیجه 🏁" : "سؤال بعدی ⬅️"}
          </button>`;
        $("#quiz-next").addEventListener("click", () => {
          quizIndex += 1;
          renderQuiz();
        });
      });
    });
  }
  renderQuiz();
}
