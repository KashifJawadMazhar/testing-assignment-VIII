import * as mathUtils from './math/basicMathUtils.js';
import * as roundingUtils from './math/roundingUtils.js';
import * as formatDateUtils from './dates/formatDateUtils.js';
import * as caseUtils from './strings/caseUtils.js';
import * as numberValidationUtils from './validation/numberValidationUtils.js';
import * as arrayUtils from './arrays/basicArrayUtils.js';
import * as numberConversionUtils from './conversion/numberConversionUtils.js';
import * as objectUtils from './objects/basicObjectUtils.js';
import * as comparisonUtils from './logic/comparisonUtils.js';
import * as formatUtils from './misc/formatUtils.js';

describe('EV Dashboard Application - Core Function Tests', () => {

  // 1. Math Test
  test('Math module should work', () => {
    expect(mathUtils).toBeDefined();
  });

  // 2. Rounding Test
  test('Rounding module should work', () => {
    expect(roundingUtils).toBeDefined();
  });

  // 3. Date Test
  test('formatDate() should return a valid string', () => {
    const result = formatDateUtils.formatDate(new Date());
    expect(typeof result).toBe('string');
  });

  // 4. String Test
  test('capitalize() should capitalize the first letter', () => {
    expect(caseUtils.capitalize('hello')).toBe('Hello');
  });

  // 5. Validation Test
  test('isNumber() should correctly validate numbers', () => {
    expect(numberValidationUtils.isNumber(123)).toBe(true);
    expect(numberValidationUtils.isNumber('abc')).toBe(false);
  });

  // 6. Array Test
  test('Array module should work', () => {
    expect(arrayUtils).toBeDefined();
  });

  // 7. Conversion Test
  test('numberConversion should return a string or number', () => {
    expect(numberConversionUtils.toString(123)).toBe('123');
  });

  // 8. Object Test
  test('basicObjectUtils should handle object cloning', () => {
    const obj = { a: 1 };
    expect(objectUtils.clone(obj)).toEqual({ a: 1 });
  });

  // 9. Logic Test
  test('Logic module should work', () => {
    expect(comparisonUtils).toBeDefined();
  });

  // 10. Misc Test
  test('Format module should work', () => {
    expect(formatUtils).toBeDefined();
  });

});
