// Run: node apr.test.mjs
import assert from "node:assert/strict";
import { apr, emi } from "./apr.js";
const near = (a, b, d = 0.01) => assert.ok(Math.abs(a - b) <= d, `${a} vs ${b}`);
near(apr(19600, 970, 24), 17.07, 0.03); // RBI Annex B: Rs 20,000 at 15%, Rs 400 of fees, EMI Rs 969.73 rounded to Rs 970, 24 months
near(apr(47050, 4584, 12), 29.88);
near(apr(49410, 4680, 12), 24.33);
near(apr(50000, emi(50000, 18, 12), 12), 18); // no charges: APR equals the interest rate
near(apr(12000, 1000, 12), 0);
assert.equal(apr(50000, 1000, 12), null);
assert.equal(apr(0, 1000, 12), null);
console.log("apr ok");
