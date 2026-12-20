import assert from "node:assert/strict";
import fs from "node:fs";

const html=fs.readFileSync("academy/high-school-health/courses/health-wellness/grade-09/index.html","utf8");

assert.ok(!/Mark Complete|Mark Open/.test(html),"manual completion bypass remains");
assert.ok(!/vnv-global-strip|vnv-global-ecosystem-shell/.test(html),"legacy global strip remains");

const m=html.match(/const MASTERY=(\{[\s\S]*?\});\nlet storageAvailable/);
assert.ok(m,"mastery bank missing");
const mastery=JSON.parse(m[1]);
assert.equal(Object.keys(mastery).length,18,"expected 18 mastery weeks");
for(let week=1;week<=18;week++){
  assert.ok(Array.isArray(mastery[week]),"missing week "+week);
  assert.equal(mastery[week].length,5,"week "+week+" must have five objective items");
}
assert.equal(Object.values(mastery).reduce((n,v)=>n+v.length,0),90);

assert.match(html,/COURSE\.mastery_target/);
assert.match(html,/khaemenes-health-09-backup-v1/);
assert.match(html,/write verification failed/);
assert.match(html,/recovery backup/);

for(const required of [
  "vnv-333-ticker.js",
  "vnv-ticker-autopopulate.js",
  "vnv-header-autopopulate.js",
  "vnv-language.js",
  "vnv-support.js",
  "vnv-class-tools-toolbar.js",
  "vnv-ecosystem-toolbar.js"
]) assert.equal((html.match(new RegExp(required.replace(/[.*+?^$()|[\]{}\\]/g,"\\$&"),"g"))||[]).length,1,"expected one "+required);

const px=[...html.matchAll(/font-size\s*:\s*([0-9.]+)px/gi)].map(m=>Number(m[1]));
assert.equal(px.filter(n=>n<16).length,0,"sub-16px typography remains");
assert.equal([...html.matchAll(/font-size\s*:\s*(0\.\d+)rem/gi)].length,0,"sub-1rem typography remains");

console.log("HEALTH_GRADE09_FUNCTIONAL_BLUEPRINT=PASS");
