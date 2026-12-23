import assert from "node:assert/strict";
import test from "node:test";

import {
  ELEMENTS,
  QUIZ_QUESTIONS,
  convertUnit,
  formatNumber,
  molarMass,
  parseFormula,
  prettifyFormula,
  solveQuadratic,
} from "./app.js";

test("quadratic solver: two real roots with Δ steps", () => {
  const solution = solveQuadratic(2, 3, -5);
  assert.equal(solution.kind, "two");
  assert.equal(solution.delta, 49);
  assert.deepEqual(solution.roots, [1, -2.5]);
  assert.ok(solution.steps.some((step) => step.includes("Δ = b² − 4ac")));
  assert.ok(solution.message.includes("x₁ = 1"));
  assert.ok(solution.message.includes("x₂ = -2.5"));
});

test("quadratic solver: double, complex, linear and identity cases", () => {
  assert.deepEqual(solveQuadratic(1, -4, 4).roots, [2]);
  assert.equal(solveQuadratic(1, -4, 4).kind, "double");
  assert.equal(solveQuadratic(1, 0, 1).kind, "complex");
  assert.deepEqual(solveQuadratic(0, 3, -15).roots, [5]);
  assert.equal(solveQuadratic(0, 0, 5).kind, "none");
  assert.equal(solveQuadratic(0, 0, 0).kind, "identity");
});

test("unit converter: length, mass, temperature, speed", () => {
  assert.equal(convertUnit("length", 1, "km", "m"), 1000);
  assert.ok(Math.abs(convertUnit("length", 1, "mi", "km") - 1.609344) < 1e-9);
  assert.equal(convertUnit("mass", 1, "kg", "g"), 1000);
  assert.equal(convertUnit("temperature", 100, "c", "f"), 212);
  assert.equal(convertUnit("temperature", 0, "c", "k"), 273.15);
  assert.equal(convertUnit("temperature", 32, "f", "c"), 0);
  assert.ok(Math.abs(convertUnit("speed", 36, "km/h", "m/s") - 10) < 1e-9);
  assert.throws(() => convertUnit("length", 1, "km", "kg"));
});

test("molar mass: simple, parenthesised and glucose formulas", () => {
  assert.ok(Math.abs(molarMass("H2SO4").total - 98.072) < 1e-6);
  assert.ok(Math.abs(molarMass("H2O").total - 18.015) < 1e-6);
  assert.ok(Math.abs(molarMass("Ca(OH)2").total - 74.092) < 1e-6);
  assert.deepEqual(parseFormula("C6H12O6"), { C: 6, H: 12, O: 6 });
  assert.equal(molarMass("H2SO4").pretty, "H₂SO₄");
  assert.throws(() => molarMass("Xx2"));
  assert.throws(() => molarMass("H2O)"));
});

test("periodic table data: at least 36 elements with Persian names", () => {
  assert.ok(ELEMENTS.length >= 36);
  const oxygen = ELEMENTS.find((element) => element.symbol === "O");
  assert.equal(oxygen.nameFa, "اکسیژن");
  assert.equal(oxygen.number, 8);
  assert.ok(ELEMENTS.every((element) => element.nameFa && element.mass > 0));
});

test("quiz data: 10 questions with valid answers", () => {
  assert.equal(QUIZ_QUESTIONS.length, 10);
  for (const question of QUIZ_QUESTIONS) {
    assert.equal(question.options.length, 4);
    assert.ok(question.answer >= 0 && question.answer < 4);
    assert.ok(question.explain.length > 0);
  }
});

test("symbol formatting helpers", () => {
  assert.equal(prettifyFormula("Ca(OH)2"), "Ca(OH)₂");
  assert.equal(formatNumber(299792458), "2.997925×10⁸");
  assert.equal(formatNumber(0), "0");
});
