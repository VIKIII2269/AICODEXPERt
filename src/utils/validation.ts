import Ajv from 'ajv';

const ajv = new Ajv();

const reviewSchema = {
  type: 'object',
  properties: {
    summary: { type: 'string' },
    issues: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          line: { type: 'number' },
          type: { type: 'string', enum: ['bug', 'style', 'performance', 'security'] },
          message: { type: 'string' },
          severity: { type: 'string', enum: ['low', 'medium', 'high'] }
        },
        required: ['line', 'type', 'message', 'severity']
      }
    },
    suggestions: {
      type: 'array',
      items: { type: 'string' }
    }
  },
  required: ['summary', 'issues', 'suggestions']
};

export const validateReviewResult = ajv.compile(reviewSchema);
