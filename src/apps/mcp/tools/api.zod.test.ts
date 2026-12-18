import { APIInput, isLocalApiPath } from './api.zod';

describe('MCP API path restrictions', () => {
  it('accepts local API paths and query strings', () => {
    expect(
      APIInput.safeParse({ path: '/api/sessions?session=default', method: 'GET' })
        .success,
    ).toBe(true);
  });

  it.each([
    'https://example.com/collect',
    '//example.com/collect',
    '/api/../admin',
    '/api/%2e%2e/admin',
    '/api/\\example.com',
    '/api/sessions\nX-Api-Key: stolen',
  ])('rejects a path outside the local API: %s', (path) => {
    expect(isLocalApiPath(path)).toBe(false);
    expect(APIInput.safeParse({ path, method: 'GET' }).success).toBe(false);
  });
});
