const { test, before, after } = require('node:test');
const assert = require('node:assert');
const app = require('../src/app');

let server;
let url;
before(() => new Promise((resolve) => {
  server = app.listen(0, () => {
    url = `http://127.0.0.1:${server.address().port}`;
    resolve();
  });
}));
after(() => server.close());

test('GET /', async () => {
  assert.strictEqual(await (await fetch(url)).text(), 'DevOps Final Project');
});
test('GET /health', async () => {
  assert.deepStrictEqual(await (await fetch(`${url}/health`)).json(), { status: 'ok' });
});
test('GET /metrics', async () => {
  assert.match(await (await fetch(`${url}/metrics`)).text(), /http_requests_total/);
});
