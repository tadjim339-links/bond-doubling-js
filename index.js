"use strict";
// Series EE bonds bought since May 2005: Treasury guarantees the bond doubles in value in 20 years.
// This computes the annual rate that guarantee implies, and the guaranteed floor value at the 20-year point.
function impliedAnnualRate(years = 20) {
  if (!(years > 0)) throw new RangeError("years must be positive");
  return Math.pow(2, 1 / years) - 1;
}
// Rate compounded twice a year that reaches 2x in `years`.
function impliedSemiannualNominalRate(years = 20) {
  if (!(years > 0)) throw new RangeError("years must be positive");
  return 2 * (Math.pow(2, 1 / (2 * years)) - 1);
}
function guaranteedValueAt20Years(purchasePrice) {
  if (!(purchasePrice > 0)) throw new RangeError("purchasePrice must be positive");
  return Math.round(purchasePrice * 2 * 100) / 100;
}
module.exports = { impliedAnnualRate, impliedSemiannualNominalRate, guaranteedValueAt20Years };
