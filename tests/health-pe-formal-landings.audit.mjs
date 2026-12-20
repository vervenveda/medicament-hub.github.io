import assert from "node:assert/strict";
import fs from "node:fs";

const pe=fs.readFileSync("academy/high-school-health/courses/physical-education/index.html","utf8");
const health=fs.readFileSync("academy/high-school-health/courses/health-wellness/index.html","utf8");

for(const html of [pe,health]){
  for(const required of [
    "vnv-language.js",
    "vnv-support.js",
    "vnv-333-ticker.js",
    "vnv-ticker-autopopulate.js",
    "vnv-header-autopopulate.js",
    "vnv-class-tools-toolbar.js",
    "vnv-ecosystem-toolbar.js"
  ]) assert.equal((html.match(new RegExp(required.replace(/[.*+?^$()|[\]{}\\]/g,"\\$&"),"g"))||[]).length,1,"expected one "+required);
  const px=[...html.matchAll(/font-size\s*:\s*([0-9.]+)px/gi)].map(m=>Number(m[1]));
  assert.equal(px.filter(n=>n<16).length,0,"sub-16px typography remains");
}

for(const path of [
  "./grade-09/","./grade-10/","./grade-11/","./grade-12/",
  "../../High_School_Physical_Education_42week_index.html",
  "../../PE_grade_9/study_guide_index.html","../../PE_grade_9/quizzes_index.html",
  "../../PE_grade_10/study_guide_index.html","../../PE_grade_10/quizzes_index.html",
  "../../PE_grade_11/study_guide_index.html","../../PE_grade_11/quizzes_index.html",
  "../../PE_grade_12/study_guide_index.html","../../PE_grade_12/quizzes_index.html",
  "./reader/","../../../../tools/PE_Resource_Hub_index.html",
  "../../PE_Teacher_Guide_index.html","./standards-2024.json"
]) assert.ok(pe.includes('href="'+path+'"'),"missing PE route "+path);

for(const grade of ["./grade-09/","./grade-10/","./grade-11/","./grade-12/"]){
  assert.ok(health.includes('href="'+grade+'"'),"missing Health & Wellness grade route "+grade);
}

assert.match(pe,/font:400 33px/);
assert.match(pe,/66px/);
assert.match(pe,/font-size:24px/);
assert.match(health,/font:400 33px/);
assert.match(health,/66px/);
assert.match(health,/font-size:24px/);

console.log("HEALTH_PE_FORMAL_LANDINGS=PASS");
