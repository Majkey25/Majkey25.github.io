import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { Script } from 'node:vm';

const page = readFileSync(new URL('../404.html', import.meta.url), 'utf8');
const redirect = new Script(page.match(/<script>([\s\S]*?)<\/script>/)[1]);
const origin = 'https://majkey25.github.io';

for (const [path, expected] of [
  ['/My-website-for-fun', '/init/'],
  ['/my-website-for-fun/?lang=cs#contact', '/init/?lang=cs#contact'],
  ['/My-website-for-fun/a%20b/index.html?x=1&x=2#part', '/init/a%20b/index.html?x=1&x=2#part'],
  ['/My-website-for-fun//example.org/', '/init//example.org/'],
  ['/My-website-for-fun-copy/', null],
  ['/init/missing', null],
]) {
  test(path, () => {
    const location = new URL(path, origin);
    const targets = [];
    location.replace = target => targets.push(new URL(target, location).href);
    redirect.runInNewContext({ location, URL });
    assert.deepEqual(targets, expected === null ? [] : [origin + expected]);
  });
}
