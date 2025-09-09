import { validateReviewResult } from '../src/utils/validation';

describe('Review Result Validation', () => {
  test('should validate correct review result', () => {
    const validResult = {
      summary: 'Test summary',
      issues: [{
        line: 1,
        type: 'bug',
        message: 'Test issue',
        severity: 'high'
      }],
      suggestions: ['Test suggestion']
    };

    expect(validateReviewResult(validResult)).toBe(true);
  });

  test('should reject invalid review result', () => {
    const invalidResult = {
      summary: 'Test',
      issues: []
      // missing suggestions
    };

    expect(validateReviewResult(invalidResult)).toBe(false);
  });
});
