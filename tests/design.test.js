import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {dashboardView,pageIcons} from '../design.js';

test('dashboard shows actual figures and animated hero in all languages',()=>{
 for(let lang=0;lang<3;lang++){
  const html=dashboardView({T:(...s)=>s[lang],total:35,classical:17,modern:6,math:12,lessons:17,attempts:4,done:3,correct:2,motion:true});
  assert.match(html,/<b>35<\/b>/);assert.match(html,/<b>4<\/b>/);
  assert.match(html,/17 /);assert.match(html,/3\/17/);
  assert.equal((html.match(/class="orbit-ring /g)||[]).length,3);
  assert.match(html,/aria-pressed="false"/);
 }
});
test('navigation covers all sections, hero asset and animation available',()=>{
 assert.equal(Object.keys(pageIcons).length,12);
 assert.ok(readFileSync(new URL('../assets/cyber-shield.webp',import.meta.url)).length>1000);
 const css=readFileSync(new URL('../style.css',import.meta.url),'utf8');
 for(const v of ['orbitDot','orbitOne','orbitTwo','orbitThree','prefers-reduced-motion','data-motion=off'])assert.ok(css.includes(v));
});
