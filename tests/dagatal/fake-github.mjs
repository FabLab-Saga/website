// No network fallback. Exercise the production OAuth client, Contents and Git Data requests.
import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';
const worker = 'https://sveltia-cms-auth.magnus-588.workers.dev';
const api = 'https://api.github.com/repos/FabLab-Saga/dagatal-data';
export async function fakeGithub(context, origin) {
  let sequence = 0,
    head = 'commit-initial';
  const files = new Map(),
    trees = new Map(),
    commits = new Map(),
    snapshots = new Map();
  const published = [];
  const blob = (value) => ({ value, sha: 'blob-' + ++sequence }),
    copy = () => snapshots.set(head, new Map(files));
  // DAGATAL_FAKE_DATA seeds the fake from another data checkout (local sandbox).
  const fixture = process.env.DAGATAL_FAKE_DATA ? process.env.DAGATAL_FAKE_DATA.replace(/\/?$/, '/') : 'tests/dagatal/fixture/';
  for (const path of [
    'categories.json',
    'closures.json',
    ...(await readdir(fixture + 'events')).map((f) => 'events/' + f),
  ]) {
    let value = JSON.parse(await readFile(fixture + path));
    if (path === 'categories.json') value = value.filter((c) => c.id !== 'private');
    if (['private', 'orphan'].includes(value.id)) continue;
    files.set(path, blob(value));
  }
  copy();
  const state = {
    published,
    files,
    gate: null,
    failRef: false,
    apiCalls: 0,
    handshakes: 0,
    replace(path, value) {
      files.set(path, blob(value));
      head = 'external-' + ++sequence;
      copy();
    },
  };
  await context.route('**/*', async (route) => {
    const req = route.request(),
      url = new URL(req.url());
    if (url.origin === origin || url.protocol === 'blob:') return route.continue();
    if (url.origin === worker) {
      assert.equal(url.pathname, '/auth');
      assert.equal(url.searchParams.get('scope'), 'repo');
      assert.equal(url.searchParams.get('site_id'), '127.0.0.1');
      assert.equal(url.searchParams.get('provider'), 'github');
      state.handshakes++;
      return route.fulfill({
        contentType: 'text/html',
        body: `<script>window.addEventListener('message',e=>{if(e.source===opener&&e.origin===${JSON.stringify(origin)}&&e.data==='authorizing:github')opener.postMessage('authorization:github:success:'+JSON.stringify({provider:'github',token:'local-fixture'}),e.origin);});opener.postMessage('authorizing:github',${JSON.stringify(origin)});</script>`,
      });
    }
    assert.ok(
      req.url().startsWith(api + '/'),
      'unexpected outbound request: ' + url.origin + url.pathname,
    );
    state.apiCalls++;
    const path = url.pathname.slice(new URL(api).pathname.length),
      method = req.method(),
      body = req.postDataJSON();
    const send = (status, obj) =>
      route.fulfill({
        status,
        json: obj,
        headers: {
          'access-control-allow-origin': origin,
          'access-control-allow-methods': 'GET,POST,PUT,DELETE,PATCH,OPTIONS',
          'access-control-allow-headers':
            'Authorization, Content-Type, Accept, Cache-Control, Pragma',
        },
      });
    if (method === 'OPTIONS') return send(200, {});
    assert.equal(req.headers().authorization, 'Bearer local-fixture');
    if (path === '/git/ref/heads/main' && method === 'GET')
      return send(200, { object: { sha: head } });
    if (path.startsWith('/contents/')) {
      const file = path.slice(10);
      if (method === 'GET') {
        const data = snapshots.get(url.searchParams.get('ref'));
        assert.ok(data, 'reader must pin commit');
        if (file === 'events')
          return send(
            200,
            [...data]
              .filter(([p]) => p.startsWith('events/'))
              .map(([p, f]) => ({ name: p.slice(7), type: 'file', sha: f.sha })),
          );
        const f = data.get(file);
        return f
          ? send(200, {
              sha: f.sha,
              encoding: 'base64',
              content: Buffer.from(JSON.stringify(f.value)).toString('base64'),
            })
          : send(404, {});
      }
      assert.equal(body.branch, 'main');
      if (state.gate) await state.gate;
      const previous = files.get(file);
      if (previous?.sha !== body.sha) return send(409, { message: 'conflict' });
      if (method === 'DELETE') {
        assert.ok(previous);
        files.delete(file);
      } else {
        assert.equal(method, 'PUT');
        files.set(file, blob(JSON.parse(Buffer.from(body.content, 'base64'))));
      }
      head = 'commit-' + ++sequence;
      published.push([file]);
      copy();
      return send(200, { commit: { sha: head } });
    }
    if (method === 'GET' && path === '/git/commits/' + head)
      return send(200, { tree: { sha: 'tree-' + head } });
    if (method === 'POST' && path === '/git/trees') {
      assert.equal(body.base_tree, 'tree-' + head);
      const sha = 'tree-' + ++sequence;
      trees.set(sha, body.tree);
      return send(201, { sha });
    }
    if (method === 'POST' && path === '/git/commits') {
      assert.deepEqual(body.parents, [head]);
      const sha = 'commit-' + ++sequence;
      commits.set(sha, body);
      return send(201, { sha });
    }
    if (method === 'PATCH' && path === '/git/refs/heads/main') {
      assert.equal(body.force, false);
      const c = commits.get(body.sha);
      if (state.failRef || c.parents[0] !== head) return send(422, {});
      const edits = trees.get(c.tree);
      // Mirror GitHub: `sha: null` deletes; content must never be the JSON literal null.
      for (const e of edits) {
        if ('sha' in e && e.sha === null) { files.delete(e.path); continue; }
        assert.notEqual(e.content.trim(), 'null', `tree entry ${e.path} writes "null" instead of deleting`);
        files.set(e.path, blob(JSON.parse(e.content)));
      }
      head = body.sha;
      published.push(edits.map((e) => e.path));
      copy();
      return send(200, { object: { sha: head } });
    }
    throw Error(`Unexpected request ${method} ${path}`);
  });
  return state;
}
