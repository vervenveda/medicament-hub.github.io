import assert from "node:assert/strict";
import fs from "node:fs";

const html=fs.readFileSync("academy/high-school-health/index.html","utf8");

for(const route of [
  "./courses/health-wellness/",
  "./courses/health-wellness/grade-09/",
  "./courses/health-wellness/grade-10/",
  "./courses/health-wellness/grade-11/",
  "./courses/health-wellness/grade-12/",
  "./courses/physical-education/",
  "./courses/physical-education/grade-09/",
  "./courses/physical-education/grade-10/",
  "./courses/physical-education/grade-11/",
  "./courses/physical-education/grade-12/",
  "./High_School_Physical_Education_42week_index.html",
  "./PE_Teacher_Guide_index.html",
  "./courses/physical-education/reader/",
  "./courses/electives/"
]) assert.ok(html.includes(route),"missing route "+route);

for(const required of [
  "vnv-333-ticker.js",
  "vnv-ticker-autopopulate.js",
  "vnv-header-autopopulate.js",
  "vnv-language.js",
  "vnv-support.js",
  "vnv-class-tools-toolbar.js",
  "vnv-ecosystem-toolbar.js"
]) assert.equal((html.match(new RegExp(required.replace(/[.*+?^$()|[\]{}\\]/g,"\\$&"),"g"))||[]).length,1,"expected one "+required);

assert.equal((html.match(/class="grade-card"/g)||[]).length,4);
assert.equal((html.match(/<details>/g)||[]).length,2);
assert.match(html,/font:400 33px/);
assert.match(html,/66px/);
assert.match(html,/font-size:24px/);

const px=[...html.matchAll(/font-size\s*:\s*([0-9.]+)px/gi)].map(m=>Number(m[1]));
assert.equal(px.filter(n=>n<16).length,0,"sub-16 typography remains");

console.log("HEALTH_ACADEMY_FRONT_DOOR=PASS");
