import { describe, it, expect } from 'vitest';
import { cn } from './utils';

describe('cn utility function', () => {
  it('should merge basic classes', () => {
    expect(cn('class1', 'class2')).toBe('class1 class2');
  });

  it('should handle conditional classes using objects', () => {
    expect(cn({ 'class1': true, 'class2': false })).toBe('class1');
  });

  it('should ignore falsy values', () => {
    expect(cn('class1', null, undefined, false, 0, '')).toBe('class1');
  });

  it('should handle arrays of classes', () => {
    expect(cn(['class1', 'class2'])).toBe('class1 class2');
  });

  it('should merge tailwind classes and resolve conflicts', () => {
    // Tailwind merge behavior: last class wins for conflicts
    expect(cn('px-2 py-1', 'p-4')).toBe('p-4');
    expect(cn('text-red-500', 'text-blue-500')).toBe('text-blue-500');
    expect(cn('w-4 h-4', 'w-8')).toBe('h-4 w-8');
  });

  it('should handle complex combinations', () => {
    expect(
      cn(
        'base-class',
        ['array-class-1', 'array-class-2'],
        { 'object-class': true, 'ignored-class': false },
        'p-2 p-4' // Tailwind merge conflict
      )
    ).toBe('base-class array-class-1 array-class-2 object-class p-4');
  });
});
