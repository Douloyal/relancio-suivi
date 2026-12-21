import { beforeEach, afterEach, describe, expect, it, vi } from 'vitest';

const mocks = vi.hoisted(() => ({
  getRequest: vi.fn(),
  getClaims: vi.fn(),
  createClient: vi.fn(),
}));

vi.mock('@tanstack/react-start', () => ({
  createMiddleware: () => ({ server: (handler: unknown) => handler }),
}));
vi.mock('@tanstack/react-start/server', () => ({ getRequest: mocks.getRequest }));
vi.mock('@supabase/supabase-js', () => ({ createClient: mocks.createClient }));

import { requireSupabaseAuth } from '@/integrations/supabase/auth-middleware';

// Execute the real middleware body without an HTTP server or a live account.
const authenticate = requireSupabaseAuth as unknown as (options: { next: ReturnType<typeof vi.fn> }) => Promise<unknown>;

describe('private server authentication', () => {
  let next: ReturnType<typeof vi.fn>;
  beforeEach(() => {
    vi.clearAllMocks();
    vi.stubEnv('SUPABASE_URL', 'https://auth-test.invalid');
    vi.stubEnv('SUPABASE_PUBLISHABLE_KEY', 'sb_publishable_test_only');
    mocks.createClient.mockReturnValue({ auth: { getClaims: mocks.getClaims } });
    mocks.getClaims.mockResolvedValue({ data: { claims: { sub: 'test-user' } }, error: null });
    next = vi.fn().mockResolvedValue('allowed');
  });
  afterEach(() => vi.unstubAllEnvs());

  function request(authorization?: string) {
    mocks.getRequest.mockReturnValue(new Request('https://app-test.invalid', {
      headers: authorization ? { authorization } : {},
    }));
  }

  it('rejects an absent authorization header before calling the private operation', async () => {
    request();
    await expect(authenticate({ next })).rejects.toThrow('No authorization header');
    expect(next).not.toHaveBeenCalled();
    expect(mocks.getClaims).not.toHaveBeenCalled();
  });

  it('rejects non-bearer credentials', async () => {
    request('Basic test');
    await expect(authenticate({ next })).rejects.toThrow('Only Bearer tokens');
    expect(next).not.toHaveBeenCalled();
  });

  it('rejects a malformed token before verifying claims', async () => {
    request('Bearer invalid');
    await expect(authenticate({ next })).rejects.toThrow('Invalid token');
    expect(mocks.getClaims).not.toHaveBeenCalled();
    expect(next).not.toHaveBeenCalled();
  });

  it('rejects tokens the authentication service cannot validate', async () => {
    request('Bearer test.payload.signature');
    mocks.getClaims.mockResolvedValue({ data: null, error: new Error('invalid') });
    await expect(authenticate({ next })).rejects.toThrow('Invalid token');
    expect(next).not.toHaveBeenCalled();
  });

  it('rejects validated claims without a user identity', async () => {
    request('Bearer test.payload.signature');
    mocks.getClaims.mockResolvedValue({ data: { claims: {} }, error: null });
    await expect(authenticate({ next })).rejects.toThrow('No user ID');
    expect(next).not.toHaveBeenCalled();
  });

  it('passes only the verified identity to the private operation', async () => {
    request('Bearer test.payload.signature');
    await expect(authenticate({ next })).resolves.toBe('allowed');
    expect(mocks.getClaims).toHaveBeenCalledWith('test.payload.signature');
    expect(next).toHaveBeenCalledExactlyOnceWith({
      context: {
        supabase: mocks.createClient.mock.results[0]?.value,
        userId: 'test-user',
        claims: { sub: 'test-user' },
      },
    });
  });
});