# bond-doubling-js

Dependency-free JavaScript for one idea: Treasury guarantees that a Series EE savings bond bought now will double in value in 20 years. What annual rate does that guarantee imply?

```js
const { impliedAnnualRate, impliedSemiannualNominalRate, guaranteedValueAt20Years } = require("./index");

impliedAnnualRate(20);               // 0.03526... (about 3.53% a year, compounded yearly)
impliedSemiannualNominalRate(20);    // 0.03496... (about 3.50% nominal, compounded twice a year)
guaranteedValueAt20Years(500);       // 1000
```

## Notes

- Source for the guarantee: TreasuryDirect, [Series EE bonds](https://www.treasurydirect.gov/savings-bonds/ee-bonds/): "For EE bonds you buy now, we guarantee that the bond will double in value in 20 years, even if we have to add money at 20 years to make that happen."
- This is only the floor implied by the guarantee. Actual EE bond values depend on issue date, fixed rate, and redemption month, and are not computed here. Older and paper bonds follow different rules.
- Not financial advice.

## Tests

```
npm test
```

## Want the real number for a specific bond?

How paper bond values are worked out, with worked examples, is in [How to Calculate the Value of Paper Savings Bonds](https://savingsbondvalues.com/how-to-calculate-value-of-paper-savings-bonds/?utm_source=github&utm_medium=readme) on savingsbondvalues.com, which also has a free EE bond calculator.

MIT licensed.
