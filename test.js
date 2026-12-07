const assert = require("assert");
const m = require("./index");
assert.strictEqual(m.guaranteedValueAt20Years(500), 1000);
assert.strictEqual((m.impliedAnnualRate(20) * 100).toFixed(2), "3.53");
assert.strictEqual((m.impliedSemiannualNominalRate(20) * 100).toFixed(2), "3.50");
assert.throws(() => m.impliedAnnualRate(0), RangeError);
console.log("ok");
