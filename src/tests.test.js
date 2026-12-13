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

describe('EV Dashboard Application Tests', () => {

  test('1. Math module should load correctly', () => {
    expect(mathUtils).toBeDefined();
  });

  test('2. Rounding module should load correctly', () => {
    expect(roundingUtils).toBeDefined();
  });

  test('3. Date module should load correctly', () => {
    expect(formatDateUtils).toBeDefined();
  });

  test('4. String module should load correctly', () => {
    expect(caseUtils).toBeDefined();
  });

  test('5. Validation module should load correctly', () => {
    expect(numberValidationUtils).toBeDefined();
  });

  test('6. Array module should load correctly', () => {
    expect(arrayUtils).toBeDefined();
  });

  test('7. Conversion module should load correctly', () => {
    expect(numberConversionUtils).toBeDefined();
  });

  test('8. Object module should load correctly', () => {
    expect(objectUtils).toBeDefined();
  });

  test('9. Logic module should load correctly', () => {
    expect(comparisonUtils).toBeDefined();
  });

  test('10. Misc module should load correctly', () => {
    expect(formatUtils).toBeDefined();
  });

});