import test from 'node:test';
import assert from 'node:assert/strict';
import { registerSchema, loginSchema } from './schemas.js';

test('registration normalizes email and trims full name', () => {
  const result = registerSchema.parse({
    email: '  DEV@EXAMPLE.COM ',
    password: 'secure-pass-123',
    role: 'CANDIDATE',
    fullName: '  Dev Singh  ',
  });
  assert.equal(result.email, 'dev@example.com');
  assert.equal(result.fullName, 'Dev Singh');
});

test('registration rejects short passwords', () => {
  const result = registerSchema.safeParse({
    email: 'dev@example.com',
    password: 'short',
    role: 'CANDIDATE',
    fullName: 'Dev Singh',
  });
  assert.equal(result.success, false);
});

test('registration rejects unsupported roles and malformed emails', () => {
  const base = {
    email: 'dev@example.com',
    password: 'secure-pass-123',
    fullName: 'Dev Singh',
  };
  assert.equal(registerSchema.safeParse({ ...base, role: 'ADMIN' }).success, false);
  assert.equal(registerSchema.safeParse({ ...base, email: 'not-an-email', role: 'CANDIDATE' }).success, false);
});

test('login accepts valid credentials and normalizes email', () => {
  const result = loginSchema.parse({ email: ' DEV@EXAMPLE.COM ', password: 'x' });
  assert.equal(result.email, 'dev@example.com');
});

test('login rejects empty password', () => {
  assert.equal(loginSchema.safeParse({ email: 'dev@example.com', password: '' }).success, false);
});
