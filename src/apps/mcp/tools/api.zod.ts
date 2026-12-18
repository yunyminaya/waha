import { z } from 'zod';

export function isLocalApiPath(path: string): boolean {
  if (!path.startsWith('/api/') || /[\\\u0000-\u001f\u007f]/.test(path)) {
    return false;
  }

  try {
    const url = new URL(path, 'http://localhost');
    return url.origin === 'http://localhost' && url.pathname.startsWith('/api/');
  } catch {
    return false;
  }
}

export const APIInput = z.object({
  path: z
    .string()
    .refine(isLocalApiPath, 'Only local /api/ paths are allowed')
    .describe(
      'Local API path to call, e.g. /api/sessions?session=default. Absolute URLs are not allowed.',
    ),
  method: z
    .enum(['GET', 'POST', 'DELETE', 'PATCH'])
    .describe('API method to call'),
  body: z.any().optional().describe('Body if required by openapi spec'),
});
