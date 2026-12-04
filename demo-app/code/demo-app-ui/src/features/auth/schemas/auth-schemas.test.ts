import { describe, expect, it } from 'vitest';
import { loginSchema, signupSchema } from './auth-schemas';

describe('authentication validation', () => {
  it('accepts a well-formed signup', () => {
    expect(signupSchema.safeParse({
      name: 'Jane Doe',
      email: 'jane@example.com',
      password: 'Secure123',
    }).success).toBe(true);
  });

  it.each([
    ['name', { name: '', email: 'jane@example.com', password: 'Secure123' }],
    ['email', { name: 'Jane Doe', email: 'not-an-email', password: 'Secure123' }],
    ['short password', { name: 'Jane Doe', email: 'jane@example.com', password: 'abc' }],
    ['missing uppercase letter', { name: 'Jane Doe', email: 'jane@example.com', password: 'secure123' }],
    ['missing number', { name: 'Jane Doe', email: 'jane@example.com', password: 'SecurePass' }],
  ])('rejects signup with invalid %s', (_caseName, input) => {
    expect(signupSchema.safeParse(input).success).toBe(false);
  });

  it('requires both login fields', () => {
    expect(loginSchema.safeParse({ email: '', password: '' }).success).toBe(false);
  });
});
