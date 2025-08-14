import { test } from 'node:test';
import assert from 'node:assert';
import { toSnakeCaseCopy } from './recase';

test('should return a copy of the object', () => {
  const obj = { a: 1, b: 2 };
  const copy = toSnakeCaseCopy(obj);
  assert.notStrictEqual(obj, copy);
  assert.deepStrictEqual(copy, {
    a: 1,
    b: 2,
  });
});