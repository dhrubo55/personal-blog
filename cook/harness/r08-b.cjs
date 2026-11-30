// Round 8, part b: two more doodles in the about section, on subjects from its own copy
// (database migrations, log reading), in the empty band beside the prose and beside the stack.
const fs = require('fs');
const edit = (f, pairs) => {
  let s = fs.readFileSync(f, 'utf8');
  for (const [a, b] of pairs) { if (!s.includes(a)) throw new Error(f + ' missing: ' + a.slice(0, 90)); s = s.replace(a, b); }
  fs.writeFileSync(f, s);
};
edit('layouts/_partials/landing/page.html', [
  [`(slice "key" "procs" "wave" "spark" "plug")`, `(slice "key" "procs" "wave" "spark" "plug" "database" "logs")`],
]);
edit('assets/css/pages/landing.css', [
  [`.lp-decor--about .lp-decor__item:nth-child(1) {`, `.lp-decor--about .lp-decor__item:nth-child(6) { color: var(--lp-mint); left: 860px; top: 640px; width: 54px; height: 54px; rotate: 8deg; }
.lp-decor--about .lp-decor__item:nth-child(7) { color: var(--lp-blue); left: 652px; top: 290px; width: 44px; height: 44px; rotate: -10deg; }
.lp-decor--about .lp-decor__item:nth-child(1) {`],
]);
console.log('ok');
