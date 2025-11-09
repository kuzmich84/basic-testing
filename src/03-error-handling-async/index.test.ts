import {
  throwError,
  throwCustomError,
  resolveValue,
  MyAwesomeError,
  rejectCustomError,
} from './index';

describe('resolveValue', () => {
  test('should resolve provided value', async () => {
    const input = { name: 'test', value: 42 };
    const result = await resolveValue(input);
    expect(result).toBe(input);
    expect(result).toEqual({ name: 'test', value: 42 });
  });
});

describe('throwError', () => {
  test('should throw error with provided message', () => {
    const message = 'Custom error message';
    expect(() => throwError(message)).toThrow(message);
    expect(() => throwError(message)).toThrow(Error);
  });

  test('should throw error with default message if message is not provided', () => {
    expect(() => throwError()).toThrow('Oops!');
    expect(() => throwError()).toThrow(Error);
  });
});

describe('throwCustomError', () => {
  test('should throw custom error', () => {
    expect(() => throwCustomError()).toThrow(MyAwesomeError);
    expect(() => throwCustomError()).toThrow(
      'This is my awesome custom error!',
    );

    try {
      throwCustomError();
    } catch (error) {
      expect(error).toBeInstanceOf(MyAwesomeError);
      expect((error as Error).message).toBe('This is my awesome custom error!');
    }
  });
});

describe('rejectCustomError', () => {
  test('should reject custom error', async () => {
    await expect(rejectCustomError()).rejects.toThrow(MyAwesomeError);
    await expect(rejectCustomError()).rejects.toThrow(
      'This is my awesome custom error!',
    );

    await expect(async () => {
      await rejectCustomError();
    }).rejects.toThrow(MyAwesomeError);
  });
});
