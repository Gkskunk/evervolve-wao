import test from 'node:test';
import assert from 'node:assert/strict';
import { readPilot, pilotPage } from './pilot.mjs';
import snapshot from './pilot-snapshot.json' with {type:'json'};

const rows = snapshot.issues.map(issue => ({
  ...issue, html_url:'https://github.com/Gkskunk/wao-platform/issues/' + issue.number,
  body:'never include issue bodies', user:{login:'unrelated account data'},
}));

test('exposes only the nine pilot records and selected public fields', async () => {
  const data = await readPilot(async (url, init) => {
    assert.equal(new URL(url).hostname,'api.github.com');
    assert.equal(new Headers(init.headers).has('Authorization'),false);
    return Response.json([{number:1},...rows]);
  });
  assert.equal(data.retrieval,'github');
  assert.deepEqual(data.issues, snapshot.issues);
});

test('incomplete, unavailable or transferred issues fall back to the dated release snapshot', async () => {
  for (const response of [new Response(null,{status:403}), Response.json(rows.slice(1)),
    Response.json([{...rows[0],html_url:'https://example.org'},...rows.slice(1)])]) {
    const data = await readPilot(async () => response);
    assert.equal(data.retrieval,'release_snapshot');
    assert.equal(data.checkedAt,snapshot.checkedAt);
    assert.deepEqual(data.issues,snapshot.issues);
  }
});

test('renders closed and open issues separately and escapes GitHub titles', () => {
  const issues = [{...rows[0],state:'closed',title:'<em>Title</em>'}, {...rows[1],state:'open'}];
  const data = {...snapshot,issues,retrieval:'release_snapshot'};
  const html = pilotPage(data,'closed');
  assert.ok(html.includes('Closed (1)'));
  assert.ok(html.includes('&lt;em&gt;Title&lt;/em&gt;'));
  assert.ok(!html.includes(rows[1].title));
  assert.ok(html.includes('Showing the release snapshot'));
});
