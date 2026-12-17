import assert from "node:assert/strict";
import fs from "node:fs";

const html=fs.readFileSync("academy/high-school-health/High_School_Physical_Education_42week_index.html","utf8");

for(const forbidden of ["ADMIN_PASSCODE","ADMIN_KEY","id=\"adminBtn\"","toggleAdmin","state.admin","vnv-global-strip"]){
  assert.ok(!html.includes(forbidden),"retired public admin/legacy shell residue: "+forbidden);
}

assert.match(html,/Number\(w\.scorePct\) >= 80/);
assert.match(html,/const passed = g\.pct >= 80/);
assert.match(html,/Complete and pass all 42 weeks before submitting the final/);
assert.match(html,/const finalPassed = finalDone && finalPct >= 80/);
assert.match(html,/Final score ≥80%/);
assert.match(html,/write verification failed/);
assert.match(html,/khaemenes-pe42-backup-v1/);
assert.match(html,/Backup imported and verified/);

for(const required of [
  "vnv-language.js",
  "vnv-support.js",
  "vnv-333-ticker.js",
  "vnv-ticker-autopopulate.js",
  "vnv-header-autopopulate.js",
  "vnv-class-tools-toolbar.js",
  "vnv-ecosystem-toolbar.js"
]) assert.equal((html.match(new RegExp(required.replace(/[.*+?^$()|[\]{}\\]/g,"\\$&"),"g"))||[]).length,1,"expected one "+required);

assert.match(html,/font:400 33px/);
assert.match(html,/66px/);
assert.match(html,/font-size:24px/);

const px=[...html.matchAll(/font-size\s*:\s*([0-9.]+)px/gi)].map(m=>Number(m[1]));
assert.equal(px.filter(n=>n<16).length,0,"sub-16px typography remains");
assert.equal([...html.matchAll(/font-size\s*:\s*(0\.\d+)rem/gi)].length,0,"sub-1rem typography remains");

console.log("PE42_FUNCTIONAL_SHELL_HARDENING=PASS");
