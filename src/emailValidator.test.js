const assert = require("node:assert/strict");
const { isValidEmail } = require("./emailValidator");

const cases = [
  { input: "user@example.com", expected: true },
  { input: "maria.garcia+tag@empresa.co", expected: true },
  { input: "invalid", expected: false },
  { input: "sin-arroba.com", expected: false },
  { input: "doble@@arroba.com", expected: false },
  { input: " espacio@mail.com", expected: false },
  { input: "user@dominio", expected: false },
  { input: ".user@example.com", expected: false },
  { input: "user..name@example.com", expected: false },
  { input: "", expected: false },
  { input: null, expected: false },
];

for (const { input, expected } of cases) {
  assert.equal(
    isValidEmail(input),
    expected,
    `isValidEmail(${JSON.stringify(input)}) debería ser ${expected}`
  );
}

console.log(`✓ ${cases.length} casos pasaron`);
