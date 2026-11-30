// Round 8: doodles drawn twice, the second pass offset with its own wobble and lighter, so each reads as a
// pencil sketch over an ink line instead of an icon with one even stroke.
const fs = require('fs');
const f = 'layouts/_partials/landing/page.html';
let s = fs.readFileSync(f, 'utf8');
const a = `<filter id="lp-wobble" x="-10%" y="-10%" width="120%" height="120%"><feTurbulence type="fractalNoise" baseFrequency="0.07" numOctaves="1" seed="3"/><feDisplacementMap in="SourceGraphic" scale="2.8"/></filter>`;
if (!s.includes(a)) throw new Error('missing wobble filter');
s = s.replace(a, `<filter id="lp-wobble" x="-10%" y="-10%" width="120%" height="120%"><feTurbulence type="fractalNoise" baseFrequency="0.07" numOctaves="1" seed="3" result="n1"/><feDisplacementMap in="SourceGraphic" in2="n1" scale="2.8" result="ink"/><feTurbulence type="fractalNoise" baseFrequency="0.11" numOctaves="1" seed="17" result="n2"/><feDisplacementMap in="SourceGraphic" in2="n2" scale="4.6" result="pass"/><feOffset in="pass" dx="1.4" dy="-1.1" result="moved"/><feComponentTransfer in="moved" result="faint"><feFuncA type="linear" slope="0.6"/></feComponentTransfer><feMerge><feMergeNode in="faint"/><feMergeNode in="ink"/></feMerge></filter>`);
fs.writeFileSync(f, s);
console.log('ok');
