import { describe, expect, it } from 'vitest';
import { hasSupabaseConfig } from './supabase';

describe('hasSupabaseConfig', () => {
  it('requires both public configuration values', () => {
    expect(hasSupabaseConfig('', '')).toBe(false);
    expect(hasSupabaseConfig('https://example.supabase.co', '')).toBe(false);
    expect(hasSupabaseConfig('', 'publishable-key')).toBe(false);
    expect(hasSupabaseConfig('https://example.supabase.co', 'publishable-key')).toBe(true);
  });
});
