/**
 * Guard: every relative link, section link and picture in the documents resolves.
 * The manual once sent readers to a section that did not exist.
 */
import { existsSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const root = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const anchor = (heading) => heading.toLowerCase().replace(/[^\w\s-]/g, '').trim().replace(/\s/g, '-');

test.each(['README.md', 'USER_MANUAL.md'])('every link in %s resolves', (doc) => {
  const text = readFileSync(join(root, doc), 'utf8');
  const anchors = new Set([...text.matchAll(/^#+ (.+?)\r?$/gm)].map((m) => anchor(m[1])));
  const links = [...text.matchAll(/\]\(([^)\s]+)\)/g)].map((m) => m[1]).filter((link) => !/^https?:/.test(link));
  expect(links.length).toBeGreaterThan(0);
  expect(links.filter((link) => (link.startsWith('#') ? !anchors.has(link.slice(1)) : !existsSync(join(root, link))))).toEqual([]);
});
