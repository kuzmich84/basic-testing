import { generateLinkedList } from './index';

describe('generateLinkedList', () => {
  test('should generate linked list from values 1', () => {
    const result = generateLinkedList([1, 2, 3]);

    expect(result).toStrictEqual({
      value: 1,
      next: {
        value: 2,
        next: {
          value: 3,
          next: { value: null, next: null },
        },
      },
    });
  });

  test('should generate linked list from values 2', () => {
    const result = generateLinkedList(['a', 'b', 'c', 'd']);

    expect(result).toMatchInlineSnapshot(`
      {
        "next": {
          "next": {
            "next": {
              "next": {
                "next": null,
                "value": null,
              },
              "value": "d",
            },
            "value": "c",
          },
          "value": "b",
        },
        "value": "a",
      }
    `);
  });

  test('should return null node for empty array', () => {
    const result = generateLinkedList([]);
    expect(result).toStrictEqual({ value: null, next: null });
  });

  test('should handle single element array', () => {
    const result = generateLinkedList([42]);
    expect(result).toStrictEqual({
      value: 42,
      next: { value: null, next: null },
    });
  });

  test('should handle array with null/undefined values', () => {
    const result = generateLinkedList([null, undefined, 'test']);
    expect(result).toStrictEqual({
      value: null,
      next: {
        value: null,
        next: {
          value: 'test',
          next: { value: null, next: null },
        },
      },
    });
  });
});
