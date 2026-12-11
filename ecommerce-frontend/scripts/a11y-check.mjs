/**
 * Accessibility check (WCAG 2.1 A and AA rules) for every prerendered page.
 *
 * Run after a build:  pnpm build && pnpm a11y
 *
 * Loads each dist/**\/index.html into jsdom and runs axe-core, the same rule
 * engine browser accessibility checkers use. It fails (exit 1) when any page
 * has a serious or critical problem, so it can gate a deploy. Moderate and
 * minor problems are listed but do not fail the run.
 *
 * jsdom has no layout engine, so colour contrast cannot be measured here:
 * check contrast in a real browser (Lighthouse or the axe browser extension)
 * whenever colours change. Popups, drawers and checkout steps only appear
 * after a click, so test those by hand with the keyboard and a screen reader.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { JSDOM, VirtualConsole } from 'jsdom';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const axeSource = fs.readFileSync(path.join(root, 'node_modules/axe-core/axe.min.js'), 'utf8');

if (!fs.existsSync(dist)) {
  console.error('No dist folder. Run `pnpm build` first.');
  process.exit(1);
}

/** @param {string} dir @returns {string[]} */
function htmlFiles(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) return htmlFiles(full);
    // spa.html is the empty client-side shell, not a page anyone reads.
    return entry.name.endsWith('.html') && entry.name !== 'spa.html' ? [full] : [];
  });
}

const FAILING = new Set(['serious', 'critical']);
let failures = 0;
let warnings = 0;

for (const file of htmlFiles(dist).sort()) {
  const route = '/' + path.relative(dist, path.dirname(file)).split(path.sep).join('/');
  const dom = new JSDOM(fs.readFileSync(file, 'utf8'), {
    runScripts: 'outside-only',
    pretendToBeVisual: true,
    url: `https://example.test${route === '/.' ? '/' : route}`,
    virtualConsole: new VirtualConsole(),
  });
  dom.window.eval(axeSource);
  const results = await dom.window.axe.run(dom.window.document, {
    runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'] },
    rules: { 'color-contrast': { enabled: false } },
  });
  dom.window.close();

  const label = route === '/.' ? '/' : route;
  if (results.violations.length === 0) {
    console.log(`ok    ${label}`);
    continue;
  }
  for (const violation of results.violations) {
    const isFailing = FAILING.has(violation.impact);
    if (isFailing) failures += 1;
    else warnings += 1;
    console.log(
      `${isFailing ? 'FAIL' : 'warn'}  ${label}  ${violation.id} (${violation.impact}): ${violation.help}`,
    );
    for (const node of violation.nodes.slice(0, 5)) {
      console.log(`        ${node.target.join(' ')}`);
    }
  }
}

console.log(`\n${failures} serious or critical, ${warnings} moderate or minor.`);
process.exit(failures > 0 ? 1 : 0);
