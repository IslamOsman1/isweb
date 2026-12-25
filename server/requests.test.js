import assert from 'node:assert/strict';
import { after, before, test } from 'node:test';

// Exercise real HTTP routes with an isolated model double. Never connect to a real database.
process.env.VERCEL_ENV = 'production';
process.env.MONGODB_URI = 'mongodb://127.0.0.1:27017/isweb_test';
process.env.ADMIN_PASSWORD = 'test-only-admin-password';
const { default: app } = await import('./app.js');
const { default: mongoose } = await import('mongoose');
const { default: Content } = await import('./models/Content.js');
let server, base, doc;
let failWrites = false;
const updates = [];

before(async () => {
  mongoose.connection.readyState = 1;
  doc = { settings: { brandName: 'Studio' }, requests: [] };
  Content.findOne = () => ({ select: (fields) => ({ lean: async () => fields === '-requests' ? { settings: doc.settings } : { requests: doc.requests } }) });
  Content.updateOne = async (filter, update) => {
    if (failWrites) throw new Error('Simulated storage failure');
    updates.push(update);
    if (filter['requests.id'] && !doc.requests.some((item) => item.id === filter['requests.id'])) return { matchedCount: 0 };
    if (update.$push) doc.requests.unshift(...update.$push.requests.$each);
    if (update.$set) doc.requests.find((item) => item.id === filter['requests.id']).status = update.$set['requests.$.status'];
    if (update.$pull) doc.requests = doc.requests.filter((item) => item.id !== update.$pull.requests.id);
    return { matchedCount: 1 };
  };
  Content.findOneAndUpdate = (_filter, update) => {
    updates.push(update);
    return { select: () => ({ lean: async () => { doc.settings = update.$set.settings; return { settings: doc.settings }; } }) };
  };
  server = app.listen(0, '127.0.0.1');
  await new Promise((resolve) => server.once('listening', resolve));
  base = `http://127.0.0.1:${server.address().port}/api`;
});
after(async () => { await new Promise((resolve) => server.close(resolve)); mongoose.connection.readyState = 0; });

const request = { name: ' Test Client ', email: 'client@example.test', service: 'Website', message: 'A new company website', phone: '+201234567890', company: 'Test Co', budget: 'USD 2,000', timeline: '1 month' };
const send = (path, method = 'GET', body, admin = false) => fetch(`${base}${path}`, { method, headers: { 'Content-Type': 'application/json', ...(admin ? { 'x-admin-password': process.env.ADMIN_PASSWORD } : {}) }, ...(body !== undefined ? { body: JSON.stringify(body) } : {}) });

test('public submission is stored with server-generated ID, status and date; unknown fields are discarded', async () => {
  const res = await send('/requests', 'POST', { ...request, status: 'completed', id: 'injected', unexpected: 'discard' });
  assert.equal(res.status, 201);
  const receipt = await res.json();
  assert.ok(receipt.id && receipt.id !== 'injected');
  assert.deepEqual(Object.keys(receipt).sort(), ['createdAt', 'id']);
  assert.equal(doc.requests[0].name, 'Test Client');
  assert.equal(doc.requests[0].status, 'new');
  assert.equal(doc.requests[0].unexpected, undefined);
});

test('invalid input and honeypot submissions are rejected without storage changes', async () => {
  const count = doc.requests.length;
  for (const invalid of [{ ...request, email: 'bad' }, { ...request, name: ' ' }, { ...request, message: 'a'.repeat(5001) }, { ...request, service: {} }, { ...request, website: 'spam' }]) {
    assert.equal((await send('/requests', 'POST', invalid)).status, 400);
  }
  assert.equal(doc.requests.length, count);
  assert.equal((await send('/requests', 'POST', { ...request, message: 'x'.repeat(18000) })).status, 413);
});

test('public content hides client data and request routes require server authentication', async () => {
  const content = await (await send('/content')).json();
  assert.equal(content.requests, undefined);
  const id = doc.requests[0].id;
  for (const [path, method, body] of [['/requests', 'GET'], [`/requests/${id}`, 'PATCH', { status: 'completed' }], [`/requests/${id}`, 'DELETE']]) {
    assert.equal((await send(path, method, body)).status, 401);
  }
  const inbox = await (await send('/requests', 'GET', undefined, true)).json();
  assert.equal(inbox[0].email, request.email);
});

test('content saves cannot erase requests even when sent a stale requests array', async () => {
  const count = doc.requests.length;
  const res = await send('/content', 'PUT', { settings: { brandName: 'Updated' }, requests: [], $unset: { requests: 1 } }, true);
  assert.equal(res.status, 200);
  assert.equal(doc.requests.length, count);
  assert.deepEqual(updates.at(-1), { $set: { settings: { brandName: 'Updated' } } });
});

test('simultaneous submissions use atomic pushes and retain all clients', async () => {
  const count = doc.requests.length;
  const results = await Promise.all(Array.from({ length: 5 }, (_, i) => send('/requests', 'POST', { ...request, name: `Client ${i}` })));
  assert.ok(results.every((res) => res.status === 201));
  assert.equal(doc.requests.length, count + 5);
  assert.ok(updates.slice(-5).every((update) => update.$push && !update.$set));
});

test('storage failures return an error instead of a success receipt', async () => {
  const count = doc.requests.length;
  failWrites = true;
  const res = await send('/requests', 'POST', request);
  failWrites = false;
  assert.equal(res.status, 500);
  assert.equal((await res.json()).id, undefined);
  assert.equal(doc.requests.length, count);
  mongoose.connection.readyState = 0;
  assert.equal((await send('/requests', 'POST', request)).status, 503);
  mongoose.connection.readyState = 1;
});

test('admin can update status and delete a request; missing IDs and invalid statuses are rejected', async () => {
  const id = doc.requests[0].id;
  assert.equal((await send(`/requests/${id}`, 'PATCH', { status: 'other' }, true)).status, 400);
  assert.equal((await send('/requests/missing', 'PATCH', { status: 'review' }, true)).status, 404);
  assert.equal((await send(`/requests/${id}`, 'PATCH', { status: 'contacted' }, true)).status, 200);
  assert.equal(doc.requests[0].status, 'contacted');
  assert.equal((await send(`/requests/${id}`, 'DELETE', undefined, true)).status, 200);
  assert.ok(!doc.requests.some((item) => item.id === id));
});
