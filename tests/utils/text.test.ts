// Libs
import { describe, expect, it } from 'vitest';
// Local
import { capitalize, firstNameOf } from '../../src/utils/text';

describe('capitalize', () => {
  it('uppercases only the first letter', () => {
    expect(capitalize('março')).toBe('Março');
    expect(capitalize('')).toBe('');
  });
});

describe('firstNameOf', () => {
  it('keeps only the first name, ignoring extra spaces', () => {
    expect(firstNameOf('  Ismael   Inacio de Aredês ')).toBe('Ismael');
    expect(firstNameOf('Ana')).toBe('Ana');
  });

  it('returns an empty string without a name', () => {
    expect(firstNameOf(undefined)).toBe('');
  });
});
