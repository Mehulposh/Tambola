import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createApp } from '../app.js';

// In-memory stand-in for the Mongoose model.
const users = [];
const User = {
  async create(data) {
    if (users.some((u) => u.email === data.email)) throw Object.assign(new Error(), { code: 11000 });
    const user = { _id: String(users.length + 1), stats: { gamesPlayed: 0, wins: 0 }, ...data };
    users.push(user);
    return user;
  },
  findOne: async ({ email }) => users.find((u) => u.email === email),
  findById: async (id) => users.find((u) => u._id === id),
};

test('register, login and protected profile', async (t) => {
  const server = createApp({ User, secret: 'x'.repeat(32) }).listen(0);
  t.after(() => server.close());
  const call = async (path, body, token) => {
    const res = await fetch(`http://localhost:${server.address().port}/api/auth/${path}`, {
      method: body ? 'POST' : 'GET',
      headers: { 'Content-Type': 'application/json', ...(token && { Authorization: `Bearer ${token}` }) },
      body: body && JSON.stringify(body),
    });
    return { status: res.status, data: await res.json() };
  };
  const account = { name: 'Asha', email: 'Asha@example.com', password: 'secret123' };

  assert.equal((await call('register', account)).status, 201);
  assert.equal((await call('register', account)).status, 409);
  assert.equal((await call('register', { ...account, password: 'short' })).status, 400);
  assert.equal((await call('login', { ...account, password: 'wrongpass' })).status, 401);
  const login = await call('login', account);
  assert.equal(login.status, 200);
  assert.equal((await call('me')).status, 401);
  assert.equal((await call('me', null, 'bad.token.here')).status, 401);
  const me = await call('me', null, login.data.token);
  assert.equal(me.data.user.email, 'asha@example.com');
  assert.equal(me.data.user.passwordHash, undefined);
});
