import assert from "node:assert/strict";
import fs from "node:fs";

const html=fs.readFileSync("academy/high-school-health/courses/health-wellness/grade-11/index.html","utf8");

for(const residue of ["Grade 10","grade10","health-10","Relationships, Safety & Decision-Making 10"]){
  assert.ok(!html.includes(residue),"Grade 10 residue remains: "+residue);
}
assert.ok(!/Mark Complete|Mark Open/.test(html),"manual completion bypass remains");
assert.ok(!/vnv-global-strip|vnv-global-ecosystem-shell/.test(html),"legacy strip remains");

const m=html.match(/const MASTERY=(\{[\s\S]*?\});\nlet storageAvailable/);
assert.ok(m,"mastery bank missing");
const mastery=JSON.parse(m[1]);
assert.equal(Object.keys(mastery).length,18);
for(let week=1;week<=18;week++) assert.equal(mastery[week].length,5,"week "+week+" must have five items");
assert.equal(Object.values(mastery).reduce((n,v)=>n+v.length,0),90);

assert.match(html,/COURSE\.mastery_target/);
assert.match(html,/khaemenes-health-11-backup-v1/);
assert.match(html,/write verification failed/);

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
assert.equal(px.filter(n=>n<16).length,0);
assert.equal([...html.matchAll(/font-size\s*:\s*(0\.\d+)rem/gi)].length,0);

console.log("HEALTH_GRADE11_FUNCTIONAL_HARDENING=PASS");
