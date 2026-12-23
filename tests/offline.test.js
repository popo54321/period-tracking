import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { runInNewContext } from 'node:vm';

const ROOT = new URL('..', import.meta.url).pathname;
const PAGES = ['index.html', 'manifest.webmanifest'];
const CODE_FOLDERS = ['css', 'js'];

const read = (path) => readFileSync(join(ROOT, path), 'utf8');

function filesIn(folder) {
  return readdirSync(folder).flatMap((name) => {
    const path = join(folder, name);
    return statSync(path).isDirectory() ? filesIn(path) : [path];
  });
}

const iconsNamedIn = (page) => [...read(page).matchAll(/"(icons\/[^"]+)"/g)].map(([, path]) => path);

function filesSavedForOffline() {
  const list = read('sw.js').match(/const FILES = \[([\s\S]*?)\];/)[1];
  return [...list.matchAll(/'\.\/([^']*)'/g)].map(([, path]) => path).filter(Boolean);
}

test('the offline copy holds every page, script, style and icon the app uses', () => {
  const used = new Set([
    ...PAGES,
    ...PAGES.flatMap(iconsNamedIn),
    ...CODE_FOLDERS.flatMap((folder) => filesIn(join(ROOT, folder)).map((path) => relative(ROOT, path))),
  ]);
  assert.deepEqual(filesSavedForOffline().sort(), [...used].sort());
});

test('the version shown in Settings matches the offline copy', () => {
  const shown = read('js/edition/edition.js').match(/version: '([^']+)'/)[1];
  const saved = read('sw.js').match(/const VERSION = '[a-z]+-([^']+)';/)[1];
  assert.equal(saved, shown);
});

async function answerFrom({ online, saved = {}, path, mode = 'cors' }) {
  const handlers = {};
  const caches = { open: async () => ({ match: async (request) => saved[request.url ?? request] }) };
  const self = { addEventListener: (name, handler) => { handlers[name] = handler; } };
  runInNewContext(read('sw.js'), { self, caches, fetch: online, URL, Response, Request, Error, setTimeout, location: { origin: 'http://app' } });
  let answer;
  handlers.fetch({ request: { url: `http://app/${path}`, method: 'GET', mode }, respondWith: (response) => { answer = response; } });
  return answer;
}

test('a file that fails to load comes from the offline copy, and a script never gets a page instead', async () => {
  const saved = { 'http://app/js/main.js': new Response('script'), './index.html': new Response('page') };
  const broken = async () => new Response('gone', { status: 404 });
  const offline = async () => { throw new TypeError('offline'); };
  for (const online of [broken, offline]) {
    assert.equal(await (await answerFrom({ online, saved, path: 'js/main.js' })).clone().text(), 'script');
    assert.equal((await answerFrom({ online, saved, path: 'js/missing.js' })).type, 'error');
    assert.equal(await (await answerFrom({ online, saved, path: 'anything', mode: 'navigate' })).clone().text(), 'page');
  }
  assert.equal(await (await answerFrom({ online: async () => new Response('new'), saved, path: 'js/main.js' })).text(), 'new');
});

test('a page sent in place of a script is refused, and a silent network gives way to the offline copy', async () => {
  const saved = { 'http://app/js/main.js': new Response('script') };
  const loginPage = async () => new Response('<h1>Sign in</h1>', { headers: { 'content-type': 'text/html' } });
  const silent = () => new Promise(() => {});
  for (const online of [loginPage, silent]) assert.equal(await (await answerFrom({ online, saved, path: 'js/main.js' })).clone().text(), 'script');
});
