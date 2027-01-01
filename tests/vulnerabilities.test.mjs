// assert-based self-check for the /vulnerabilities markdown/search logic
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const context = { window: {}, console };
vm.runInNewContext(readFileSync(new URL('../js/vulnerabilities.js', import.meta.url), 'utf8'), context);
const { parseDoc, renderMarkdown, matchesQuery, matchesDate, sortItems, isEntryName, requestedId, formatStamp } = context.window.VulnSearch;

const sample = parseDoc('CVE-2018-4878.md', readFileSync(new URL('../vulnerabilities/CVE-2018-4878.md', import.meta.url), 'utf8'));
assert.equal(sample.id, 'CVE-2018-4878');
assert.equal(sample.title, 'Adobe Flash Player — use-after-free en Primetime SDK');
assert.equal(sample.level, 'high');
assert.equal(sample.badge, 'HIGH · 7.8');
assert.equal(Array.from(sample.tags).join(','), 'flash,use-after-free,apt37,rce,cwe-416');
assert.equal(sample.date, '2018-02-06');
assert.equal(sample.updated, '2027-01-01');
assert.match(sample.excerpt, /use-after-free/);
assert.equal(matchesQuery(sample, 'flash apt37'), true);
assert.equal(matchesQuery(sample, 'FLASH  7.8'), true);
assert.equal(matchesQuery(sample, 'inexistente-xyz'), false);

const bare = parseDoc('CVE-2021-44228.md', '# Log4Shell\n\nPrimer párrafo.\n');
assert.equal(bare.title, 'Log4Shell');
assert.equal(bare.level, 'unknown');
assert.equal(bare.badge, '');
assert.equal(bare.excerpt, 'Primer párrafo.');
assert.equal(bare.updated, '');

// Default order: most recently updated first, not published.
const dated = parseDoc('CVE-2020-0001.md', '---\npublished: 2020-01-01\nupdated: 2026-01-01\n---\n# A\n');
const recent = parseDoc('CVE-2019-0002.md', '---\npublished: 2019-01-01\nupdated: 2026-03-01\n---\n# B\n');
const middle = parseDoc('CVE-2021-0003.md', '---\nupdated: 2026-02-01\n---\n# C\n');
assert.deepEqual(sortItems([dated, recent, middle]).map(item => item.id), ['CVE-2019-0002', 'CVE-2021-0003', 'CVE-2020-0001']);

// A precise commit timestamp wins over the date-only front matter.
middle.updatedAt = '2026-02-01T10:00:00Z';
dated.updatedAt = '2026-02-01T12:00:00Z';
assert.deepEqual(sortItems([middle, dated]).map(item => item.id), ['CVE-2020-0001', 'CVE-2021-0003']);

assert.equal(matchesDate(dated, '', ''), true);
assert.equal(matchesDate(dated, '2026-02-01', ''), true);
assert.equal(matchesDate(dated, '', '2026-01-31'), false);
assert.equal(matchesDate(dated, '2026-02-01', '2026-02-01'), true);
assert.equal(matchesDate(bare, '2026-01-01', ''), false);

assert.equal(formatStamp('2026-12-21', true), '2026-12-21');
assert.match(formatStamp('2026-12-21T12:34:00Z', true), /^\d{4}-\d{2}-\d{2} \d{2}:\d{2}$/);
assert.match(formatStamp('2026-12-21T12:34:00Z', false), /^\d{4}-\d{2}-\d{2}$/);

assert.equal(isEntryName('CVE-2018-4878.md'), true);
assert.equal(isEntryName('README.md'), false);
assert.equal(isEntryName('index.html'), false);

assert.equal(requestedId('/vulnerabilities/', ''), '');
assert.equal(requestedId('/vulnerabilities/index.html', ''), '');
assert.equal(requestedId('/vulnerabilities/index', ''), '');
assert.equal(requestedId('/vulnerabilities/CVE-2018-4878', ''), 'CVE-2018-4878');
assert.equal(requestedId('/vulnerabilities/CVE-2018-4878/', ''), 'CVE-2018-4878');
assert.equal(requestedId('/vulnerabilities/', '?cve=CVE-2018-4878'), 'CVE-2018-4878');
assert.equal(requestedId('/vulnerabilities/', '?cve=CVE%201'), 'CVE 1');
assert.equal(requestedId('/vulnerabilities/%E0%A4%A', ''), '%E0%A4%A');

const html = renderMarkdown('# T\n\n**bold** y `code`\n\n- uno\n- dos\n\n> cita\n\n[ok](https://example.com) [malo](javascript:alert(1))\n\n<script>alert(1)</script>\n');
assert.match(html, /<h1>T<\/h1>/);
assert.match(html, /<strong>bold<\/strong>/);
assert.match(html, /<code>code<\/code>/);
assert.match(html, /<ul><li>uno<\/li><li>dos<\/li><\/ul>/);
assert.match(html, /<blockquote><p>cita<\/p><\/blockquote>/);
assert.match(html, /href="https:\/\/example.com" target="_blank"/);
assert.doesNotMatch(html, /javascript:/);
assert.doesNotMatch(html, /<script>/);

console.log('vulnerabilities: ok');
