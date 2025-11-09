import { simpleCalculator, Action } from './index';

const testCases = [
  { a: 1, b: 2, action: Action.Add, expected: 3 },
  { a: 2, b: 2, action: Action.Add, expected: 4 },
  { a: 3, b: 2, action: Action.Add, expected: 5 },

  { a: 10, b: 4, action: Action.Subtract, expected: 6 },
  { a: 5, b: 7, action: Action.Subtract, expected: -2 },

  { a: 3, b: 7, action: Action.Multiply, expected: 21 },
  { a: 4, b: 0, action: Action.Multiply, expected: 0 },

  { a: 15, b: 3, action: Action.Divide, expected: 5 },
  { a: 7, b: 2, action: Action.Divide, expected: 3.5 },

  { a: 2, b: 3, action: Action.Exponentiate, expected: 8 },
  { a: 5, b: 0, action: Action.Exponentiate, expected: 1 },
];

describe('simpleCalculator', () => {
  test.each(testCases)(
    'should return $expected when a = $a, b = $b, action = $action',
    ({ a, b, action, expected }) => {
      const result = simpleCalculator({ a, b, action });
      expect(result).toBe(expected);
    },
  );

  test.each([
    { a: 1, b: 2, action: 'invalid' as any, description: 'invalid action' },
    { a: '1' as any, b: 2, action: Action.Add, description: 'a is string' },
    { a: 1, b: '2' as any, action: Action.Add, description: 'b is string' },
    { a: null as any, b: 2, action: Action.Add, description: 'a is null' },
    {
      a: 1,
      b: undefined as any,
      action: Action.Add,
      description: 'b is undefined',
    },
  ])('should return null for $description', ({ a, b, action }) => {
    const result = simpleCalculator({ a, b, action });
    expect(result).toBeNull();
  });
});
